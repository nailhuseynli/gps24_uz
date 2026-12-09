// Единый источник контактов GPS24 для всего сайта: шапка, подвал, форма,
// страница контактов, политика конфиденциальности и разметка Schema.org.
//
// Адрес подтверждён 2026-12-09. Телефоны, почта и короткий номер
// перенесены с gogps.uz и ждут подтверждения. Меняйте их только здесь.

/** Короткий номер набирается только внутри мобильных сетей Узбекистана,
 * поэтому рядом всегда стоит полный номер. В Schema.org не указываем. */
export const SHORT_NUMBER = "1414";
export const SHORT_NUMBER_HREF = `tel:${SHORT_NUMBER}`;

export interface PhoneNumber {
	/** Как показывать: +998 94 063 33 33 */
	display: string;
	/** Для ссылки tel: и разметки: +998940633333 */
	e164: string;
}

const phone = (display: string): PhoneNumber => ({
	display,
	e164: display.replace(/[^\d+]/g, ""),
});

export const SALES_PHONES: PhoneNumber[] = [phone("+998 94 063 33 33"), phone("+998 95 118 99 99")];
export const SUPPORT_PHONES: PhoneNumber[] = [phone("+998 90 039 80 08")];
export const MAIN_PHONE = SALES_PHONES[0]!;

export const SALES_EMAIL = "info@gps24.uz";
export const SUPPORT_EMAIL = "support@gps24.uz";

export const ADDRESS = {
	ru: "Ташкент, 1-й проезд Мирабад, 22",
	uz: "Toshkent, Mirobod 1-tor ko'chasi, 22",
	street: "1-y proyezd Mirabad, 22",
	city: "Tashkent",
	country: "UZ",
};

export const WORK_HOURS = {
	ru: "Пн–Пт 9:00–18:00",
	uz: "Du–Ju 9:00–18:00",
};

/** Профили в соцсетях. Пусто, пока у GPS24 нет своих аккаунтов. */
export const SOCIAL_LINKS: { name: string; url: string }[] = [];

/** Юридическое лицо — оператор персональных данных в политике
 * конфиденциальности. Перенесено с gogps.uz, ждёт подтверждения. */
export const LEGAL_NAME = 'ООО "MCHJ GPS-AZ"';
