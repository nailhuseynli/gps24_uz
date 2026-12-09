import type { Locale } from "../types";

export const equipmentHubContent = {
	ru: {
		seo: {
			title: "GPS Оборудование: Трекеры и Датчики",
			description:
				"Каталог проверенного GPS-оборудования для мониторинга транспорта. Прямые поставки от Teltonika и Queclink в Узбекистане.",
		},
		hero: {
			title:
				'Профессиональное GPS <span class="text-brand-primary">Оборудование</span>',
			desc: "Мы поставляем только сертифицированное оборудование от мировых лидеров. Гарантия до 3 лет, полная техническая поддержка и установка по всему Узбекистану.",
			btn: "Получить прайс-лист",
		},
		categories: {
			trackers: "GPS Трекеры",
			sensors: "Датчики и Аксессуары",
		},
		advantages: [
			{
				title: "Гарантия до 3 лет",
				desc: "Мы уверены в качестве и предоставляем расширенную гарантию на все терминалы мониторинга.",
			},
			{
				title: "Прямые поставки",
				desc: "Работаем напрямую с заводами Teltonika (Литва) и Queclink, гарантируя оригинальность продукции.",
			},
			{
				title: "Монтаж под ключ",
				desc: "Собственные мобильные бригады выполнят установку в любой точке Узбекистана за 1-2 дня.",
			},
		],
		cta: {
			title: "Не нашли нужное устройство?",
			desc: "Мы работаем с более чем 2500 моделями оборудования. Оставьте запрос, и мы подберем идеальное решение под ваши задачи.",
			btn: "Связаться с экспертом",
		},
	},
	uz: {
		seo: {
			title: "GPS treker narxi va turlari — Teltonika, Queclink uskunalari",
			description:
				"Qaysi GPS-trekerni tanlash kerak: 4G yoki 2G, CAN-shina bilanmi yoki yo'qmi. Teltonika va Queclink modellari qiyosi, O'zbekiston bo'ylab yetkazib berish va o'rnatish.",
		},
		hero: {
			title:
				'GPS-monitoring uchun <span class="text-brand-primary">uskunalar katalogi</span>',
			desc: "Har bir texnika turi uchun o'z trekeri bor: yengil avtomobildan tortib maxsus texnikagacha. Quyida jahon ishlab chiqaruvchilari — Teltonika va Queclink — modellarini solishtirib, o'z vazifangizga mosini tanlashingiz mumkin. Yetkazib berish va o'rnatish O'zbekiston bo'ylab amalga oshiriladi.",
			btn: "Narxnomani olish",
		},
		categories: {
			trackers: "GPS Trekerlar",
			sensors: "Datchiklar va Aksessuarlar",
		},
		advantages: [
			{
				title: "3 yilgacha kafolat",
				desc: "Uskuna sifatiga ishonchimiz komil, shuning uchun barcha monitoring terminallariga kengaytirilgan kafolat beramiz.",
			},
			{
				title: "To'g'ridan-to'g'ri yetkazib berish",
				desc: "Teltonika (Litva) va Queclink zavodlari bilan bevosita ishlaymiz — mahsulot asl ekanligiga kafolat beramiz.",
			},
			{
				title: "To'liq o'rnatish xizmati",
				desc: "O'z mobil brigadalarimiz O'zbekistonning istalgan nuqtasida uskunani 1-2 kun ichida o'rnatadi.",
			},
		],
		cta: {
			title: "Kerakli modelni tanlay olmadingizmi?",
			desc: "Texnika turi, byudjet yoki funksiyalarga qarab qaysi trekerni tanlash noaniq bo'lsa — bizga yozing. Vazifangizni tinglab, mos konfiguratsiyani tavsiya qilamiz.",
			btn: "Mutaxassis bilan bog'lanish",
		},
	},
	en: {
		seo: {
			title: "GPS Equipment: Trackers & Sensors",
			description:
				"Catalog of proven GPS monitoring hardware. Direct supplies from Teltonika and Queclink in Uzbekistan.",
		},
		hero: {
			title:
				'Professional GPS <span class="text-brand-primary">Hardware</span>',
			desc: "We supply only certified hardware from global leaders. Up to 3 years warranty, full technical support, and installation across Uzbekistan.",
			btn: "Get Price List",
		},
		categories: {
			trackers: "GPS Trackers",
			sensors: "Sensors & Accessories",
		},
		advantages: [
			{
				title: "Up to 3 years warranty",
				desc: "We stand behind the quality and provide an extended warranty on every monitoring terminal.",
			},
			{
				title: "Direct supply",
				desc: "We work directly with the Teltonika (Lithuania) and Queclink factories, guaranteeing genuine hardware.",
			},
			{
				title: "Turnkey installation",
				desc: "Our own mobile crews install the equipment anywhere in Uzbekistan within 1-2 days.",
			},
		],
		cta: {
			title: "Didn't find what you need?",
			desc: "We support over 2500 device models. Contact us, and we will find the perfect match for your requirements.",
			btn: "Talk to an Expert",
		},
	},
} as Record<Locale, any>;
