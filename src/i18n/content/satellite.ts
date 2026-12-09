// src/i18n/content/satellite.ts
// Контент раздела «Спутниковые услуги» (совместно с Azercosmos).
// Источник: материалы Azercosmos — https://azercosmos.az/en
import type { Locale } from "../types";

export interface SatFeatureItem {
	title: string;
	desc: string;
}

export interface SatFeatureGroup {
	title: string;
	items: SatFeatureItem[];
}

export interface SatHighlight {
	value: string;
	label: string;
}

export interface SatServiceContent {
	/** Стабильный ключ = RU slug (последний сегмент) */
	key: string;
	seoTitle: string;
	seoDesc: string;
	kicker: string;
	title: string;
	heroDesc: string;
	introTitle: string;
	intro: string;
	groups: SatFeatureGroup[];
	highlights: SatHighlight[];
	partnersTitle?: string;
	partners?: string[];
	faqs: { question: string; answer: string }[];
}

export interface SatServiceCard {
	key: string;
	title: string;
	desc: string;
}

export interface SatHubContent {
	seoTitle: string;
	seoDesc: string;
	kicker: string;
	heroTitle: string;
	heroDesc: string;
	partnerBadge: string;
	partnerName: string;
	partnerTagline: string;
	aboutTitle: string;
	about: string;
	highlights: SatHighlight[];
	servicesTitle: string;
	servicesDesc: string;
	services: SatServiceCard[];
	constellationTitle: string;
	constellationDesc: string;
	satellites: { name: string; desc: string }[];
	futureTitle: string;
	futureDesc: string;
	future: { name: string; desc: string }[];
	ctaLabel: string;
	ctaTitle: string;
	ctaDesc: string;
	visitSite: string;
}

// Общие константы (не переводятся)
export const AZERCOSMOS_URL = "https://azercosmos.az/en";

// ─────────────────────────────────────────────────────────────
//  HUB
// ─────────────────────────────────────────────────────────────
export const satelliteHubContent: Record<Locale, SatHubContent> = {
	ru: {
		seoTitle: "Спутниковые услуги в Узбекистане — GPS24 совместно с Azercosmos",
		seoDesc:
			"Спутниковая связь и телевещание, дистанционное зондирование Земли и ГИС, наземная станция как услуга, обучение и R&D. GPS24 совместно с космическим агентством Azercosmos.",
		kicker: "Спутниковые услуги",
		heroTitle: "Спутниковые услуги совместно с Azercosmos",
		heroDesc:
			"GPS24 открывает доступ к полному спектру спутниковых сервисов космического агентства Azercosmos: связь и телевещание, дистанционное зондирование Земли, наземные станции, обучение и научные разработки.",
		partnerBadge: "Совместно с",
		partnerName: "Azercosmos",
		partnerTagline: "Космическое агентство Азербайджанской Республики",
		aboutTitle: "О партнёре — Azercosmos",
		about:
			"Азербайджан вступил в космическую отрасль в 2008 году с запуском национальной космической программы. Учреждённая в 2010 году компания Azercosmos в 2021 году получила статус Космического агентства Азербайджанской Республики и является первым и единственным спутниковым оператором страны.\n\nСегодня Azercosmos эксплуатирует группировку из трёх спутников, телепорт, сертифицированный WTA, Центр наблюдения Земли и ГИС, а также предоставляет услуги в области телекоммуникаций, дистанционного зондирования Земли, наземных станций, обучения и консультирования, научных исследований и образования в рамках SPACE Academy.",
		highlights: [
			{ value: "3", label: "спутника на орбите" },
			{ value: "45+", label: "стран обслуживания" },
			{ value: "100M+", label: "пользователей по миру" },
			{ value: "80%+", label: "загрузка мощностей" },
		],
		servicesTitle: "Направления спутниковых услуг",
		servicesDesc:
			"Шесть ключевых направлений космического агентства Azercosmos, доступных через GPS24 в Узбекистане.",
		services: [
			{
				key: "sputnikovaya-svyaz",
				title: "Спутниковая связь и телевещание",
				desc: "Видеоуслуги, DTH-телевидение, широкополосный доступ, VSAT и IoT/M2M для Европы, Ближнего Востока, Центральной Азии и Африки.",
			},
			{
				key: "distancionnoe-zondirovanie",
				title: "Дистанционное зондирование Земли и ГИС",
				desc: "Спутниковые снимки и ГИС-анализ для агро, экологии, городского планирования, туризма и обороны. AI-продукты и Farmer App.",
			},
			{
				key: "nazemnaya-stanciya",
				title: "Наземная станция как услуга",
				desc: "Единственный в регионе телепорт с сертификатом WTA: co-location, uplink, TT&C, приём и резервные мощности в Ku- и C-диапазонах.",
			},
			{
				key: "obuchenie-i-konsalting",
				title: "Обучение и консультирование",
				desc: "Передача экспертизы в управлении спутниками, ГИС, спутниковой связи, спектре и наземных системах.",
			},
			{
				key: "issledovaniya-i-razrabotki",
				title: "Исследования и разработки",
				desc: "R&D в механике, электронике и ПО, международное сотрудничество и собственная термовакуумная камера (TVAC).",
			},
			{
				key: "space-academy",
				title: "SPACE Academy и образование",
				desc: "Олимпиады, летние и зимние школы, стипендии, стажировки и профессиональное обучение будущих специалистов космической отрасли.",
			},
		],
		constellationTitle: "Спутниковая группировка",
		constellationDesc:
			"Управление спутниками осуществляется через две наземные станции контроля в Баку и Нахчыване.",
		satellites: [
			{
				name: "Azerspace-1",
				desc: "46° в.д., запуск 2013 г. Флагман группировки, Ku- и C-диапазоны, четыре луча с покрытием Европы, Центральной Азии и Африки.",
			},
			{
				name: "Azersky",
				desc: "Запуск 2014 г. Спутник дистанционного зондирования Земли — основа услуг ДЗЗ и ГИС.",
			},
			{
				name: "Azerspace-2",
				desc: "45,1° в.д., запуск 2018 г. Расширение телекоммуникационных мощностей группировки.",
			},
		],
		futureTitle: "Перспективные проекты",
		futureDesc:
			"Программа развития спутниковой группировки и инвестиционные возможности.",
		future: [
			{
				name: "Azersky-2",
				desc: "Программа ДЗЗ в пять этапов: наземная инфраструктура, центр разработки космических аппаратов, передача технологий и запуск спутников Azersky-2A и Azersky-2B.",
			},
			{
				name: "Azersky-3",
				desc: "Следующий телекоммуникационный спутник группировки — в настоящее время ведётся проектирование.",
			},
		],
		ctaLabel: "Готовы обсудить проект?",
		ctaTitle: "Спутниковые услуги для вашего бизнеса",
		ctaDesc:
			"Оставьте заявку — специалисты GPS24 подберут спутниковое решение Azercosmos под ваши задачи связи, мониторинга или ДЗЗ.",
		visitSite: "Сайт Azercosmos",
	},
	uz: {
		seoTitle:
			"O'zbekistonda sun'iy yo'ldosh xizmatlari — GPS24 va Azercosmos hamkorligida",
		seoDesc:
			"Sun'iy yo'ldosh aloqasi va teleeshittirish, masofadan zondlash va GIS, yer stansiyasi xizmati, o'qitish va R&D. GPS24 Azercosmos kosmik agentligi bilan hamkorlikda.",
		kicker: "Sun'iy yo'ldosh xizmatlari",
		heroTitle: "Azercosmos bilan hamkorlikda sun'iy yo'ldosh xizmatlari",
		heroDesc:
			"GPS24 Azercosmos kosmik agentligining to'liq sun'iy yo'ldosh xizmatlariga kirish imkonini beradi: aloqa va teleeshittirish, masofadan zondlash, yer stansiyalari, o'qitish va ilmiy ishlanmalar.",
		partnerBadge: "Hamkorlikda",
		partnerName: "Azercosmos",
		partnerTagline: "Ozarbayjon Respublikasi Kosmik agentligi",
		aboutTitle: "Hamkor haqida — Azercosmos",
		about:
			"Ozarbayjon 2008 yilda milliy kosmik dasturni ishga tushirish bilan kosmik sohaga qadam qo'ydi. 2010 yilda tashkil etilgan Azercosmos 2021 yilda Ozarbayjon Respublikasi Kosmik agentligi maqomini oldi va mamlakatning birinchi hamda yagona sun'iy yo'ldosh operatoridir.\n\nBugungi kunda Azercosmos uchta sun'iy yo'ldoshdan iborat guruh, WTA sertifikatiga ega teleport, Yerni kuzatish va GIS markazini boshqaradi hamda telekommunikatsiya, masofadan zondlash, yer stansiyalari, o'qitish va konsalting, ilmiy tadqiqotlar va SPACE Academy doirasidagi ta'lim xizmatlarini taqdim etadi.",
		highlights: [
			{ value: "3", label: "orbitadagi sun'iy yo'ldosh" },
			{ value: "45+", label: "xizmat ko'rsatiladigan davlat" },
			{ value: "100M+", label: "dunyo bo'ylab foydalanuvchi" },
			{ value: "80%+", label: "quvvatlardan foydalanish" },
		],
		servicesTitle: "Sun'iy yo'ldosh xizmatlari yo'nalishlari",
		servicesDesc:
			"Azercosmos kosmik agentligining oltita asosiy yo'nalishi — O'zbekistonda GPS24 orqali mavjud.",
		services: [
			{
				key: "sputnikovaya-svyaz",
				title: "Sun'iy yo'ldosh aloqasi va teleeshittirish",
				desc: "Videoxizmatlar, DTH-televidenie, keng polosali kirish, VSAT va IoT/M2M — Yevropa, Yaqin Sharq, Markaziy Osiyo va Afrika uchun.",
			},
			{
				key: "distancionnoe-zondirovanie",
				title: "Masofadan zondlash va GIS",
				desc: "Qishloq xo'jaligi, ekologiya, shaharsozlik, turizm va mudofaa uchun sun'iy yo'ldosh tasvirlari va GIS-tahlil. AI-mahsulotlar va Farmer App.",
			},
			{
				key: "nazemnaya-stanciya",
				title: "Yer stansiyasi xizmati",
				desc: "Mintaqadagi yagona WTA sertifikatli teleport: co-location, uplink, TT&C, qabul va zaxira quvvatlar Ku- va C-diapazonlarda.",
			},
			{
				key: "obuchenie-i-konsalting",
				title: "O'qitish va konsalting",
				desc: "Sun'iy yo'ldoshlarni boshqarish, GIS, sun'iy yo'ldosh aloqasi, chastota spektri va yer tizimlari bo'yicha ekspertizani uzatish.",
			},
			{
				key: "issledovaniya-i-razrabotki",
				title: "Tadqiqot va ishlanmalar",
				desc: "Mexanika, elektronika va dasturiy ta'minotdagi R&D, xalqaro hamkorlik va o'z termovakuum kamerasi (TVAC).",
			},
			{
				key: "space-academy",
				title: "SPACE Academy va ta'lim",
				desc: "Olimpiadalar, yozgi va qishki maktablar, stipendiyalar, amaliyotlar va kelajak mutaxassislarini kasbiy tayyorlash.",
			},
		],
		constellationTitle: "Sun'iy yo'ldosh guruhi",
		constellationDesc:
			"Sun'iy yo'ldoshlar Boku va Naxçıvanda joylashgan ikkita yer nazorat stansiyasi orqali boshqariladi.",
		satellites: [
			{
				name: "Azerspace-1",
				desc: "46° sh.u., 2013-yil. Guruhning flagmani, Ku- va C-diapazonlar, Yevropa, Markaziy Osiyo va Afrikani qamrab oluvchi to'rtta nur.",
			},
			{
				name: "Azersky",
				desc: "2014-yil. Masofadan zondlash sun'iy yo'ldoshi — masofadan zondlash va GIS xizmatlarining asosi.",
			},
			{
				name: "Azerspace-2",
				desc: "45,1° sh.u., 2018-yil. Guruhning telekommunikatsiya quvvatlarini kengaytirish.",
			},
		],
		futureTitle: "Istiqbolli loyihalar",
		futureDesc:
			"Sun'iy yo'ldosh guruhini rivojlantirish dasturi va investitsiya imkoniyatlari.",
		future: [
			{
				name: "Azersky-2",
				desc: "Besh bosqichli masofadan zondlash dasturi: yer infratuzilmasi, kosmik apparatlar ishlab chiqarish markazi, texnologiyalarni uzatish hamda Azersky-2A va Azersky-2B sun'iy yo'ldoshlarini uchirish.",
			},
			{
				name: "Azersky-3",
				desc: "Guruhning navbatdagi telekommunikatsiya sun'iy yo'ldoshi — hozirda loyihalash bosqichida.",
			},
		],
		ctaLabel: "Loyihani muhokama qilishga tayyormisiz?",
		ctaTitle: "Biznesingiz uchun sun'iy yo'ldosh xizmatlari",
		ctaDesc:
			"So'rov qoldiring — GPS24 mutaxassislari aloqa, monitoring yoki masofadan zondlash vazifalaringiz uchun Azercosmos yechimini tanlaydi.",
		visitSite: "Azercosmos sayti",
	},
	en: {
		seoTitle:
			"Satellite Services in Uzbekistan — GPS24 together with Azercosmos",
		seoDesc:
			"Satellite communications & broadcasting, Earth observation & GIS, ground station as a service, training and R&D. GPS24 together with the Azercosmos space agency.",
		kicker: "Satellite Services",
		heroTitle: "Satellite services together with Azercosmos",
		heroDesc:
			"GPS24 opens access to the full range of satellite services of the Azercosmos space agency: communications and broadcasting, Earth observation, ground stations, training and research.",
		partnerBadge: "Together with",
		partnerName: "Azercosmos",
		partnerTagline: "Space Agency of the Republic of Azerbaijan",
		aboutTitle: "About the partner — Azercosmos",
		about:
			"Azerbaijan entered the space industry in 2008 with the launch of its national space program. Founded in 2010, Azercosmos received the status of the Space Agency of the Republic of Azerbaijan in 2021 and is the country's first and only satellite operator.\n\nToday Azercosmos operates a constellation of three satellites, a WTA-certified teleport, an Earth Observation & GIS Center, and provides services in telecommunications, Earth observation, ground stations, training and consultancy, research and education through the SPACE Academy.",
		highlights: [
			{ value: "3", label: "satellites in orbit" },
			{ value: "45+", label: "countries served" },
			{ value: "100M+", label: "users worldwide" },
			{ value: "80%+", label: "capacity utilization" },
		],
		servicesTitle: "Satellite service directions",
		servicesDesc:
			"Six key directions of the Azercosmos space agency, available through GPS24 in Uzbekistan.",
		services: [
			{
				key: "sputnikovaya-svyaz",
				title: "Satellite Communications & Broadcasting",
				desc: "Video services, DTH TV, broadband, VSAT and IoT/M2M for Europe, the Middle East, Central Asia and Africa.",
			},
			{
				key: "distancionnoe-zondirovanie",
				title: "Earth Observation & GIS",
				desc: "Satellite imagery and GIS analysis for agriculture, ecology, urban planning, tourism and defense. AI products and Farmer App.",
			},
			{
				key: "nazemnaya-stanciya",
				title: "Ground Station as a Service",
				desc: "The region's only WTA-certified teleport: co-location, uplink, TT&C, reception and backup capacity in Ku- and C-bands.",
			},
			{
				key: "obuchenie-i-konsalting",
				title: "Training & Consultancy",
				desc: "Transfer of expertise in satellite operations, GIS, satellite communications, spectrum management and ground systems.",
			},
			{
				key: "issledovaniya-i-razrabotki",
				title: "Research & Development",
				desc: "R&D in mechanics, electronics and software engineering, international cooperation and an in-house thermal vacuum chamber (TVAC).",
			},
			{
				key: "space-academy",
				title: "SPACE Academy & Education",
				desc: "Olympiads, summer and winter schools, scholarships, internships and professional training of the next generation of space specialists.",
			},
		],
		constellationTitle: "Satellite constellation",
		constellationDesc:
			"Satellites are operated through two ground control stations located in Baku and Nakhchivan.",
		satellites: [
			{
				name: "Azerspace-1",
				desc: "46° E, launched 2013. The flagship of the constellation, Ku- and C-bands, four beams covering Europe, Central Asia and Africa.",
			},
			{
				name: "Azersky",
				desc: "Launched 2014. Earth observation satellite — the backbone of remote sensing and GIS services.",
			},
			{
				name: "Azerspace-2",
				desc: "45.1° E, launched 2018. Expansion of the constellation's telecommunication capacity.",
			},
		],
		futureTitle: "Future projects",
		futureDesc:
			"Satellite constellation development program and investment opportunities.",
		future: [
			{
				name: "Azersky-2",
				desc: "A five-stage Earth observation program: ground infrastructure, a spacecraft development center, technology transfer and the launch of Azersky-2A and Azersky-2B satellites.",
			},
			{
				name: "Azersky-3",
				desc: "The constellation's next telecommunication satellite — currently in the design phase.",
			},
		],
		ctaLabel: "Ready to discuss the project?",
		ctaTitle: "Satellite services for your business",
		ctaDesc:
			"Leave a request — GPS24 specialists will select an Azercosmos satellite solution for your communication, monitoring or Earth observation needs.",
		visitSite: "Azercosmos website",
	},
};

