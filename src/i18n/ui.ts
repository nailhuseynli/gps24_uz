// src/i18n/ui.ts
import type { Locale, PageKey } from "./types";

/**
 * UI строки для интерфейса (кнопки, навигация, общие элементы).
 */
export const ui: Record<Locale, Record<string, string>> = {
	ru: {
		"nav.home": "Главная",
		"nav.about": "О компании",
		"nav.services": "Услуги",
		"nav.solutions": "Решения",
		"nav.industries": "Отрасли",
		"nav.software": "Программное обеспечение",
		"nav.contacts": "Контакты",
		"nav.support": "Поддержка",
		"breadcrumb.home": "Главная",
		"cta.contact": "Связаться с нами",
		"cta.demo": "Запросить демо",
		"cta.learn_more": "Подробнее о решении",
		"footer.rights": "Все права защищены",
		"footer.description": "GPS-мониторинг, контроль топлива и видеонаблюдение для транспорта.",
		"footer.work_hours": "Пн-Пт 9:00 - 18:00",
		"footer.mobile_apps": "Мобильное приложение",
		"footer.google_play_alt": "Доступно в Google Play",
		"footer.app_store_alt": "Загрузите в App Store",
		"lang.switch": "Язык",
		"contact.sales_dept": "Отдел продаж GPS24",
		"contact.short_number": "Короткий номер",
		"contact.call": "Позвонить",
		"contact.quote_tag": "Готовы обсудить проект?",
		"contact.quote_title": "Получите персональное предложение сегодня",
		"contact.quote_desc":
			"Оставьте заявку, и мы подготовим коммерческое предложение с учетом масштаба вашего парка и особенностей эксплуатации транспорта и техники.",
		"404.title": "Страница не найдена",
		"404.message":
			"Похоже, страница, которую вы ищете, была удалена, переименована или временно недоступна.",
		"404.back_home": "На главную",
		"blog.next_post": "Следующая статья",
		"blog.back_to_list": "Назад к списку",
		"home.blog_title": "Блог и статьи",
		"home.blog_more": "Перейти в блог",
		"home.blog_read": "Читать статью полностью",
	},
	uz: {
		"nav.home": "Bosh sahifa",
		"nav.about": "Kompaniya haqida",
		"nav.services": "Xizmatlar",
		"nav.solutions": "Yechimlar",
		"nav.industries": "Sohalar",
		"nav.software": "Dasturiy ta'minot",
		"nav.contacts": "Aloqa",
		"nav.support": "Qo'llab-quvvatlash",
		"breadcrumb.home": "Bosh sahifa",
		"cta.contact": "Biz bilan bog'laning",
		"cta.demo": "Demo so'rang",
		"cta.learn_more": "Yechim haqida batafsil",
		"footer.rights": "Barcha huquqlar himoyalangan",
		"footer.description": "Transport uchun GPS-monitoring, yoqilg'i nazorati va videokuzatuv.",
		"footer.work_hours": "Du-Ju 9:00 - 18:00",
		"footer.mobile_apps": "Mobil ilova",
		"footer.google_play_alt": "Google Play-da mavjud",
		"footer.app_store_alt": "App Store-dan yuklab oling",
		"lang.switch": "Til",
		"contact.sales_dept": "GPS24 Sotuv bo'limi",
		"contact.short_number": "Qisqa raqam",
		"contact.call": "Qo'ng'iroq qilish",
		"contact.quote_tag": "Loyihani muhokama qilishga tayyormisiz?",
		"contact.quote_title": "Bugun shaxsiy taklifni oling",
		"contact.quote_desc":
			"So'rov qoldiring va biz sizning parkingiz ko'lami va transport hamda texnikadan foydalanish xususiyatlarini hisobga olgan holda tijorat taklifini tayyorlaymiz.",
		"404.title": "Sahifa topilmadi",
		"404.message":
			"Siz qidirayotgan sahifa o‘chirilgan, nomi o‘zgartirilgan yoki vaqtincha foydalanish imkoniyati bo‘lmasligi mumkin.",
		"404.back_home": "Bosh sahifaga",
		"blog.next_post": "Keyingi maqola",
		"blog.back_to_list": "Roʻyxatga qaytish",
		"home.blog_title": "Blog va maqolalar",
		"home.blog_more": "Blogga o'tish",
		"home.blog_read": "Maqolani to'liq o'qish",
	},
	en: {
		"nav.home": "Home",
		"nav.about": "About",
		"nav.services": "Services",
		"nav.solutions": "Solutions",
		"nav.industries": "Industries",
		"nav.software": "Software",
		"nav.contacts": "Contacts",
		"nav.support": "Support",
		"breadcrumb.home": "Home",
		"cta.contact": "Contact us",
		"cta.demo": "Request a demo",
		"cta.learn_more": "Learn more about solution",
		"footer.rights": "All rights reserved",
		"footer.description": "GPS monitoring, fuel control and video surveillance for fleets.",
		"footer.work_hours": "Mon-Fri 9:00 - 18:00",
		"footer.mobile_apps": "Mobile application",
		"footer.google_play_alt": "Available on Google Play",
		"footer.app_store_alt": "Download on the App Store",
		"lang.switch": "Language",
		"contact.sales_dept": "GPS24 Sales Department",
		"contact.short_number": "Short number",
		"contact.call": "Call",
		"contact.quote_tag": "Ready to discuss the project?",
		"contact.quote_title": "Get a personal offer today",
		"contact.quote_desc":
			"Leave a request, and we will prepare a commercial proposal taking into account the scale of your fleet and the features of transport and equipment operation.",
		"404.title": "Page Not Found",
		"404.message":
			"The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.",
		"404.back_home": "Back to Home",
		"blog.next_post": "Next article",
		"blog.back_to_list": "Back to list",
		"home.blog_title": "Blog & Articles",
		"home.blog_more": "Go to blog",
		"home.blog_read": "Read full article",
	},
};

