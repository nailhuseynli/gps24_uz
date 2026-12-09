import type { Locale, PageKey } from "../types";

export interface SitemapLink {
	label: string;
	pageKey: PageKey;
}

export interface SitemapSection {
	title: string;
	icon: string;
	links: SitemapLink[];
}

export interface SitemapContent {
	seo: {
		title: string;
		description: string;
	};
	hero: {
		title: string;
		description: string;
	};
	sections: SitemapSection[];
	cta: {
		title: string;
		description: string;
		buttonText: string;
		phoneCall: string;
	};
}

export const sitemapContent: Record<Locale, SitemapContent> = {
	ru: {
		seo: {
			title: "Карта сайта",
			description:
				"Полный список разделов и страниц сайта GPS24.UZ для быстрого поиска нужной информации.",
		},
		hero: {
			title: "Карта сайта",
			description:
				"Удобный навигатор по всем ресурсам и услугам GPS24.UZ. Найдите нужный раздел за один клик.",
		},
		sections: [
			{
				title: "Основные разделы",
				icon: "LayoutGrid",
				links: [
					{ label: "Главная страница", pageKey: "home" },
					{ label: "О компании", pageKey: "about" },
					{ label: "История компании", pageKey: "history" },
					{ label: "Программное обеспечение", pageKey: "software_hub" },
					{ label: "Услуги и сервис", pageKey: "services_hub" },
					{ label: "Демо-доступ", pageKey: "demo" },
				],
			},
			{
				title: "Решения",
				icon: "Truck",
				links: [
					{ label: "GPS мониторинг транспорта", pageKey: "gps_monitoring" },
					{ label: "Видеомониторинг транспорта", pageKey: "video_monitoring" },
					{ label: "Контроль расхода топлива", pageKey: "fuel_control" },
					{ label: "Возможности системы", pageKey: "features" },
				],
			},
			{
				title: "Спутниковые услуги",
				icon: "Satellite",
				links: [
					{
						label: "Спутниковые услуги (Azercosmos)",
						pageKey: "satellite_hub",
					},
					{
						label: "Спутниковая связь и телевещание",
						pageKey: "satellite_telecom",
					},
					{
						label: "Дистанционное зондирование Земли и ГИС",
						pageKey: "satellite_earth_observation",
					},
					{
						label: "Наземная станция как услуга",
						pageKey: "satellite_ground_station",
					},
					{
						label: "Обучение и консультирование",
						pageKey: "satellite_training",
					},
					{ label: "Исследования и разработки", pageKey: "satellite_research" },
					{
						label: "SPACE Academy и образование",
						pageKey: "satellite_academy",
					},
				],
			},
			{
				title: "Отрасли",
				icon: "Factory",
				links: [
					{ label: "Отрасли", pageKey: "industries_hub" },
					{
						label: "Гражданское строительство",
						pageKey: "industries_civil_construction",
					},
					{
						label: "Промышленное строительство",
						pageKey: "industries_industrial_construction",
					},
					{
						label: "Дорожное строительство",
						pageKey: "industries_road_construction",
					},
					{
						label: "Сервис спецтехники",
						pageKey: "industries_machinery_service",
					},
					{
						label: "Инфраструктура и ЖКХ",
						pageKey: "industries_infrastructure",
					},
					{ label: "Грузоперевозки", pageKey: "industries_trucking" },
					{
						label: "Общественный транспорт",
						pageKey: "industries_public_transport",
					},
					{ label: "Такси и аренда", pageKey: "industries_taxi_rent" },
					{
						label: "Железнодорожный транспорт",
						pageKey: "industries_railway",
					},
					{ label: "Аэропортовая техника", pageKey: "industries_airport_gse" },
					{ label: "Электротранспорт", pageKey: "industries_ev_fleet" },
					{
						label: "Логистические операторы",
						pageKey: "industries_logistics",
					},
					{ label: "Склады и Indoor", pageKey: "industries_warehouse" },
					{
						label: "Контейнерные перевозки",
						pageKey: "industries_container",
					},
					{ label: "Холодовая цепь", pageKey: "industries_cold_chain" },
					{ label: "E-commerce логистика", pageKey: "industries_ecommerce" },
					{ label: "FMCG дистрибуция", pageKey: "industries_fmcg" },
					{
						label: "Сельское хозяйство и агробизнес",
						pageKey: "industries_agriculture",
					},
					{ label: "Растениеводство", pageKey: "industries_crop_production" },
					{
						label: "Животноводство и птицеводство",
						pageKey: "industries_livestock",
					},
					{ label: "Агрохолдинги", pageKey: "industries_agro_holdings" },
					{ label: "Агро-логистика", pageKey: "industries_agro_logistics" },
					{
						label: "Переработка и хранение продукции",
						pageKey: "industries_agro_processing",
					},
				],
			},
			{
				title: "Услуги",
				icon: "Wrench",
				links: [
					{ label: "Услуги", pageKey: "services_hub" },
					{
						label: "Установка GPS-трекеров",
						pageKey: "services_gps_install",
					},
					{
						label: "Датчики уровня топлива",
						pageKey: "services_fuel_sensors",
					},
					{ label: "Датчики нагрузки на ось", pageKey: "services_axle_load" },
					{
						label: "Видеонаблюдение",
						pageKey: "services_video_monitoring",
					},
					{ label: "Датчики наклона", pageKey: "services_tilt_sensors" },
					{
						label: "Датчики открытия дверей",
						pageKey: "services_door_sensors",
					},
					{
						label: "Температурный мониторинг",
						pageKey: "services_temperature",
					},
					{ label: "Учёт моточасов", pageKey: "services_engine_hours" },
					{ label: "ERP-интеграция", pageKey: "services_erp" },
					{ label: "Выездное обслуживание", pageKey: "services_on_site" },
					{ label: "Антимошенничество", pageKey: "services_antifraud" },
					{
						label: "Международный мониторинг",
						pageKey: "services_international",
					},
					{
						label: "Подключение к CAN-шине",
						pageKey: "services_can_shina",
					},
				],
			},
			{
				title: "Программы",
				icon: "Cpu",
				links: [
					{ label: "Программное обеспечение", pageKey: "software_hub" },
					{ label: "Hecterra", pageKey: "software_hecterra" },
					{
						label: "Контроль качества вождения (Eco-Driving)",
						pageKey: "software_eco_driving",
					},
					{ label: "Nimbus", pageKey: "software_nimbus" },
					{ label: "Fleetrun", pageKey: "software_fleetrun" },
					{
						label: "Fuel & Gas Control",
						pageKey: "software_fuel_management",
					},
					{ label: "Logistics", pageKey: "software_logistics" },
					{ label: "WiaTag", pageKey: "software_wiatag" },
					{ label: "Wialon", pageKey: "wialon" },
				],
			},
			{
				title: "Оборудование",
				icon: "Package",
				links: [
					{ label: "Оборудование", pageKey: "equipment_hub" },
					{ label: "Teltonika FMC130", pageKey: "equipment_teltonika_130" },
					{ label: "Teltonika FMB140", pageKey: "equipment_teltonika_140" },
					{
						label: "Teltonika 920 Series",
						pageKey: "equipment_teltonika_920",
					},
					{ label: "Queclink GV50", pageKey: "equipment_queclink_gv50" },
				],
			},
			{
				title: "Блог",
				icon: "BookOpen",
				links: [
					{ label: "Блог", pageKey: "blog" },
					{
						label:
							"Скрытая жизнь вашего автопарка: Как «левые» рейсы и подмена запчастей убивают бизнес такси в Узбекистане",
						pageKey: "blog_taxi_fraud",
					},
					{
						label:
							"GPS, ГЛОНАСС или GNSS: в чём разница и что реально работает в Узбекистане?",
						pageKey: "blog_gnss_vs_gps",
					},
					{
						label:
							"Eco-Driving: как стиль вождения убивает — или спасает — людей, технику и деньги",
						pageKey: "blog_eco_driving",
					},
					{
						label:
							"GPS-мониторинг сельхозтехники: тракторы, комбайны и контроль полевых работ",
						pageKey: "blog_agri",
					},
					{
						label:
							"Тахограф в Узбекистане: требования, установка и контроль режима труда водителей",
						pageKey: "blog_tachograph",
					},
					{
						label:
							"Мониторинг спецтехники: экскаваторы, краны и бульдозеры под контролем",
						pageKey: "blog_special_equipment",
					},
					{
						label:
							"GPS24 и Azercosmos: спутниковые услуги космического агентства теперь доступны в Узбекистане",
						pageKey: "blog_azercosmos",
					},
				],
			},
			{
				title: "Для клиентов",
				icon: "Users",
				links: [
					{ label: "Наши клиенты", pageKey: "clients" },
					{ label: "Отзывы и рекомендации", pageKey: "reviews" },
					{ label: "Награды и сертификаты", pageKey: "awards" },
					{ label: "Техподдержка", pageKey: "support" },
				],
			},
			{
				title: "Сотрудничество",
				icon: "Briefcase",
				links: [
					{ label: "Стать партнером", pageKey: "partners" },
					{ label: "Работа в GPS24.UZ", pageKey: "careers" },
					{ label: "Контакты", pageKey: "contacts" },
					{ label: "Документация", pageKey: "documents" },
				],
			},
			{
				title: "Юридическая информация",
				icon: "ShieldCheck",
				links: [
					{ label: "Политика конфиденциальности", pageKey: "privacy" },
					{ label: "Пользовательское соглашение", pageKey: "terms" },
					{ label: "Публичная оферта", pageKey: "public_offer" },
				],
			},
		],
		cta: {
			title: "Не нашли то, что искали?",
			description:
				"Наша служба поддержки готова ответить на любые вопросы по функционалу системы и подбору оборудования.",
			buttonText: "Связаться с нами",
			phoneCall: "Позвонить",
		},
	},
	uz: {
		seo: {
			title: "Sayt xaritasi",
			description:
				"Kerakli ma'lumotlarni tezda topish uchun GPS24.UZ veb-saytining barcha bo'limlari va sahifalari ro'yxati.",
		},
		hero: {
			title: "Sayt xaritasi",
			description:
				"GPS24.UZ barcha resurslari bo'ylab qulay navigator. Kerakli bo'limni bir marta bosish orqali toping.",
		},
		sections: [
			{
				title: "Asosiy bo'limlar",
				icon: "LayoutGrid",
				links: [
					{ label: "Bosh sahifa", pageKey: "home" },
					{ label: "Kompaniya haqida", pageKey: "about" },
					{ label: "Kompaniya tarixi", pageKey: "history" },
					{ label: "Dasturiy ta'minot", pageKey: "software_hub" },
					{ label: "Xizmatlar", pageKey: "services_hub" },
					{ label: "Demo-ruxsat", pageKey: "demo" },
				],
			},
			{
				title: "Yechimlar",
				icon: "Truck",
				links: [
					{ label: "Transport GPS monitoringi", pageKey: "gps_monitoring" },
					{ label: "Transport video monitoringi", pageKey: "video_monitoring" },
					{ label: "Yoqilg'i sarfini nazorat qilish", pageKey: "fuel_control" },
					{ label: "Tizim imkoniyatlari", pageKey: "features" },
				],
			},
			{
				title: "Sun'iy yo'ldosh xizmatlari",
				icon: "Satellite",
				links: [
					{
						label: "Sun'iy yo'ldosh xizmatlari (Azercosmos)",
						pageKey: "satellite_hub",
					},
					{
						label: "Sun'iy yo'ldosh aloqasi va teleeshittirish",
						pageKey: "satellite_telecom",
					},
					{
						label: "Masofadan zondlash va GIS",
						pageKey: "satellite_earth_observation",
					},
					{
						label: "Yer stansiyasi xizmati",
						pageKey: "satellite_ground_station",
					},
					{ label: "O'qitish va konsalting", pageKey: "satellite_training" },
					{ label: "Tadqiqot va ishlanmalar", pageKey: "satellite_research" },
					{ label: "SPACE Academy va ta'lim", pageKey: "satellite_academy" },
				],
			},
			{
				title: "Sohalar",
				icon: "Factory",
				links: [
					{ label: "Sohalar", pageKey: "industries_hub" },
					{
						label: "Fuqarolik qurilish",
						pageKey: "industries_civil_construction",
					},
					{
						label: "Sanoat qurilish",
						pageKey: "industries_industrial_construction",
					},
					{ label: "Yo'l qurilish", pageKey: "industries_road_construction" },
					{
						label: "Texnika xizmati",
						pageKey: "industries_machinery_service",
					},
					{ label: "Infratuzilma", pageKey: "industries_infrastructure" },
					{ label: "Yuk tashish", pageKey: "industries_trucking" },
					{
						label: "Jamoat transporti",
						pageKey: "industries_public_transport",
					},
					{ label: "Taksi va ijara", pageKey: "industries_taxi_rent" },
					{ label: "Temir yo'l", pageKey: "industries_railway" },
					{ label: "Aeroport texnikasi", pageKey: "industries_airport_gse" },
					{ label: "Elektr transport", pageKey: "industries_ev_fleet" },
					{
						label: "Logistika operatorlari",
						pageKey: "industries_logistics",
					},
					{ label: "Omborxona", pageKey: "industries_warehouse" },
					{ label: "Konteyner tashish", pageKey: "industries_container" },
					{ label: "Sovuq zanjir", pageKey: "industries_cold_chain" },
					{ label: "E-commerce logistika", pageKey: "industries_ecommerce" },
					{ label: "FMCG tarqatish", pageKey: "industries_fmcg" },
					{
						label: "Qishloq xoʻjaligi va agrobiznes",
						pageKey: "industries_agriculture",
					},
					{ label: "Dehqonchilik", pageKey: "industries_crop_production" },
					{
						label: "Chorvachilik va parrandachilik",
						pageKey: "industries_livestock",
					},
					{ label: "Agroxoldinglar", pageKey: "industries_agro_holdings" },
					{ label: "Agro-logistika", pageKey: "industries_agro_logistics" },
					{
						label: "Mahsulotlarni qayta ishlash va saqlash",
						pageKey: "industries_agro_processing",
					},
				],
			},
			{
				title: "Xizmatlar",
				icon: "Wrench",
				links: [
					{ label: "Xizmatlar", pageKey: "services_hub" },
					{ label: "GPS-treker o'rnatish", pageKey: "services_gps_install" },
					{ label: "Yoqilg'i datchiklari", pageKey: "services_fuel_sensors" },
					{
						label: "O'q yuklamasi datchiklari",
						pageKey: "services_axle_load",
					},
					{ label: "Videokuzatuv", pageKey: "services_video_monitoring" },
					{ label: "Qiyalik datchiklari", pageKey: "services_tilt_sensors" },
					{ label: "Eshik datchiklari", pageKey: "services_door_sensors" },
					{ label: "Harorat monitoringi", pageKey: "services_temperature" },
					{ label: "Motor soatlari", pageKey: "services_engine_hours" },
					{ label: "ERP-integratsiya", pageKey: "services_erp" },
					{
						label: "Chiqib xizmat ko'rsatish",
						pageKey: "services_on_site",
					},
					{ label: "Firibgarlikka qarshi", pageKey: "services_antifraud" },
					{
						label: "Xalqaro monitoring",
						pageKey: "services_international",
					},
					{
						label: "CAN-shinaga ulanish",
						pageKey: "services_can_shina",
					},
				],
			},
			{
				title: "Dasturlar",
				icon: "Cpu",
				links: [
					{ label: "Dasturiy ta'minot", pageKey: "software_hub" },
					{ label: "Hecterra", pageKey: "software_hecterra" },
					{
						label: "Haydash uslubini nazorat qilish (Eco-Driving)",
						pageKey: "software_eco_driving",
					},
					{ label: "Nimbus", pageKey: "software_nimbus" },
					{ label: "Fleetrun", pageKey: "software_fleetrun" },
					{
						label: "Fuel & Gas Control",
						pageKey: "software_fuel_management",
					},
					{ label: "Logistics", pageKey: "software_logistics" },
					{ label: "WiaTag", pageKey: "software_wiatag" },
					{ label: "Wialon", pageKey: "wialon" },
				],
			},
			{
				title: "Uskunalar",
				icon: "Package",
				links: [
					{ label: "Uskunalar", pageKey: "equipment_hub" },
					{ label: "Teltonika FMC130", pageKey: "equipment_teltonika_130" },
					{ label: "Teltonika FMB140", pageKey: "equipment_teltonika_140" },
					{
						label: "Teltonika 920 Series",
						pageKey: "equipment_teltonika_920",
					},
					{ label: "Queclink GV50", pageKey: "equipment_queclink_gv50" },
				],
			},
			{
				title: "Blog",
				icon: "BookOpen",
				links: [
					{ label: "Blog", pageKey: "blog" },
					{
						label:
							'Avtoparkingizning yashirin hayoti: "Chap" reyslar va ehtiyot qismlarni almashtirish O‘zbekistondagi taksi biznesini qanday o‘ldirmoqda?',
						pageKey: "blog_taxi_fraud",
					},
					{
						label:
							"GPS, GLONASS yoki GNSS: farqi nimada va O'zbekistonda nima real ishlaydi?",
						pageKey: "blog_gnss_vs_gps",
					},
					{
						label:
							"Eco-Driving: haydash uslubi odamlarni, texnikani va pullarni qanday o'ldiradi — yoki qutqaradi?",
						pageKey: "blog_eco_driving",
					},
					{
						label:
							"Qishloq xo‘jaligi texnikasining GPS-monitoringi: traktorlar, kombaynlar va dala ishlari nazorati",
						pageKey: "blog_agri",
					},
					{
						label:
							"O‘zbekistonda taxograf: talablar, o‘rnatish va haydovchi mehnat rejimi nazorati",
						pageKey: "blog_tachograph",
					},
					{
						label:
							"Maxsus texnika monitoringi: ekskavatorlar, kranlar va buldozerlar nazorat ostida",
						pageKey: "blog_special_equipment",
					},
					{
						label:
							"GPS24 va Azercosmos: kosmik agentlik sun'iy yo'ldosh xizmatlari endi O'zbekistonda",
						pageKey: "blog_azercosmos",
					},
				],
			},
			{
				title: "Mijozlar uchun",
				icon: "Users",
				links: [
					{ label: "Mijozlarimiz", pageKey: "clients" },
					{ label: "Sharhlar va tavsiyalar", pageKey: "reviews" },
					{ label: "Mukofotlar va sertifikatlar", pageKey: "awards" },
					{ label: "Texnik yordam", pageKey: "support" },
				],
			},
			{
				title: "Hamkorlik",
				icon: "Briefcase",
				links: [
					{ label: "Hamkor bo'lish", pageKey: "partners" },
					{ label: "GPS24.UZ da ishlash", pageKey: "careers" },
					{ label: "Aloqa", pageKey: "contacts" },
					{ label: "Hujjatlar", pageKey: "documents" },
				],
			},
			{
				title: "Yuridik ma'lumotlar",
				icon: "ShieldCheck",
				links: [
					{ label: "Maxfiylik siyosati", pageKey: "privacy" },
					{ label: "Foydalanuvchi shartnomasi", pageKey: "terms" },
					{ label: "Ommaviy oferta", pageKey: "public_offer" },
				],
			},
		],
		cta: {
			title: "Qidirayotganingizni topmadingizmi?",
			description:
				"Bizning qo'llab-quvvatlash jamoamiz tizimi va uskunalarni tanlash bo'yicha har qanday savollarga javob berishga tayyor.",
			buttonText: "Biz bilan bog'lanish",
			phoneCall: "Qo'ng'iroq qilish",
		},
	},
	en: {
		seo: {
			title: "Sitemap",
			description:
				"A complete list of sections and pages of the GPS24.UZ website for quickly finding the necessary information.",
		},
		hero: {
			title: "Sitemap",
			description:
				"A convenient navigator through all resources and services of GPS24.UZ. Find the desired section in one click.",
		},
		sections: [
			{
				title: "Main Sections",
				icon: "LayoutGrid",
				links: [
					{ label: "Home Page", pageKey: "home" },
					{ label: "About Us", pageKey: "about" },
					{ label: "Company History", pageKey: "history" },
					{ label: "Software", pageKey: "software_hub" },
					{ label: "Services", pageKey: "services_hub" },
					{ label: "Demo Access", pageKey: "demo" },
				],
			},
			{
				title: "Solutions",
				icon: "Truck",
				links: [
					{ label: "GPS Vehicle Monitoring", pageKey: "gps_monitoring" },
					{ label: "Vehicle Video Monitoring", pageKey: "video_monitoring" },
					{ label: "Fuel Control", pageKey: "fuel_control" },
					{ label: "System Features", pageKey: "features" },
				],
			},
			{
				title: "Satellite Services",
				icon: "Satellite",
				links: [
					{
						label: "Satellite Services (Azercosmos)",
						pageKey: "satellite_hub",
					},
					{
						label: "Satellite Communications & Broadcasting",
						pageKey: "satellite_telecom",
					},
					{
						label: "Earth Observation & GIS",
						pageKey: "satellite_earth_observation",
					},
					{
						label: "Ground Station as a Service",
						pageKey: "satellite_ground_station",
					},
					{ label: "Training & Consultancy", pageKey: "satellite_training" },
					{ label: "Research & Development", pageKey: "satellite_research" },
					{ label: "SPACE Academy & Education", pageKey: "satellite_academy" },
				],
			},
			{
				title: "Industries",
				icon: "Factory",
				links: [
					{ label: "Industries", pageKey: "industries_hub" },
					{
						label: "Civil Construction",
						pageKey: "industries_civil_construction",
					},
					{
						label: "Industrial Construction",
						pageKey: "industries_industrial_construction",
					},
					{
						label: "Road Construction",
						pageKey: "industries_road_construction",
					},
					{
						label: "Machinery Service",
						pageKey: "industries_machinery_service",
					},
					{
						label: "Infrastructure & Utilities",
						pageKey: "industries_infrastructure",
					},
					{ label: "Trucking", pageKey: "industries_trucking" },
					{
						label: "Public Transport",
						pageKey: "industries_public_transport",
					},
					{ label: "Taxi & Rental", pageKey: "industries_taxi_rent" },
					{ label: "Railway", pageKey: "industries_railway" },
					{ label: "Airport GSE", pageKey: "industries_airport_gse" },
					{ label: "EV Fleet", pageKey: "industries_ev_fleet" },
					{ label: "Logistics Providers", pageKey: "industries_logistics" },
					{ label: "Warehouse & Indoor", pageKey: "industries_warehouse" },
					{ label: "Container Transport", pageKey: "industries_container" },
					{ label: "Cold Chain", pageKey: "industries_cold_chain" },
					{
						label: "E-commerce Logistics",
						pageKey: "industries_ecommerce",
					},
					{ label: "FMCG Distribution", pageKey: "industries_fmcg" },
					{
						label: "Agriculture & Agribusiness",
						pageKey: "industries_agriculture",
					},
					{ label: "Crop Production", pageKey: "industries_crop_production" },
					{ label: "Livestock & Poultry", pageKey: "industries_livestock" },
					{ label: "Agro-Holdings", pageKey: "industries_agro_holdings" },
					{ label: "Agro-Logistics", pageKey: "industries_agro_logistics" },
					{
						label: "Processing & Storage",
						pageKey: "industries_agro_processing",
					},
				],
			},
			{
				title: "Services",
				icon: "Wrench",
				links: [
					{ label: "Services", pageKey: "services_hub" },
					{
						label: "GPS Tracker Installation",
						pageKey: "services_gps_install",
					},
					{ label: "Fuel Level Sensors", pageKey: "services_fuel_sensors" },
					{ label: "Axle Load Sensors", pageKey: "services_axle_load" },
					{
						label: "Video Surveillance",
						pageKey: "services_video_monitoring",
					},
					{ label: "Tilt Sensors", pageKey: "services_tilt_sensors" },
					{ label: "Door Sensors", pageKey: "services_door_sensors" },
					{
						label: "Temperature Monitoring",
						pageKey: "services_temperature",
					},
					{ label: "Engine Hours", pageKey: "services_engine_hours" },
					{ label: "ERP Integration", pageKey: "services_erp" },
					{ label: "On-Site Service", pageKey: "services_on_site" },
					{ label: "Antifraud", pageKey: "services_antifraud" },
					{
						label: "International Monitoring",
						pageKey: "services_international",
					},
					{
						label: "CAN Bus & Telemetry",
						pageKey: "services_can_shina",
					},
				],
			},
			{
				title: "Programs",
				icon: "Cpu",
				links: [
					{ label: "Software", pageKey: "software_hub" },
					{ label: "Hecterra", pageKey: "software_hecterra" },
					{
						label: "Driver Behaviour Monitoring (Eco-Driving)",
						pageKey: "software_eco_driving",
					},
					{ label: "Nimbus", pageKey: "software_nimbus" },
					{ label: "Fleetrun", pageKey: "software_fleetrun" },
					{
						label: "Fuel & Gas Control",
						pageKey: "software_fuel_management",
					},
					{ label: "Logistics", pageKey: "software_logistics" },
					{ label: "WiaTag", pageKey: "software_wiatag" },
					{ label: "Wialon", pageKey: "wialon" },
				],
			},
			{
				title: "Equipment",
				icon: "Package",
				links: [
					{ label: "Equipment", pageKey: "equipment_hub" },
					{ label: "Teltonika FMC130", pageKey: "equipment_teltonika_130" },
					{ label: "Teltonika FMB140", pageKey: "equipment_teltonika_140" },
					{
						label: "Teltonika 920 Series",
						pageKey: "equipment_teltonika_920",
					},
					{ label: "Queclink GV50", pageKey: "equipment_queclink_gv50" },
				],
			},
			{
				title: "Blog",
				icon: "BookOpen",
				links: [
					{ label: "Blog", pageKey: "blog" },
					{
						label:
							'The Hidden Life of Your Fleet: How "Side Jobs" and Parts Swapping Are Killing the Taxi Business in Uzbekistan',
						pageKey: "blog_taxi_fraud",
					},
					{
						label:
							"GPS, GLONASS, or GNSS: What's the Difference and What Actually Works in Uzbekistan?",
						pageKey: "blog_gnss_vs_gps",
					},
					{
						label:
							"Eco-Driving: How Driving Style Kills — or Saves — People, Equipment, and Money",
						pageKey: "blog_eco_driving",
					},
					{
						label:
							"GPS Monitoring of Agricultural Machinery: Tractors, Combines and Field Work Control",
						pageKey: "blog_agri",
					},
					{
						label:
							"Tachograph in Uzbekistan: Requirements, Installation and Driver Hours Control",
						pageKey: "blog_tachograph",
					},
					{
						label:
							"Heavy Equipment Monitoring: Excavators, Cranes and Bulldozers Under Control",
						pageKey: "blog_special_equipment",
					},
					{
						label:
							"GPS24 and Azercosmos: Space Agency Satellite Services Now Available in Uzbekistan",
						pageKey: "blog_azercosmos",
					},
				],
			},
			{
				title: "For Clients",
				icon: "Users",
				links: [
					{ label: "Our Clients", pageKey: "clients" },
					{ label: "Reviews", pageKey: "reviews" },
					{ label: "Awards & Certificates", pageKey: "awards" },
					{ label: "Technical Support", pageKey: "support" },
				],
			},
			{
				title: "Cooperation",
				icon: "Briefcase",
				links: [
					{ label: "Become a Partner", pageKey: "partners" },
					{ label: "Careers", pageKey: "careers" },
					{ label: "Contacts", pageKey: "contacts" },
					{ label: "Documentation", pageKey: "documents" },
				],
			},
			{
				title: "Legal Information",
				icon: "ShieldCheck",
				links: [
					{ label: "Privacy Policy", pageKey: "privacy" },
					{ label: "Terms of Use", pageKey: "terms" },
					{ label: "Public Offer", pageKey: "public_offer" },
				],
			},
		],
		cta: {
			title: "Didn't find what you were looking for?",
			description:
				"Our support team is ready to answer any questions regarding system functionality and equipment selection.",
			buttonText: "Contact Us",
			phoneCall: "Call Us",
		},
	},
};
