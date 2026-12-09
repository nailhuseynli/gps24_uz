import { describe, expect, it } from "vitest";
import { legacyRedirect, withTrackingParams } from "../src/lib/redirectParams";

// Перенос рекламных меток при перенаправлении со старых адресов.
// Потеря метки = переход с рекламы засчитывается как «прямой заход».
describe("withTrackingParams", () => {
	it("переносит только рекламные метки, мусор WordPress отбрасывает", () => {
		const url = new URL(
			"https://gogps.uz/home-2/?p=123&utm_source=google&gclid=abc",
		);
		expect(withTrackingParams("/", url)).toBe("/?utm_source=google&gclid=abc");
	});

	it("без меток возвращает null — адрес остаётся чистым", () => {
		const url = new URL("https://gogps.uz/home-2/?p=123");
		expect(withTrackingParams("/", url)).toBeNull();
	});

	it("не отдаёт метки на чужой домен", () => {
		const url = new URL("https://gogps.uz/x/?utm_source=google");
		expect(withTrackingParams("https://example.com/", url)).toBeNull();
		expect(withTrackingParams("//example.com/", url)).toBeNull();
	});

	it("сохраняет якорь и существующие параметры цели", () => {
		const url = new URL("https://gogps.uz/x/?fbclid=1");
		expect(withTrackingParams("/a/?b=1#top", url)).toBe("/a/?b=1&fbclid=1#top");
	});
});

describe("legacyRedirect", () => {
	const table = { "/home-2/": "/", "/magazin/": "/oborudovanie/" };

	it("находит адрес и без завершающего слеша", () => {
		const url = new URL("https://gogps.uz/magazin?utm_medium=cpc");
		expect(legacyRedirect(url, "GET", table)).toEqual({
			status: 301,
			location: "/oborudovanie/?utm_medium=cpc",
		});
	});

	it("для POST отвечает 308, чтобы метод не менялся", () => {
		const url = new URL("https://gogps.uz/home-2/");
		expect(legacyRedirect(url, "POST", table)?.status).toBe(308);
	});

	it("неизвестный адрес — null", () => {
		expect(
			legacyRedirect(new URL("https://gogps.uz/zzz/"), "GET", table),
		).toBeNull();
	});
});
