import { describe, expect, it } from "vitest";
import {
	clientKey,
	leadLimitReached,
	markLead,
	markSent,
	requestTooOften,
	totalQuotaSpent,
} from "../src/lib/leadLimits";

// Счётчики живут в памяти модуля — каждому тесту свой адрес.
const req = (headers: Record<string, string>) =>
	new Request("http://x/", { headers });

describe("clientKey", () => {
	it("берёт последний адрес в X-Forwarded-For — его добавил наш прокси", () => {
		expect(
			clientKey(req({ "x-forwarded-for": "1.2.3.4, 203.0.113.7" }), ""),
		).toBe("203.0.113.7");
	});
	it("без прокси — адрес соединения", () => {
		expect(clientKey(req({}), "203.0.113.9")).toBe("203.0.113.9");
	});
	it("снимает обёртку IPv4-в-IPv6", () => {
		expect(
			clientKey(req({ "x-forwarded-for": "::ffff:203.0.113.5" }), ""),
		).toBe("203.0.113.5");
	});
});

describe("пределы", () => {
	it("обращения с адреса: 60 проходят, 61-е — нет", () => {
		let passed = 0;
		while (!requestTooOften("198.51.100.1")) passed++;
		expect(passed).toBe(60);
	});

	it("неизвестный адрес не ограничивается", () => {
		for (let i = 0; i < 200; i++) expect(requestTooOften("")).toBe(false);
	});

	it("заявки с адреса считаются только после доставки", () => {
		const ip = "198.51.100.2";
		// Пять неудачных попыток квоту не расходуют
		for (let i = 0; i < 5; i++) expect(leadLimitReached(ip)).toBe(false);
		for (let i = 0; i < 5; i++) markLead(ip);
		expect(leadLimitReached(ip)).toBe(true);
		expect(leadLimitReached("198.51.100.3")).toBe(false);
	});

	it("общий предел: 30 доставленных заявок за окно", () => {
		let sent = 0;
		while (!totalQuotaSpent()) {
			markSent();
			sent++;
			if (sent > 100) break;
		}
		expect(sent).toBe(30);
	});
});
