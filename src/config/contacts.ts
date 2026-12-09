// Единый источник контактов GPS24 для всего сайта: шапка, подвал, форма,
// страница контактов, политика конфиденциальности и разметка Schema.org.
//
// Адрес и телефоны подтверждены 2026-12-09. Почта и юрлицо перенесены
// с gogps.uz и ждут подтверждения. Меняйте контакты только здесь.

export interface PhoneNumber {
	/** Как показывать: +998 93 550 24 24 */
	display: string;
	/** Для ссылки tel: и разметки: +998935502424 */
	e164: string;
}

const phone = (display: string): PhoneNumber => ({
	display,
	e164: display.replace(/[^\d+]/g, ""),
});

/** Отдел продаж: подключение и цены. Первый номер — основной по всему сайту. */
export const SALES_PHONES: PhoneNumber[] = [phone("+998 93 550 24 24"), phone("+998 94 655 24 24")];
/** Сервис: техническая поддержка. */
export const SUPPORT_PHONES: PhoneNumber[] = [phone("+998 93 389 24 24")];
/** Финансовый отдел: счета, оплаты, документы. */
export const FINANCE_PHONES: PhoneNumber[] = [phone("+998 94 808 24 24")];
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