// ─────────────────────────────────────────────────────────────
//  DETAIL PAGES  (keyed by RU slug segment)
// ─────────────────────────────────────────────────────────────
export const satelliteServices: Record<
	Locale,
	Record<string, SatServiceContent>
> = {
	ru: {
		"sputnikovaya-svyaz": {
			key: "sputnikovaya-svyaz",
			seoTitle:
				"Спутниковая связь и телевещание Azercosmos — видеоуслуги, VSAT, DTH",
			seoDesc:
				"Полный спектр услуг спутниковой связи Azercosmos: DTH-телевидение, приём и распределение видеосигнала, широкополосный доступ, VSAT, IoT/M2M и партнёрские телепорты.",
			kicker: "Спутниковые услуги",
			title: "Спутниковая связь и телевещание",
			heroDesc:
				"Azercosmos предоставляет полный спектр услуг спутниковой связи в Европе, на Ближнем Востоке, в Центральной Азии и Африке — от прямого телевещания до широкополосного доступа и IoT.",
			introTitle: "Видеоуслуги и передача данных из космоса",
			intro:
				"Услуги спутниковой связи условно подразделяются на видеоуслуги и услуги передачи данных и связи. Флагман группировки Azerspace-1 (46° в.д.) работает в Ku- и C-диапазонах и оснащён одним из самых мощных лучей для Европы с ЭИИМ 53 дБВт.\n\nПоддержка клиентов обеспечивается многоязычным персоналом, оперативным подключением каналов и круглосуточной доступностью.",
			groups: [
				{
					title: "Видеоуслуги",
					items: [
						{
							title: "Прямое телевещание (DTH)",
							desc: "Доставка ТВ напрямую абонентам.",
						},
						{
							title: "Приём и распределение видеосигнала",
							desc: "Магистральная раздача контента.",
						},
						{
							title: "Turnaround",
							desc: "Услуги временного использования каналов.",
						},
						{
							title: "Приём спутникового контента",
							desc: "Захват и обработка сигнала.",
						},
						{
							title: "Occasional use",
							desc: "Разовое использование под события.",
						},
						{
							title: "Видео по IP и DTT",
							desc: "Цифровое наземное телевидение.",
						},
						{ title: "Платное телевидение", desc: "Услуги pay-TV операторам." },
					],
				},
				{
					title: "Передача данных и связь",
					items: [
						{
							title: "Управляемая спутниковая связь",
							desc: "Managed-сервис под ключ.",
						},
						{
							title: "Широкополосный доступ и VNO",
							desc: "Интернет и виртуальный оператор сети.",
						},
						{
							title: "VSAT для IoT/M2M",
							desc: "Удалённая связь и телеметрия.",
						},
						{
							title: "IP через спутник и IP-транкинг",
							desc: "Магистральные IP-каналы.",
						},
						{
							title: "Магистральная мобильная связь",
							desc: "Backhaul для удалённых сетей.",
						},
						{
							title: "Партнёрские телепорты",
							desc: "Глобальная сеть точек приёма.",
						},
					],
				},
			],
			highlights: [
				{ value: "100M+", label: "домохозяйств охвата" },
				{ value: "200+", label: "каналов на 5 языках" },
				{ value: "93%", label: "удовлетворённость (2024)" },
				{ value: "4", label: "региона покрытия" },
			],
			partnersTitle: "Партнёрские телепорты",
			partners: [
				"Azam TV",
				"HorizonSat",
				"iSAT Africa",
				"InterSAT",
				"IABG",
				"K-Net",
				"Liquid Intelligent Technologies",
				"Skynetworks",
				"Signalhorn",
				"Space Engineering Services",
				"Telemedia",
				"Teleport Uydu Haberleşme",
			],
			faqs: [
				{
					question: "Какие регионы покрывает спутниковая связь Azercosmos?",
					answer:
						"Услуги доступны в Европе, на Ближнем Востоке, в Центральной Азии и Африке в Ku- и C-диапазонах.",
				},
				{
					question:
						"Подходит ли решение для удалённых объектов без наземной инфраструктуры?",
					answer:
						"Да. VSAT и услуги передачи данных обеспечивают связь и IoT/M2M там, где отсутствуют наземные каналы.",
				},
			],
		},
		"distancionnoe-zondirovanie": {
			key: "distancionnoe-zondirovanie",
			seoTitle:
				"Дистанционное зондирование Земли и ГИС Azercosmos — снимки, AI, Farmer App",
			seoDesc:
				"Спутниковые снимки и ГИС-анализ Azercosmos для сельского хозяйства, экологии, городского планирования и обороны. AI-продукты, Farmer App и WebGIS.",
			kicker: "Спутниковые услуги",
			title: "Дистанционное зондирование Земли и ГИС",
			heroDesc:
				"Azercosmos применяет спутниковые снимки и ГИС-анализ в шести секторах — от сельского хозяйства до обороны, опираясь на собственный ГИС-центр и продукты на основе искусственного интеллекта.",
			introTitle: "Данные из космоса для принятия решений",
			intro:
				"В основе услуг лежит ГИС-центр Azercosmos, объединяющий искусственный интеллект, фотограмметрическую обработку и тематический анализ данных. Спутник Azersky, запущенный в 2014 году, служит основой услуг ДЗЗ и ГИС.\n\nВозможности расширены веб-продуктами для конечных пользователей: Farmer App — автоматизированный анализ сельхозземель, и WebGIS — платформа для создания и анализа геоданных в реальном времени.",
			groups: [
				{
					title: "Отраслевое применение",
					items: [
						{
							title: "Сельское хозяйство",
							desc: "Анализ полей и урожайности.",
						},
						{ title: "Городское планирование", desc: "Развитие территорий." },
						{ title: "Экология", desc: "Мониторинг окружающей среды." },
						{ title: "Туризм", desc: "Картография и планирование." },
						{ title: "Морская отрасль", desc: "Контроль акваторий и судов." },
						{
							title: "Оборона и разведка",
							desc: "Ситуационная осведомлённость.",
						},
					],
				},
				{
					title: "AI-продукты ГИС-центра",
					items: [
						{
							title: "Обнаружение вырубки лесов",
							desc: "Контроль лесного покрова.",
						},
						{ title: "Обнаружение зданий", desc: "Инвентаризация застройки." },
						{ title: "Обнаружение теплиц", desc: "Учёт агроинфраструктуры." },
						{
							title: "Обнаружение транспорта и судов",
							desc: "Детекция объектов.",
						},
						{
							title: "Super-resolution",
							desc: "Повышение разрешения снимков.",
						},
						{ title: "GEO360", desc: "360-градусная геовизуализация." },
					],
				},
			],
			highlights: [
				{ value: "6", label: "секторов применения" },
				{ value: "7", label: "ключевых преимуществ" },
				{ value: "AI", label: "продукты ГИС-центра" },
				{ value: "2", label: "веб-продукта для клиентов" },
			],
			faqs: [
				{
					question: "Можно ли получить снимки конкретного участка по запросу?",
					answer:
						"Да. Услуга включает съёмку требуемых участков земной поверхности, а также доступ к архиву спутниковых снимков.",
				},
				{
					question: "Что такое Farmer App?",
					answer:
						"Это автоматизированный инструмент анализа сельхозземель, объединяющий спутниковые снимки с полевыми осмотрами для повышения урожайности.",
				},
			],
		},
		"nazemnaya-stanciya": {
			key: "nazemnaya-stanciya",
			seoTitle:
				"Наземная станция как услуга Azercosmos — телепорт WTA, uplink, TT&C",
			seoDesc:
				"Единственный в регионе телепорт с сертификатом WTA в Баку: co-location, uplink, TT&C, станция прямого приёма и резервные мощности в Ku- и C-диапазонах.",
			kicker: "Спутниковые услуги",
			title: "Наземная станция как услуга",
			heroDesc:
				"Azercosmos эксплуатирует единственный в регионе телепорт, сертифицированный WTA, способный принимать сигналы как через спутник, так и по оптоволоконным линиям связи.",
			introTitle: "Ground Station as a Service",
			intro:
				"Телепорт расположен в Баку и предоставляет услуги в Европе, на Ближнем Востоке, в Центральной Азии и Африке в Ku- и C-диапазонах. Приём сигнала возможен как через спутник, так и по оптоволоконным линиям.\n\nРешение позволяет операторам и владельцам спутников использовать сертифицированную наземную инфраструктуру без капитальных вложений в собственный телепорт.",
			groups: [
				{
					title: "Услуги наземной станции",
					items: [
						{
							title: "Хостинг и co-location",
							desc: "Размещение оборудования.",
						},
						{ title: "Uplink", desc: "Услуги восходящей линии связи." },
						{
							title: "TT&C",
							desc: "Слежение, телеметрия и командное управление.",
						},
						{ title: "Станция прямого приёма", desc: "Прямой приём сигнала." },
						{
							title: "Резервные мощности",
							desc: "Backup и отказоустойчивость.",
						},
						{
							title: "Установка и консалтинг",
							desc: "Инжиниринговая поддержка.",
						},
					],
				},
			],
			highlights: [
				{ value: "WTA", label: "сертифицированный телепорт" },
				{ value: "Ku/C", label: "рабочие диапазоны" },
				{ value: "1", label: "единственный в регионе" },
				{ value: "24/7", label: "режим работы" },
			],
			partnersTitle: "Технологические партнёры",
			partners: ["Oasis Networks", "LeafSpace", "Emposat", "Kratos"],
			faqs: [
				{
					question: "Нужно ли строить собственный телепорт?",
					answer:
						"Нет. Наземная станция как услуга даёт доступ к сертифицированной WTA инфраструктуре Azercosmos без капитальных затрат.",
				},
				{
					question: "Какие операции поддерживает станция?",
					answer:
						"Co-location, uplink, TT&C, прямой приём, резервные мощности, а также установку и консультационную поддержку.",
				},
			],
		},
		"obuchenie-i-konsalting": {
			key: "obuchenie-i-konsalting",
			seoTitle:
				"Обучение и консультирование Azercosmos — спутники, ГИС, спектр",
			seoDesc:
				"Azercosmos передаёт экспертизу в шести областях: управление спутниками, ГИС и ДЗЗ, спутниковая связь, стратегический консалтинг, управление спектром и наземные системы.",
			kicker: "Спутниковые услуги",
			title: "Обучение и консультирование",
			heroDesc:
				"Azercosmos передаёт накопленный опыт эксплуатации спутниковой инфраструктуры через программы обучения и консультирования в шести ключевых областях.",
			introTitle: "Экспертиза космического агентства",
			intro:
				"Программы охватывают весь жизненный цикл спутниковых систем — от управления космическими аппаратами до наземных систем и управления радиочастотным спектром. Обучение опирается на реальный операционный опыт первого и единственного спутникового оператора Азербайджана.",
			groups: [
				{
					title: "Области обучения и консалтинга",
					items: [
						{
							title: "Системы управления спутниками",
							desc: "Эксплуатация космических аппаратов.",
						},
						{
							title: "ГИС и дистанционное зондирование",
							desc: "Обработка и анализ данных.",
						},
						{
							title: "Спутниковая связь",
							desc: "Проектирование и эксплуатация каналов.",
						},
						{
							title: "Стратегический консалтинг",
							desc: "Развитие космических программ.",
						},
						{
							title: "Управление радиочастотным спектром",
							desc: "Регулирование и координация.",
						},
						{ title: "Наземные системы", desc: "Инфраструктура и станции." },
					],
				},
			],
			highlights: [
				{ value: "6", label: "областей экспертизы" },
				{ value: "240+", label: "специалистов агентства" },
				{ value: "200+", label: "партнёров по миру" },
			],
			faqs: [
				{
					question: "Для кого предназначены программы обучения?",
					answer:
						"Для операторов, государственных структур и компаний, развивающих собственные космические и спутниковые компетенции.",
				},
			],
		},
		"issledovaniya-i-razrabotki": {
			key: "issledovaniya-i-razrabotki",
			seoTitle:
				"Научные исследования и разработки Azercosmos — R&D, TVAC, IAC 2023",
			seoDesc:
				"R&D Azercosmos в механике, электронике и ПО, международное сотрудничество с ICESCO, Intelsat, Turksat, Measat, собственная термовакуумная камера и проведение IAC 2023.",
			kicker: "Спутниковые услуги",
			title: "Научные исследования и разработки",
			heroDesc:
				"Azercosmos ведёт научно-исследовательские и опытно-конструкторские работы в области механики, электроники и программной инженерии, укрепляя космический потенциал через международное сотрудничество.",
			introTitle: "Инновации и международное сотрудничество",
			intro:
				"Компания сотрудничает с ведущими мировыми космическими агентствами и организациями, включая ICESCO, Intelsat, Turksat и Measat, и является членом Международной астронавтической федерации (IAF) и Глобальной ассоциации спутниковых операторов (GSOA).\n\nВпервые в Азербайджане инженеры Azercosmos спроектировали, изготовили и испытали термовакуумную камеру (TVAC), воспроизводящую тепловые и вакуумные условия космоса и оптимизированную для кубсатов и малых спутниковых полезных нагрузок.",
			groups: [
				{
					title: "Направления R&D и достижения",
					items: [
						{
							title: "Механика, электроника, ПО",
							desc: "Инженерные разработки.",
						},
						{
							title: "Термовакуумная камера (TVAC)",
							desc: "Испытания спутников в условиях орбиты.",
						},
						{ title: "IAC 2023 в Баку", desc: "5410 делегатов из 132 стран." },
						{
							title: "Цифровая платформа по климату",
							desc: "Борьба с изменением климата.",
						},
						{
							title: "Всемирный саммит космических лидеров",
							desc: "В рамках COP29.",
						},
						{
							title: "Развитие кадрового потенциала",
							desc: "Инновации и компетенции.",
						},
					],
				},
			],
			highlights: [
				{ value: "IAF", label: "член федерации" },
				{ value: "GSOA", label: "член ассоциации" },
				{ value: "132", label: "страны на IAC 2023" },
				{ value: "TVAC", label: "собственная камера" },
			],
			partnersTitle: "Международные партнёры",
			partners: ["ICESCO", "Intelsat", "Turksat", "Measat"],
			faqs: [
				{
					question: "Что такое термовакуумная камера (TVAC)?",
					answer:
						"Это система, воспроизводящая тепловые и вакуумные условия космоса для тестирования спутников; она оптимизирована для кубсатов и малых полезных нагрузок.",
				},
			],
		},
		"space-academy": {
			key: "space-academy",
			seoTitle: "SPACE Academy Azercosmos — образование, олимпиады, стажировки",
			seoDesc:
				"SPACE Academy Azercosmos: CanSat Azerbaijan, NASA Space Apps, ActInSpace, Всемирная неделя космоса, стипендии, стажировки и профессиональное обучение.",
			kicker: "Спутниковые услуги",
			title: "SPACE Academy и образование",
			heroDesc:
				"Azercosmos реализует широкий спектр образовательных инициатив под руководством SPACE Academy, готовя будущих специалистов космической отрасли и продвигая космическое образование.",
			introTitle: "Подготовка специалистов будущего",
			intro:
				"Деятельность SPACE Academy направлена на укрепление позиций Азербайджана в космической отрасли: подготовку кадров, поддержку научных исследований, продвижение космического образования и расширение международного сотрудничества.\n\nИнициативы включают конкурс модельных спутников CanSat Azerbaijan, конкурс по дистанционному зондированию, мероприятия Всемирной недели космоса, NASA Space Apps Azerbaijan, ActInSpace и программу «Основы космической медицины».",
			groups: [
				{
					title: "Направления SPACE Academy",
					items: [
						{
							title: "Олимпиады и конкурсы",
							desc: "CanSat, ДЗЗ, космические челленджи.",
						},
						{
							title: "Летние и зимние школы",
							desc: "Интенсивные образовательные программы.",
						},
						{
							title: "Стипендии и стажировки",
							desc: "Поддержка талантливой молодёжи.",
						},
						{
							title: "Профессиональное обучение",
							desc: "Развитие отраслевых компетенций.",
						},
					],
				},
				{
					title: "Ключевые программы и события",
					items: [
						{
							title: "CanSat Azerbaijan",
							desc: "Конкурс модельных спутников.",
						},
						{
							title: "NASA Space Apps Azerbaijan",
							desc: "Глобальный хакатон.",
						},
						{ title: "ActInSpace", desc: "Международный конкурс инноваций." },
						{
							title: "Всемирная неделя космоса",
							desc: "Просветительские мероприятия.",
						},
					],
				},
			],
			highlights: [
				{ value: "4", label: "направления академии" },
				{ value: "6+", label: "образовательных программ" },
			],
			faqs: [
				{
					question: "Кто может участвовать в программах SPACE Academy?",
					answer:
						"Школьники, студенты и молодые специалисты — через олимпиады, конкурсы, школы, стипендии и стажировки.",
				},
			],
		},
	},

	uz: {
		"sputnikovaya-svyaz": {
			key: "sputnikovaya-svyaz",
			seoTitle:
				"Azercosmos sun'iy yo'ldosh aloqasi va teleeshittirish — videoxizmatlar, VSAT, DTH",
			seoDesc:
				"Azercosmos sun'iy yo'ldosh aloqasining to'liq spektri: DTH-televidenie, videosignalni qabul qilish va tarqatish, keng polosali kirish, VSAT, IoT/M2M va hamkor teleportlar.",
			kicker: "Sun'iy yo'ldosh xizmatlari",
			title: "Sun'iy yo'ldosh aloqasi va teleeshittirish",
			heroDesc:
				"Azercosmos Yevropa, Yaqin Sharq, Markaziy Osiyo va Afrikada sun'iy yo'ldosh aloqasining to'liq spektrini taqdim etadi — to'g'ridan-to'g'ri teleeshittirishdan keng polosali kirish va IoT gacha.",
			introTitle: "Kosmosdan videoxizmatlar va ma'lumot uzatish",
			intro:
				"Sun'iy yo'ldosh aloqasi xizmatlari videoxizmatlar hamda ma'lumot uzatish va aloqa xizmatlariga bo'linadi. Guruh flagmani Azerspace-1 (46° sh.u.) Ku- va C-diapazonlarda ishlaydi va Yevropa uchun eng kuchli nurlardan biriga (EIRP 53 dBW) ega.\n\nMijozlarni qo'llab-quvvatlash ko'p tilli xodimlar, kanallarni tez ulash va 24/7 mavjudlik bilan ta'minlanadi.",
			groups: [
				{
					title: "Videoxizmatlar",
					items: [
						{
							title: "To'g'ridan-to'g'ri teleeshittirish (DTH)",
							desc: "TV ni to'g'ridan-to'g'ri abonentlarga yetkazish.",
						},
						{
							title: "Videosignalni qabul qilish va tarqatish",
							desc: "Kontentni magistral tarqatish.",
						},
						{ title: "Turnaround", desc: "Kanallardan vaqtincha foydalanish." },
						{
							title: "Sun'iy yo'ldosh kontentini qabul qilish",
							desc: "Signalni olish va qayta ishlash.",
						},
						{
							title: "Occasional use",
							desc: "Tadbirlar uchun bir martalik foydalanish.",
						},
						{
							title: "IP orqali video va DTT",
							desc: "Raqamli yer usti televideniyesi.",
						},
						{
							title: "Pullik televidenie",
							desc: "Pay-TV operatorlariga xizmatlar.",
						},
					],
				},
				{
					title: "Ma'lumot uzatish va aloqa",
					items: [
						{
							title: "Boshqariladigan sun'iy yo'ldosh aloqasi",
							desc: "Kalit topshirilgan managed-servis.",
						},
						{
							title: "Keng polosali kirish va VNO",
							desc: "Internet va virtual tarmoq operatori.",
						},
						{
							title: "IoT/M2M uchun VSAT",
							desc: "Masofaviy aloqa va telemetriya.",
						},
						{
							title: "Sun'iy yo'ldosh orqali IP va IP-trunking",
							desc: "Magistral IP-kanallar.",
						},
						{
							title: "Magistral mobil aloqa",
							desc: "Masofaviy tarmoqlar uchun backhaul.",
						},
						{
							title: "Hamkor teleportlar",
							desc: "Global qabul nuqtalari tarmog'i.",
						},
					],
				},
			],
			highlights: [
				{ value: "100M+", label: "qamrovdagi xonadon" },
				{ value: "200+", label: "kanal, 5 tilda" },
				{ value: "93%", label: "mamnunlik (2024)" },
				{ value: "4", label: "qamrov mintaqasi" },
			],
			partnersTitle: "Hamkor teleportlar",
			partners: [
				"Azam TV",
				"HorizonSat",
				"iSAT Africa",
				"InterSAT",
				"IABG",
				"K-Net",
				"Liquid Intelligent Technologies",
				"Skynetworks",
				"Signalhorn",
				"Space Engineering Services",
				"Telemedia",
				"Teleport Uydu Haberleşme",
			],
			faqs: [
				{
					question:
						"Azercosmos sun'iy yo'ldosh aloqasi qaysi mintaqalarni qamrab oladi?",
					answer:
						"Xizmatlar Yevropa, Yaqin Sharq, Markaziy Osiyo va Afrikada Ku- va C-diapazonlarda mavjud.",
				},
				{
					question:
						"Yechim yer infratuzilmasisiz masofaviy obyektlarga mos keladimi?",
					answer:
						"Ha. VSAT va ma'lumot uzatish xizmatlari yer kanallari bo'lmagan joylarda aloqa va IoT/M2M ni ta'minlaydi.",
				},
			],
		},
		"distancionnoe-zondirovanie": {
			key: "distancionnoe-zondirovanie",
			seoTitle:
				"Azercosmos masofadan zondlash va GIS — tasvirlar, AI, Farmer App",
			seoDesc:
				"Qishloq xo'jaligi, ekologiya, shaharsozlik va mudofaa uchun Azercosmos sun'iy yo'ldosh tasvirlari va GIS-tahlili. AI-mahsulotlar, Farmer App va WebGIS.",
			kicker: "Sun'iy yo'ldosh xizmatlari",
			title: "Masofadan zondlash va GIS",
			heroDesc:
				"Azercosmos sun'iy yo'ldosh tasvirlari va GIS-tahlilini oltita sektorda qo'llaydi — qishloq xo'jaligidan mudofaagacha, o'z GIS-markazi va sun'iy intellektga asoslangan mahsulotlarga tayanib.",
			introTitle: "Qaror qabul qilish uchun kosmosdan ma'lumotlar",
			intro:
				"Xizmatlar asosida sun'iy intellekt, fotogrammetrik ishlov va tematik tahlilni birlashtirgan Azercosmos GIS-markazi yotadi. 2014-yilda uchirilgan Azersky sun'iy yo'ldoshi masofadan zondlash va GIS xizmatlarining asosidir.\n\nImkoniyatlar oxirgi foydalanuvchilar uchun veb-mahsulotlar bilan kengaytirilgan: Farmer App — qishloq xo'jaligi yerlarini avtomatik tahlil qilish, va WebGIS — real vaqtda geoma'lumotlarni yaratish va tahlil qilish platformasi.",
			groups: [
				{
					title: "Tarmoqlarda qo'llash",
					items: [
						{
							title: "Qishloq xo'jaligi",
							desc: "Dalalar va hosildorlik tahlili.",
						},
						{ title: "Shaharsozlik", desc: "Hududlarni rivojlantirish." },
						{ title: "Ekologiya", desc: "Atrof-muhit monitoringi." },
						{ title: "Turizm", desc: "Kartografiya va rejalashtirish." },
						{ title: "Dengiz sohasi", desc: "Akvatoriya va kemalar nazorati." },
						{ title: "Mudofaa va razvedka", desc: "Vaziyatdan xabardorlik." },
					],
				},
				{
					title: "GIS-markaz AI-mahsulotlari",
					items: [
						{
							title: "O'rmonlar kesilishini aniqlash",
							desc: "O'rmon qoplamini nazorat qilish.",
						},
						{
							title: "Binolarni aniqlash",
							desc: "Qurilishni inventarizatsiya qilish.",
						},
						{
							title: "Issiqxonalarni aniqlash",
							desc: "Agroinfratuzilma hisobi.",
						},
						{
							title: "Transport va kemalarni aniqlash",
							desc: "Obyektlarni detektsiya qilish.",
						},
						{ title: "Super-resolution", desc: "Tasvir aniqligini oshirish." },
						{ title: "GEO360", desc: "360 gradusli geovizualizatsiya." },
					],
				},
			],
			highlights: [
				{ value: "6", label: "qo'llash sektori" },
				{ value: "7", label: "asosiy afzallik" },
				{ value: "AI", label: "GIS-markaz mahsulotlari" },
				{ value: "2", label: "mijozlar uchun veb-mahsulot" },
			],
			faqs: [
				{
					question:
						"Ma'lum bir hududning tasvirlarini so'rov bo'yicha olish mumkinmi?",
					answer:
						"Ha. Xizmat kerakli yer yuzasi hududlarini suratga olishni hamda sun'iy yo'ldosh tasvirlari arxiviga kirishni o'z ichiga oladi.",
				},
				{
					question: "Farmer App nima?",
					answer:
						"Bu hosildorlikni oshirish uchun sun'iy yo'ldosh tasvirlarini dala ko'riklari bilan birlashtiradigan qishloq xo'jaligi yerlarini avtomatik tahlil qilish vositasi.",
				},
			],
		},
		"nazemnaya-stanciya": {
			key: "nazemnaya-stanciya",
			seoTitle:
				"Azercosmos yer stansiyasi xizmati — WTA teleport, uplink, TT&C",
			seoDesc:
				"Bokudagi mintaqadagi yagona WTA sertifikatli teleport: co-location, uplink, TT&C, to'g'ridan-to'g'ri qabul stansiyasi va zaxira quvvatlar Ku- va C-diapazonlarda.",
			kicker: "Sun'iy yo'ldosh xizmatlari",
			title: "Yer stansiyasi xizmati",
			heroDesc:
				"Azercosmos mintaqadagi yagona WTA sertifikatli teleportni boshqaradi — signalni ham sun'iy yo'ldosh, ham optik tolali liniyalar orqali qabul qila oladi.",
			introTitle: "Ground Station as a Service",
			intro:
				"Teleport Bokuda joylashgan va Yevropa, Yaqin Sharq, Markaziy Osiyo va Afrikada Ku- va C-diapazonlarda xizmat ko'rsatadi. Signal ham sun'iy yo'ldosh, ham optik tolali liniyalar orqali qabul qilinadi.\n\nYechim operatorlar va sun'iy yo'ldosh egalariga o'z teleportiga kapital sarmoya kiritmasdan sertifikatlangan yer infratuzilmasidan foydalanish imkonini beradi.",
			groups: [
				{
					title: "Yer stansiyasi xizmatlari",
					items: [
						{
							title: "Hosting va co-location",
							desc: "Uskunalarni joylashtirish.",
						},
						{ title: "Uplink", desc: "Yuqoriga uzatuvchi liniya xizmatlari." },
						{
							title: "TT&C",
							desc: "Kuzatuv, telemetriya va buyruq boshqaruvi.",
						},
						{
							title: "To'g'ridan-to'g'ri qabul stansiyasi",
							desc: "Signalni bevosita qabul qilish.",
						},
						{ title: "Zaxira quvvatlar", desc: "Backup va uzluksizlik." },
						{
							title: "O'rnatish va konsalting",
							desc: "Muhandislik qo'llab-quvvatlash.",
						},
					],
				},
			],
			highlights: [
				{ value: "WTA", label: "sertifikatli teleport" },
				{ value: "Ku/C", label: "ishchi diapazonlar" },
				{ value: "1", label: "mintaqadagi yagona" },
				{ value: "24/7", label: "ish rejimi" },
			],
			partnersTitle: "Texnologik hamkorlar",
			partners: ["Oasis Networks", "LeafSpace", "Emposat", "Kratos"],
			faqs: [
				{
					question: "O'z teleportini qurish kerakmi?",
					answer:
						"Yo'q. Yer stansiyasi xizmati kapital xarajatlarsiz Azercosmos ning WTA sertifikatli infratuzilmasiga kirish imkonini beradi.",
				},
				{
					question: "Stansiya qanday operatsiyalarni qo'llab-quvvatlaydi?",
					answer:
						"Co-location, uplink, TT&C, to'g'ridan-to'g'ri qabul, zaxira quvvatlar, shuningdek o'rnatish va konsalting.",
				},
			],
		},
		"obuchenie-i-konsalting": {
			key: "obuchenie-i-konsalting",
			seoTitle:
				"Azercosmos o'qitish va konsalting — sun'iy yo'ldosh, GIS, spektr",
			seoDesc:
				"Azercosmos oltita sohada ekspertizani uzatadi: sun'iy yo'ldoshlarni boshqarish, GIS va masofadan zondlash, sun'iy yo'ldosh aloqasi, strategik konsalting, spektrni boshqarish va yer tizimlari.",
			kicker: "Sun'iy yo'ldosh xizmatlari",
			title: "O'qitish va konsalting",
			heroDesc:
				"Azercosmos sun'iy yo'ldosh infratuzilmasini boshqarishdagi tajribasini oltita asosiy sohada o'qitish va konsalting dasturlari orqali uzatadi.",
			introTitle: "Kosmik agentlik ekspertizasi",
			intro:
				"Dasturlar sun'iy yo'ldosh tizimlarining butun hayotiy siklini qamrab oladi — kosmik apparatlarni boshqarishdan yer tizimlari va radiochastota spektrini boshqarishgacha. O'qitish Ozarbayjonning birinchi va yagona sun'iy yo'ldosh operatorining real operatsion tajribasiga tayanadi.",
			groups: [
				{
					title: "O'qitish va konsalting sohalari",
					items: [
						{
							title: "Sun'iy yo'ldoshlarni boshqarish tizimlari",
							desc: "Kosmik apparatlar ekspluatatsiyasi.",
						},
						{
							title: "GIS va masofadan zondlash",
							desc: "Ma'lumotlarni qayta ishlash va tahlil.",
						},
						{
							title: "Sun'iy yo'ldosh aloqasi",
							desc: "Kanallarni loyihalash va ekspluatatsiya.",
						},
						{
							title: "Strategik konsalting",
							desc: "Kosmik dasturlarni rivojlantirish.",
						},
						{
							title: "Radiochastota spektrini boshqarish",
							desc: "Tartibga solish va muvofiqlashtirish.",
						},
						{ title: "Yer tizimlari", desc: "Infratuzilma va stansiyalar." },
					],
				},
			],
			highlights: [
				{ value: "6", label: "ekspertiza sohasi" },
				{ value: "240+", label: "agentlik mutaxassisi" },
				{ value: "200+", label: "dunyo bo'ylab hamkor" },
			],
			faqs: [
				{
					question: "O'qitish dasturlari kimlar uchun mo'ljallangan?",
					answer:
						"Operatorlar, davlat tuzilmalari va o'z kosmik hamda sun'iy yo'ldosh kompetensiyalarini rivojlantiruvchi kompaniyalar uchun.",
				},
			],
		},
		"issledovaniya-i-razrabotki": {
			key: "issledovaniya-i-razrabotki",
			seoTitle: "Azercosmos tadqiqot va ishlanmalar — R&D, TVAC, IAC 2023",
			seoDesc:
				"Azercosmos mexanika, elektronika va dasturiy ta'minotdagi R&D, ICESCO, Intelsat, Turksat, Measat bilan xalqaro hamkorlik, o'z termovakuum kamerasi va IAC 2023 o'tkazilishi.",
			kicker: "Sun'iy yo'ldosh xizmatlari",
			title: "Tadqiqot va ishlanmalar",
			heroDesc:
				"Azercosmos mexanika, elektronika va dasturiy muhandislik sohasida ilmiy-tadqiqot va tajriba-konstruktorlik ishlarini olib boradi, xalqaro hamkorlik orqali kosmik salohiyatni mustahkamlaydi.",
			introTitle: "Innovatsiyalar va xalqaro hamkorlik",
			intro:
				"Kompaniya ICESCO, Intelsat, Turksat va Measat kabi yetakchi jahon kosmik agentliklari va tashkilotlari bilan hamkorlik qiladi hamda Xalqaro astronavtika federatsiyasi (IAF) va Global sun'iy yo'ldosh operatorlari assotsiatsiyasi (GSOA) a'zosidir.\n\nOzarbayjonda birinchi marta Azercosmos muhandislari kosmosning issiqlik va vakuum sharoitlarini takrorlaydigan hamda kubsatlar va kichik sun'iy yo'ldosh yuklari uchun optimallashtirilgan termovakuum kamerasini (TVAC) loyihalab, ishlab chiqdilar va sinovdan o'tkazdilar.",
			groups: [
				{
					title: "R&D yo'nalishlari va yutuqlar",
					items: [
						{
							title: "Mexanika, elektronika, DT",
							desc: "Muhandislik ishlanmalari.",
						},
						{
							title: "Termovakuum kamerasi (TVAC)",
							desc: "Sun'iy yo'ldoshlarni orbita sharoitida sinash.",
						},
						{ title: "Bokuda IAC 2023", desc: "132 mamlakatdan 5410 delegat." },
						{
							title: "Raqamli iqlim platformasi",
							desc: "Iqlim o'zgarishiga qarshi kurash.",
						},
						{
							title: "Jahon kosmik yetakchilari sammiti",
							desc: "COP29 doirasida.",
						},
						{
							title: "Kadrlar salohiyatini rivojlantirish",
							desc: "Innovatsiyalar va kompetensiyalar.",
						},
					],
				},
			],
			highlights: [
				{ value: "IAF", label: "federatsiya a'zosi" },
				{ value: "GSOA", label: "assotsiatsiya a'zosi" },
				{ value: "132", label: "IAC 2023 dagi davlat" },
				{ value: "TVAC", label: "o'z kamerasi" },
			],
			partnersTitle: "Xalqaro hamkorlar",
			partners: ["ICESCO", "Intelsat", "Turksat", "Measat"],
			faqs: [
				{
					question: "Termovakuum kamerasi (TVAC) nima?",
					answer:
						"Bu sun'iy yo'ldoshlarni sinash uchun kosmosning issiqlik va vakuum sharoitlarini takrorlaydigan tizim; u kubsatlar va kichik yuklar uchun optimallashtirilgan.",
				},
			],
		},
		"space-academy": {
			key: "space-academy",
			seoTitle: "Azercosmos SPACE Academy — ta'lim, olimpiadalar, amaliyotlar",
			seoDesc:
				"Azercosmos SPACE Academy: CanSat Azerbaijan, NASA Space Apps, ActInSpace, Jahon kosmik haftasi, stipendiyalar, amaliyotlar va kasbiy o'qitish.",
			kicker: "Sun'iy yo'ldosh xizmatlari",
			title: "SPACE Academy va ta'lim",
			heroDesc:
				"Azercosmos SPACE Academy rahbarligida keng ta'lim tashabbuslarini amalga oshiradi, kelajak kosmik soha mutaxassislarini tayyorlaydi va kosmik ta'limni ilgari suradi.",
			introTitle: "Kelajak mutaxassislarini tayyorlash",
			intro:
				"SPACE Academy faoliyati Ozarbayjonning kosmik sohadagi mavqeini mustahkamlashga qaratilgan: kadrlar tayyorlash, ilmiy tadqiqotlarni qo'llab-quvvatlash, kosmik ta'limni ilgari surish va xalqaro hamkorlikni kengaytirish.\n\nTashabbuslar CanSat Azerbaijan model sun'iy yo'ldoshlar tanlovi, masofadan zondlash tanlovi, Jahon kosmik haftasi tadbirlari, NASA Space Apps Azerbaijan, ActInSpace va «Kosmik tibbiyot asoslari» dasturini o'z ichiga oladi.",
			groups: [
				{
					title: "SPACE Academy yo'nalishlari",
					items: [
						{
							title: "Olimpiadalar va tanlovlar",
							desc: "CanSat, masofadan zondlash, kosmik challenjlar.",
						},
						{
							title: "Yozgi va qishki maktablar",
							desc: "Intensiv ta'lim dasturlari.",
						},
						{
							title: "Stipendiyalar va amaliyotlar",
							desc: "Iqtidorli yoshlarni qo'llab-quvvatlash.",
						},
						{
							title: "Kasbiy o'qitish",
							desc: "Soha kompetensiyalarini rivojlantirish.",
						},
					],
				},
				{
					title: "Asosiy dasturlar va tadbirlar",
					items: [
						{
							title: "CanSat Azerbaijan",
							desc: "Model sun'iy yo'ldoshlar tanlovi.",
						},
						{ title: "NASA Space Apps Azerbaijan", desc: "Global xakaton." },
						{ title: "ActInSpace", desc: "Xalqaro innovatsiyalar tanlovi." },
						{ title: "Jahon kosmik haftasi", desc: "Ma'rifiy tadbirlar." },
					],
				},
			],
			highlights: [
				{ value: "4", label: "akademiya yo'nalishi" },
				{ value: "6+", label: "ta'lim dasturi" },
			],
			faqs: [
				{
					question: "SPACE Academy dasturlarida kim ishtirok eta oladi?",
					answer:
						"Maktab o'quvchilari, talabalar va yosh mutaxassislar — olimpiadalar, tanlovlar, maktablar, stipendiyalar va amaliyotlar orqali.",
				},
			],
		},
	},

	en: {
		"sputnikovaya-svyaz": {
			key: "sputnikovaya-svyaz",
			seoTitle:
				"Azercosmos Satellite Communications & Broadcasting — video, VSAT, DTH",
			seoDesc:
				"The full range of Azercosmos satellite communication services: DTH TV, video reception and distribution, broadband, VSAT, IoT/M2M and partner teleports.",
			kicker: "Satellite Services",
			title: "Satellite Communications & Broadcasting",
			heroDesc:
				"Azercosmos provides a full range of satellite communication services across Europe, the Middle East, Central Asia and Africa — from direct broadcasting to broadband and IoT.",
			introTitle: "Video and data services from space",
			intro:
				"Satellite communication services are broadly divided into video services and data & connectivity services. The constellation flagship Azerspace-1 (46° E) operates in Ku- and C-bands and features one of the most powerful beams for Europe with an EIRP of 53 dBW.\n\nCustomer support is provided by multilingual staff, rapid channel provisioning and round-the-clock availability.",
			groups: [
				{
					title: "Video services",
					items: [
						{
							title: "Direct-to-Home (DTH)",
							desc: "TV delivered straight to subscribers.",
						},
						{
							title: "Video reception & distribution",
							desc: "Backbone content delivery.",
						},
						{ title: "Turnaround", desc: "Temporary channel usage services." },
						{
							title: "Satellite content reception",
							desc: "Signal capture and processing.",
						},
						{ title: "Occasional use", desc: "One-off usage for events." },
						{
							title: "Video over IP & DTT",
							desc: "Digital terrestrial television.",
						},
						{
							title: "Pay-TV services",
							desc: "Services for pay-TV operators.",
						},
					],
				},
				{
					title: "Data & connectivity",
					items: [
						{
							title: "Managed satellite connectivity",
							desc: "Turnkey managed service.",
						},
						{
							title: "Broadband & VNO",
							desc: "Internet and virtual network operator.",
						},
						{
							title: "VSAT for IoT/M2M",
							desc: "Remote connectivity and telemetry.",
						},
						{
							title: "IP over satellite & IP trunking",
							desc: "Backbone IP channels.",
						},
						{
							title: "Cellular backhaul",
							desc: "Backhaul for distributed networks.",
						},
						{
							title: "Partner teleports",
							desc: "Global network of reception points.",
						},
					],
				},
			],
			highlights: [
				{ value: "100M+", label: "households reached" },
				{ value: "200+", label: "channels in 5 languages" },
				{ value: "93%", label: "satisfaction (2024)" },
				{ value: "4", label: "coverage regions" },
			],
			partnersTitle: "Partner teleports",
			partners: [
				"Azam TV",
				"HorizonSat",
				"iSAT Africa",
				"InterSAT",
				"IABG",
				"K-Net",
				"Liquid Intelligent Technologies",
				"Skynetworks",
				"Signalhorn",
				"Space Engineering Services",
				"Telemedia",
				"Teleport Uydu Haberleşme",
			],
			faqs: [
				{
					question:
						"Which regions does Azercosmos satellite communication cover?",
					answer:
						"Services are available across Europe, the Middle East, Central Asia and Africa in Ku- and C-bands.",
				},
				{
					question:
						"Is the solution suitable for remote sites without ground infrastructure?",
					answer:
						"Yes. VSAT and data services provide connectivity and IoT/M2M where terrestrial links are unavailable.",
				},
			],
		},
		"distancionnoe-zondirovanie": {
			key: "distancionnoe-zondirovanie",
			seoTitle: "Azercosmos Earth Observation & GIS — imagery, AI, Farmer App",
			seoDesc:
				"Azercosmos satellite imagery and GIS analysis for agriculture, ecology, urban planning and defense. AI products, Farmer App and WebGIS.",
			kicker: "Satellite Services",
			title: "Earth Observation & GIS",
			heroDesc:
				"Azercosmos applies satellite imagery and GIS analysis across six sectors — from agriculture to defense — powered by its own GIS Center and AI-based products.",
			introTitle: "Data from space for decision-making",
			intro:
				"The services are built around the Azercosmos GIS Center, combining artificial intelligence, photogrammetric processing and thematic data analysis. The Azersky satellite, launched in 2014, serves as the backbone of EO and GIS services.\n\nCapabilities are extended with end-user web products: Farmer App — automated analysis of agricultural land, and WebGIS — a platform for creating and analyzing geodata in real time.",
			groups: [
				{
					title: "Industry applications",
					items: [
						{ title: "Agriculture", desc: "Field and yield analysis." },
						{ title: "Urban planning", desc: "Territory development." },
						{ title: "Ecology", desc: "Environmental monitoring." },
						{ title: "Tourism", desc: "Cartography and planning." },
						{ title: "Maritime", desc: "Waters and vessel control." },
						{ title: "Defense & intelligence", desc: "Situational awareness." },
					],
				},
				{
					title: "GIS Center AI products",
					items: [
						{
							title: "Deforestation detection",
							desc: "Forest cover monitoring.",
						},
						{ title: "Building detection", desc: "Built-up inventory." },
						{
							title: "Greenhouse detection",
							desc: "Agro-infrastructure accounting.",
						},
						{ title: "Vehicle & vessel detection", desc: "Object detection." },
						{
							title: "Super-resolution",
							desc: "Image resolution enhancement.",
						},
						{ title: "GEO360", desc: "360-degree geovisualization." },
					],
				},
			],
			highlights: [
				{ value: "6", label: "application sectors" },
				{ value: "7", label: "key advantages" },
				{ value: "AI", label: "GIS Center products" },
				{ value: "2", label: "client web products" },
			],
			faqs: [
				{
					question: "Can imagery of a specific area be obtained on request?",
					answer:
						"Yes. The service includes imaging of required areas of the Earth's surface as well as access to the satellite imagery archive.",
				},
				{
					question: "What is the Farmer App?",
					answer:
						"It is an automated tool for analyzing agricultural land, combining satellite imagery with field inspections to improve yields.",
				},
			],
		},
		"nazemnaya-stanciya": {
			key: "nazemnaya-stanciya",
			seoTitle:
				"Azercosmos Ground Station as a Service — WTA teleport, uplink, TT&C",
			seoDesc:
				"The region's only WTA-certified teleport in Baku: co-location, uplink, TT&C, direct reception station and backup capacity in Ku- and C-bands.",
			kicker: "Satellite Services",
			title: "Ground Station as a Service",
			heroDesc:
				"Azercosmos operates the region's only WTA-certified teleport, capable of receiving signals both via satellite and over fiber-optic links.",
			introTitle: "Ground Station as a Service",
			intro:
				"The teleport is located in Baku and provides services across Europe, the Middle East, Central Asia and Africa in Ku- and C-bands. Signal reception is possible both via satellite and over fiber-optic lines.\n\nThe solution lets operators and satellite owners use certified ground infrastructure without capital investment in their own teleport.",
			groups: [
				{
					title: "Ground station services",
					items: [
						{ title: "Hosting & co-location", desc: "Equipment placement." },
						{ title: "Uplink", desc: "Uplink services." },
						{ title: "TT&C", desc: "Tracking, telemetry and command." },
						{
							title: "Direct reception station",
							desc: "Direct signal reception.",
						},
						{ title: "Backup capacity", desc: "Redundancy and resilience." },
						{
							title: "Installation & consulting",
							desc: "Engineering support.",
						},
					],
				},
			],
			highlights: [
				{ value: "WTA", label: "certified teleport" },
				{ value: "Ku/C", label: "operating bands" },
				{ value: "1", label: "only one in the region" },
				{ value: "24/7", label: "operation" },
			],
			partnersTitle: "Technology partners",
			partners: ["Oasis Networks", "LeafSpace", "Emposat", "Kratos"],
			faqs: [
				{
					question: "Do I need to build my own teleport?",
					answer:
						"No. Ground Station as a Service provides access to Azercosmos' WTA-certified infrastructure without capital expenditure.",
				},
				{
					question: "What operations does the station support?",
					answer:
						"Co-location, uplink, TT&C, direct reception, backup capacity, as well as installation and consulting support.",
				},
			],
		},
		"obuchenie-i-konsalting": {
			key: "obuchenie-i-konsalting",
			seoTitle: "Azercosmos Training & Consultancy — satellites, GIS, spectrum",
			seoDesc:
				"Azercosmos transfers expertise across six areas: satellite operations, GIS and remote sensing, satellite communications, strategic consulting, spectrum management and ground systems.",
			kicker: "Satellite Services",
			title: "Training & Consultancy",
			heroDesc:
				"Azercosmos shares its accumulated experience of operating satellite infrastructure through training and consultancy programs across six key areas.",
			introTitle: "Space agency expertise",
			intro:
				"The programs cover the entire lifecycle of satellite systems — from spacecraft operations to ground systems and radio-frequency spectrum management. Training is grounded in the real operational experience of Azerbaijan's first and only satellite operator.",
			groups: [
				{
					title: "Training & consulting areas",
					items: [
						{
							title: "Satellite control systems",
							desc: "Spacecraft operations.",
						},
						{
							title: "GIS & remote sensing",
							desc: "Data processing and analysis.",
						},
						{
							title: "Satellite communications",
							desc: "Channel design and operation.",
						},
						{
							title: "Strategic consulting",
							desc: "Space program development.",
						},
						{
							title: "Radio-frequency spectrum management",
							desc: "Regulation and coordination.",
						},
						{ title: "Ground systems", desc: "Infrastructure and stations." },
					],
				},
			],
			highlights: [
				{ value: "6", label: "areas of expertise" },
				{ value: "240+", label: "agency specialists" },
				{ value: "200+", label: "partners worldwide" },
			],
			faqs: [
				{
					question: "Who are the training programs intended for?",
					answer:
						"For operators, government bodies and companies developing their own space and satellite competencies.",
				},
			],
		},
		"issledovaniya-i-razrabotki": {
			key: "issledovaniya-i-razrabotki",
			seoTitle: "Azercosmos Research & Development — R&D, TVAC, IAC 2023",
			seoDesc:
				"Azercosmos R&D in mechanics, electronics and software, international cooperation with ICESCO, Intelsat, Turksat, Measat, an in-house thermal vacuum chamber and hosting IAC 2023.",
			kicker: "Satellite Services",
			title: "Research & Development",
			heroDesc:
				"Azercosmos conducts research and development in mechanics, electronics and software engineering, strengthening space capabilities through international cooperation.",
			introTitle: "Innovation and international cooperation",
			intro:
				"The company cooperates with leading global space agencies and organizations including ICESCO, Intelsat, Turksat and Measat, and is a member of the International Astronautical Federation (IAF) and the Global Satellite Operators Association (GSOA).\n\nFor the first time in Azerbaijan, Azercosmos engineers designed, built and tested a thermal vacuum chamber (TVAC) reproducing the thermal and vacuum conditions of space, optimized for CubeSats and small satellite payloads.",
			groups: [
				{
					title: "R&D directions and achievements",
					items: [
						{
							title: "Mechanics, electronics, software",
							desc: "Engineering development.",
						},
						{
							title: "Thermal vacuum chamber (TVAC)",
							desc: "Testing satellites in orbit-like conditions.",
						},
						{
							title: "IAC 2023 in Baku",
							desc: "5,410 delegates from 132 countries.",
						},
						{
							title: "Digital climate platform",
							desc: "Fighting climate change.",
						},
						{ title: "World Space Leaders Summit", desc: "As part of COP29." },
						{
							title: "Talent development",
							desc: "Innovation and competencies.",
						},
					],
				},
			],
			highlights: [
				{ value: "IAF", label: "federation member" },
				{ value: "GSOA", label: "association member" },
				{ value: "132", label: "countries at IAC 2023" },
				{ value: "TVAC", label: "in-house chamber" },
			],
			partnersTitle: "International partners",
			partners: ["ICESCO", "Intelsat", "Turksat", "Measat"],
			faqs: [
				{
					question: "What is a thermal vacuum chamber (TVAC)?",
					answer:
						"It is a system that reproduces the thermal and vacuum conditions of space to test satellites; it is optimized for CubeSats and small payloads.",
				},
			],
		},
		"space-academy": {
			key: "space-academy",
			seoTitle: "Azercosmos SPACE Academy — education, olympiads, internships",
			seoDesc:
				"Azercosmos SPACE Academy: CanSat Azerbaijan, NASA Space Apps, ActInSpace, World Space Week, scholarships, internships and professional training.",
			kicker: "Satellite Services",
			title: "SPACE Academy & Education",
			heroDesc:
				"Azercosmos runs a wide range of educational initiatives led by the SPACE Academy, training the next generation of space specialists and promoting space education.",
			introTitle: "Training the specialists of the future",
			intro:
				"The SPACE Academy focuses on strengthening Azerbaijan's position in the space industry: training talent, supporting research, promoting space education and expanding international cooperation.\n\nInitiatives include the CanSat Azerbaijan model satellite competition, a remote sensing competition, World Space Week events, NASA Space Apps Azerbaijan, ActInSpace and the 'Essentials in Space Medicine' program.",
			groups: [
				{
					title: "SPACE Academy directions",
					items: [
						{
							title: "Olympiads & competitions",
							desc: "CanSat, remote sensing, space challenges.",
						},
						{
							title: "Summer & winter schools",
							desc: "Intensive educational programs.",
						},
						{
							title: "Scholarships & internships",
							desc: "Support for talented youth.",
						},
						{
							title: "Professional training",
							desc: "Developing industry competencies.",
						},
					],
				},
				{
					title: "Key programs & events",
					items: [
						{
							title: "CanSat Azerbaijan",
							desc: "Model satellite competition.",
						},
						{ title: "NASA Space Apps Azerbaijan", desc: "Global hackathon." },
						{
							title: "ActInSpace",
							desc: "International innovation competition.",
						},
						{ title: "World Space Week", desc: "Outreach events." },
					],
				},
			],
			highlights: [
				{ value: "4", label: "academy directions" },
				{ value: "6+", label: "educational programs" },
			],
			faqs: [
				{
					question: "Who can participate in SPACE Academy programs?",
					answer:
						"School students, university students and young professionals — through olympiads, competitions, schools, scholarships and internships.",
				},
			],
		},
	},
};

