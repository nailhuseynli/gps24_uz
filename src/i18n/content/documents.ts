import type { Locale } from "../types";

export const documentsContent = {
	ru: {
		seo: {
			title: "Документы и буклеты: Инструкции и каталоги GPS24",
			description:
				"Скачайте презентации, каталоги оборудования и инструкции по GPS-мониторингу транспорта в Узбекистане. Полезные материалы и документы от GPS24.",
		},
		hero: {
			title: "Библиотека ресурсов",
			description:
				"Все необходимые материалы для изучения наших решений, от технических спецификаций до обучающих презентаций.",
		},
		docs: [
			{
				category: "Презентации",
				items: [
					{
						title: "Общая презентация GPS24.UZ (2024)",
						size: "4.2 MB",
						format: "PDF",
					},
					{
						title: "Решение для контроля топлива (ДУТ)",
						size: "2.8 MB",
						format: "PDF",
					},
					{
						title: "Агро-мониторинг: Hecterra",
						size: "3.5 MB",
						format: "PDF",
					},
				],
			},
			{
				category: "Буклеты и Каталоги",
				items: [
					{
						title: "Каталог оборудования Teltonika",
						size: "5.1 MB",
						format: "PDF",
					},
					{
						title: "Буклет для руководителей автопарков",
						size: "1.2 MB",
						format: "PDF",
					},
					{
						title: "Технические характеристики датчиков давления",
						size: "0.8 MB",
						format: "PDF",
					},
				],
			},
			{
				category: "Полезные материалы",
				items: [
					{
						title: "Чек-лист по выбору GPS-трекера",
						size: "0.5 MB",
						format: "PDF",
					},
					{
						title: "Инструкция по работе с отчетами Wialon",
						size: "1.4 MB",
						format: "PDF",
					},
					{
						title: "Шаблон договора на обслуживание",
						size: "0.2 MB",
						format: "DOCX",
					},
				],
			},
		],
	},
	uz: {
		seo: {
			title: "Hujjatlar, bukletlar va GPS24 uskunalar katalogi",
			description:
				"O'zbekistonda GPS-monitoring bo'yicha taqdimotlar, kataloglar va yo'riqnomalarni yuklab oling. Barcha kerakli GPS24 hujjatlari bir joyda.",
		},
		hero: {
			title: "Resurslar kutubxonasi",
			description:
				"Texnik spetsifikatsiyalardan tortib o'quv taqdimotlarigacha echimlarimizni o'rganish uchun barcha kerakli materiallar.",
		},
		docs: [
			{
				category: "Taqdimotlar",
				items: [
					{
						title: "GPS24.UZ umumiy taqdimoti (2024)",
						size: "4.2 MB",
						format: "PDF",
					},
					{
						title: "Yoqilg'i nazorati yechimi (DUT)",
						size: "2.8 MB",
						format: "PDF",
					},
					{
						title: "Agro-monitoring: Hecterra",
						size: "3.5 MB",
						format: "PDF",
					},
				],
			},
			{
				category: "Bukletlar va Kataloglar",
				items: [
					{
						title: "Teltonika uskunalari katalogi",
						size: "5.1 MB",
						format: "PDF",
					},
					{
						title: "Avtopark rahbarlari uchun buklet",
						size: "1.2 MB",
						format: "PDF",
					},
					{
						title: "Bosim datchiklarining texnik xususiyatlari",
						size: "0.8 MB",
						format: "PDF",
					},
				],
			},
			{
				category: "Foydali materiallar",
				items: [
					{
						title: "GPS-treker tanlash bo'yicha chek-list",
						size: "0.5 MB",
						format: "PDF",
					},
					{
						title: "Wialon hisobotlari bilan ishlash yo'riqnomasi",
						size: "1.4 MB",
						format: "PDF",
					},
					{
						title: "Xizmat ko'rsatish shartnomasi namunasi",
						size: "0.2 MB",
						format: "DOCX",
					},
				],
			},
		],
	},
	en: {
		seo: {
			title: "Documents and Booklets: GPS24 Catalogs and Manuals",
			description:
				"Download presentations, equipment catalogs, and useful instructions for GPS vehicle monitoring in Uzbekistan. All necessary documents in one place.",
		},
		hero: {
			title: "Resource Library",
			description:
				"All the necessary materials to explore our solutions, from technical specifications to training presentations.",
		},
		docs: [
			{
				category: "Presentations",
				items: [
					{
						title: "General GPS24.UZ Presentation (2024)",
						size: "4.2 MB",
						format: "PDF",
					},
					{
						title: "Fuel Control Solution (FLS)",
						size: "2.8 MB",
						format: "PDF",
					},
					{
						title: "Agro-monitoring: Hecterra",
						size: "3.5 MB",
						format: "PDF",
					},
				],
			},
			{
				category: "Booklets and Catalogs",
				items: [
					{
						title: "Teltonika Equipment Catalog",
						size: "5.1 MB",
						format: "PDF",
					},
					{
						title: "Booklet for Fleet Managers",
						size: "1.2 MB",
						format: "PDF",
					},
					{
						title: "Pressure Sensors Technical Specifications",
						size: "0.8 MB",
						format: "PDF",
					},
				],
			},
			{
				category: "Useful Materials",
				items: [
					{
						title: "GPS Tracker Selection Checklist",
						size: "0.5 MB",
						format: "PDF",
					},
					{
						title: "Wialon Reports Manual",
						size: "1.4 MB",
						format: "PDF",
					},
					{
						title: "Service Agreement Template",
						size: "0.2 MB",
						format: "DOCX",
					},
				],
			},
		],
	},
} as Record<Locale, any>;