/**
 * Названия страниц на каждом языке — используются в хлебных крошках и <title>.
 */
export const pageLabels: Record<Locale, Partial<Record<PageKey, string>>> = {
	ru: {
		home: "Главная",
		about: "О компании",
		contacts: "Контакты",
		privacy: "Конфиденциальность",
		sitemap: "Карта сайта",
		gps_monitoring: "GPS-мониторинг",
		fuel_control: "Контроль топлива",
		video_monitoring: "Видеонаблюдение",
		services_hub: "Услуги",
		industries_hub: "Отрасли",
		equipment_hub: "Оборудование",
	},
	uz: {
		home: "Bosh sahifa",
		about: "Kompaniya haqida",
		contacts: "Aloqa",
		privacy: "Maxfiylik",
		sitemap: "Sayt xaritasi",
		gps_monitoring: "GPS-monitoring",
		fuel_control: "Yoqilg'i nazorati",
		video_monitoring: "Videokuzatuv",
		services_hub: "Xizmatlar",
		industries_hub: "Sohalar",
		equipment_hub: "Uskunalar",
	},
	en: {
		home: "Home",
		about: "About",
		contacts: "Contacts",
		privacy: "Privacy Policy",
		sitemap: "Sitemap",
		gps_monitoring: "GPS Monitoring",
		fuel_control: "Fuel Control",
		video_monitoring: "Video Surveillance",
		services_hub: "Services",
		industries_hub: "Industries",
		equipment_hub: "Equipment",
	},
};

export function t(key: string, lang: Locale): string {
	return ui[lang]?.[key] ?? ui["ru"][key] ?? key;
}

/**
 * Получить название страницы для хлебных крошек и заголовков.
 */
export function getPageLabel(pageKey: PageKey, lang: Locale): string {
	return pageLabels[lang]?.[pageKey] ?? pageLabels["ru"]?.[pageKey] ?? pageKey;
}