// ─────────────────────────────────────────────────────────────
//  NARRATIVE TEXT BLOCKS (доп. текст на детальных страницах)
//  Ключ = RU slug сегмент. Абзацы разделяются \n\n.
// ─────────────────────────────────────────────────────────────
export interface SatNarrative {
	title: string;
	body: string;
}

export const satelliteNarratives: Record<
	Locale,
	Record<string, SatNarrative[]>
> = {
	ru: {
		"sputnikovaya-svyaz": [
			{
				title: "Спутниковая связь там, где нет наземных сетей",
				body: "Геостационарные спутники Azercosmos обеспечивают устойчивый канал связи и вещания независимо от наличия оптоволокна или сотовых сетей. Один спутниковый луч покрывает территорию в тысячи километров, поэтому связь одинаково доступна в городе, в горах, в пустыне и на трассе.\n\nДля компаний в Узбекистане это резервный и основной канал для удалённых объектов, магистральный backhaul для операторов, распространение теле- и медиаконтента, а также связь для транспорта и IoT на маршрутах без покрытия. GPS24 выступает единой точкой входа: подбор диапазона, подключение и сопровождение.",
			},
		],
		"distancionnoe-zondirovanie": [
			{
				title: "От спутникового снимка — к готовому решению",
				body: "Ценность дистанционного зондирования не в самом снимке, а в аналитике: ГИС-центр Azercosmos объединяет спутниковые данные, фотограмметрию и алгоритмы искусственного интеллекта, превращая изображения в конкретные ответы — где идёт вырубка, как меняется застройка, каково состояние посевов.\n\nВ условиях Узбекистана это востребовано в сельском хозяйстве (мониторинг полей и урожайности через Farmer App), в экологии, городском планировании и управлении водными ресурсами. Через WebGIS данные доступны в реальном времени и обновляются на единой платформе.",
			},
		],
		"nazemnaya-stanciya": [
			{
				title: "Наземная инфраструктура без капитальных вложений",
				body: "Строительство собственного телепорта — это годы работы и значительные инвестиции. Модель «наземная станция как услуга» позволяет использовать готовую, сертифицированную по стандарту WTA инфраструктуру Azercosmos в Баку и платить только за нужные операции: приём сигнала, uplink, TT&C или размещение оборудования.\n\nРешение подходит операторам спутников, вещателям и компаниям, запускающим малые аппараты и кубсаты. Совместно с технологическими партнёрами (Oasis Networks, LeafSpace, Emposat, Kratos) станция обеспечивает надёжность и резервирование корпоративного уровня.",
			},
		],
		"obuchenie-i-konsalting": [
			{
				title: "Знания, проверенные реальной эксплуатацией",
				body: "Программы обучения и консультирования опираются не на теорию, а на опыт первого и единственного спутникового оператора Азербайджана, эксплуатирующего группировку из трёх аппаратов и сертифицированный телепорт. Это даёт слушателям доступ к практикам, отработанным на действующей инфраструктуре.\n\nФормат гибкий — от отдельных курсов до долгосрочного консалтинга по развитию космических компетенций. Направления охватывают весь цикл: управление спутниками, ГИС и дистанционное зондирование, спутниковую связь, наземные системы и управление радиочастотным спектром.",
			},
		],
		"issledovaniya-i-razrabotki": [
			{
				title: "R&D, который создаёт собственные технологии",
				body: "Azercosmos не только эксплуатирует спутники, но и разрабатывает технологии: инженеры компании впервые в Азербайджане спроектировали и испытали термовакуумную камеру (TVAC), воспроизводящую условия космоса для тестирования аппаратов. Работы ведутся в механике, электронике и программной инженерии.\n\nСила направления — в международном сотрудничестве с ICESCO, Intelsat, Turksat и Measat и членстве в IAF и GSOA. Проведение 74-го Международного астронавтического конгресса (IAC 2023) в Баку с 5410 делегатами из 132 стран закрепило за агентством роль заметного участника мировой космической отрасли.",
			},
		],
		"space-academy": [
			{
				title: "Инвестиция в кадры космической отрасли",
				body: "Технологии работают, пока есть специалисты, способные их развивать. SPACE Academy системно готовит такие кадры: от школьных олимпиад и конкурсов вроде CanSat Azerbaijan до летних и зимних школ, стипендий, стажировок и профессионального обучения.\n\nУчастие в глобальных инициативах — NASA Space Apps, ActInSpace, Всемирная неделя космоса — связывает молодых специалистов с международным сообществом. Для региона это модель того, как выстраивается собственная космическая экспертиза с нуля.",
			},
		],
	},
	uz: {
		"sputnikovaya-svyaz": [
			{
				title: "Yer tarmoqlari yo'q joyda sun'iy yo'ldosh aloqasi",
				body: "Azercosmos geostatsionar sun'iy yo'ldoshlari optik tola yoki uyali tarmoq mavjudligidan qat'i nazar barqaror aloqa va eshittirish kanalini ta'minlaydi. Bitta sun'iy yo'ldosh nuri minglab kilometr hududni qamrab oladi, shuning uchun aloqa shaharda ham, tog'da ham, cho'lda ham, trassada ham bir xilda mavjud.\n\nO'zbekistondagi kompaniyalar uchun bu — masofaviy obyektlar uchun asosiy va zaxira kanal, operatorlar uchun magistral backhaul, tele- va mediakontentni tarqatish, shuningdek qamrovsiz yo'nalishlarda transport va IoT uchun aloqa. GPS24 yagona kirish nuqtasi bo'lib xizmat qiladi: diapazonni tanlash, ulash va qo'llab-quvvatlash.",
			},
		],
		"distancionnoe-zondirovanie": [
			{
				title: "Sun'iy yo'ldosh tasviridan — tayyor yechimgacha",
				body: "Masofadan zondlashning qiymati tasvirning o'zida emas, balki tahlilda: Azercosmos GIS-markazi sun'iy yo'ldosh ma'lumotlari, fotogrammetriya va sun'iy intellekt algoritmlarini birlashtirib, tasvirlarni aniq javoblarga aylantiradi — qayerda o'rmon kesilmoqda, qurilish qanday o'zgarmoqda, ekinlar holati qanday.\n\nO'zbekiston sharoitida bu qishloq xo'jaligida (Farmer App orqali dalalar va hosildorlik monitoringi), ekologiyada, shaharsozlikda va suv resurslarini boshqarishda talab qilinadi. WebGIS orqali ma'lumotlar real vaqtda mavjud va yagona platformada yangilanadi.",
			},
		],
		"nazemnaya-stanciya": [
			{
				title: "Kapital sarmoyasiz yer infratuzilmasi",
				body: "O'z teleportini qurish — bu yillar mehnati va katta investitsiya. «Yer stansiyasi xizmati» modeli Azercosmos ning Bokudagi WTA standarti bo'yicha sertifikatlangan tayyor infratuzilmasidan foydalanish va faqat kerakli operatsiyalar uchun to'lash imkonini beradi: signalni qabul qilish, uplink, TT&C yoki uskunani joylashtirish.\n\nYechim sun'iy yo'ldosh operatorlari, eshittiruvchilar va kichik apparatlar hamda kubsatlarni uchiruvchi kompaniyalarga mos keladi. Texnologik hamkorlar (Oasis Networks, LeafSpace, Emposat, Kratos) bilan birgalikda stansiya korporativ darajadagi ishonchlilik va zaxiralashni ta'minlaydi.",
			},
		],
		"obuchenie-i-konsalting": [
			{
				title: "Real ekspluatatsiyada sinovdan o'tgan bilim",
				body: "O'qitish va konsalting dasturlari nazariyaga emas, uchta apparatdan iborat guruh va sertifikatlangan teleportni boshqaradigan Ozarbayjonning birinchi va yagona sun'iy yo'ldosh operatorining tajribasiga tayanadi. Bu tinglovchilarga amaldagi infratuzilmada ishlangan amaliyotlarga kirish imkonini beradi.\n\nFormat moslashuvchan — alohida kurslardan tortib kosmik kompetensiyalarni rivojlantirish bo'yicha uzoq muddatli konsaltinggacha. Yo'nalishlar butun siklni qamrab oladi: sun'iy yo'ldoshlarni boshqarish, GIS va masofadan zondlash, sun'iy yo'ldosh aloqasi, yer tizimlari va radiochastota spektrini boshqarish.",
			},
		],
		"issledovaniya-i-razrabotki": [
			{
				title: "O'z texnologiyalarini yaratadigan R&D",
				body: "Azercosmos sun'iy yo'ldoshlarni nafaqat ekspluatatsiya qiladi, balki texnologiyalarni ishlab chiqadi: kompaniya muhandislari Ozarbayjonda birinchi marta apparatlarni sinash uchun kosmos sharoitlarini takrorlaydigan termovakuum kamerasini (TVAC) loyihalab, sinovdan o'tkazdilar. Ishlar mexanika, elektronika va dasturiy muhandislikda olib boriladi.\n\nYo'nalishning kuchi — ICESCO, Intelsat, Turksat va Measat bilan xalqaro hamkorlik hamda IAF va GSOA a'zoligida. Bokuda 74-Xalqaro astronavtika kongressi (IAC 2023) ni 132 mamlakatdan 5410 delegat ishtirokida o'tkazish agentlikni jahon kosmik sohasining ko'zga ko'ringan ishtirokchisi sifatida mustahkamladi.",
			},
		],
		"space-academy": [
			{
				title: "Kosmik soha kadrlariga investitsiya",
				body: "Texnologiyalar ularni rivojlantira oladigan mutaxassislar bo'lgandagina ishlaydi. SPACE Academy bunday kadrlarni tizimli tayyorlaydi: CanSat Azerbaijan kabi maktab olimpiadalari va tanlovlaridan tortib yozgi va qishki maktablar, stipendiyalar, amaliyotlar va kasbiy o'qitishgacha.\n\nGlobal tashabbuslarda — NASA Space Apps, ActInSpace, Jahon kosmik haftasi — ishtirok yosh mutaxassislarni xalqaro hamjamiyat bilan bog'laydi. Mintaqa uchun bu o'z kosmik ekspertizasini noldan qanday qurish mumkinligining namunasidir.",
			},
		],
	},
	en: {
		"sputnikovaya-svyaz": [
			{
				title: "Satellite connectivity where terrestrial networks end",
				body: "Azercosmos geostationary satellites deliver a stable communication and broadcasting channel regardless of fiber or cellular coverage. A single satellite beam spans thousands of kilometers, so connectivity is equally available in a city, in the mountains, in the desert or along a highway.\n\nFor companies in Uzbekistan this means a primary and backup channel for remote sites, backbone backhaul for operators, distribution of TV and media content, and connectivity for transport and IoT on routes without coverage. GPS24 acts as a single point of entry: band selection, provisioning and support.",
			},
		],
		"distancionnoe-zondirovanie": [
			{
				title: "From a satellite image to a ready decision",
				body: "The value of remote sensing lies not in the image itself but in the analytics: the Azercosmos GIS Center combines satellite data, photogrammetry and AI algorithms, turning imagery into concrete answers — where deforestation is happening, how development is changing, what the condition of crops is.\n\nIn Uzbekistan this is in demand in agriculture (field and yield monitoring via Farmer App), ecology, urban planning and water resource management. Through WebGIS the data is available in real time and updated on a single platform.",
			},
		],
		"nazemnaya-stanciya": [
			{
				title: "Ground infrastructure without capital investment",
				body: "Building your own teleport takes years of work and significant investment. The Ground Station as a Service model lets you use Azercosmos' ready, WTA-certified infrastructure in Baku and pay only for the operations you need: signal reception, uplink, TT&C or equipment hosting.\n\nThe solution suits satellite operators, broadcasters and companies launching small spacecraft and CubeSats. Together with technology partners (Oasis Networks, LeafSpace, Emposat, Kratos), the station provides enterprise-grade reliability and redundancy.",
			},
		],
		"obuchenie-i-konsalting": [
			{
				title: "Knowledge proven by real operations",
				body: "The training and consultancy programs are based not on theory but on the experience of Azerbaijan's first and only satellite operator, running a constellation of three spacecraft and a certified teleport. This gives participants access to practices refined on live infrastructure.\n\nThe format is flexible — from individual courses to long-term consulting on developing space competencies. The directions cover the whole cycle: satellite operations, GIS and remote sensing, satellite communications, ground systems and radio-frequency spectrum management.",
			},
		],
		"issledovaniya-i-razrabotki": [
			{
				title: "R&D that creates its own technologies",
				body: "Azercosmos not only operates satellites but also develops technologies: for the first time in Azerbaijan, its engineers designed and tested a thermal vacuum chamber (TVAC) reproducing space conditions to test spacecraft. Work spans mechanics, electronics and software engineering.\n\nThe direction's strength lies in international cooperation with ICESCO, Intelsat, Turksat and Measat and membership in the IAF and GSOA. Hosting the 74th International Astronautical Congress (IAC 2023) in Baku with 5,410 delegates from 132 countries cemented the agency's role as a notable player in the global space industry.",
			},
		],
		"space-academy": [
			{
				title: "An investment in space-industry talent",
				body: "Technology only works as long as there are specialists able to develop it. The SPACE Academy trains such talent systematically: from school olympiads and competitions like CanSat Azerbaijan to summer and winter schools, scholarships, internships and professional training.\n\nParticipation in global initiatives — NASA Space Apps, ActInSpace, World Space Week — connects young specialists with the international community. For the region, it is a model of how to build homegrown space expertise from the ground up.",
			},
		],
	},
};
