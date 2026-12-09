import type { Locale } from "../types";

export const homeContent = {
	ru: {
		hero: {
			tag: "Онлайн-мониторинг 24/7 по всему Узбекистану",
			title: "Автопарк под контролем. Круглые сутки.",
			subtitle:
				"GPS-мониторинг, контроль топлива и видеонаблюдение в одной платформе. Экономия до 30% на топливе уже в первый месяц.",
			cta: "Рассчитать стоимость",
			features: "Возможности",
		},
		benefits: [
			{ value: 30, label: "Экономия расхода", sublabel: "на топливо" },
			{
				value: 60,
				label: "Сокращения времени",
				sublabel: "простоя транспорта",
			},
			{ value: 20, label: "Уменьшения", sublabel: "пробега" },
		],
		stats: [
			{ value: "35 000+", label: "Подключенных объектов" },
			{ value: "10 000+", label: "Довольных клиентов" },
			{ value: "7+", label: "Лет на рынке" },
			{ value: "45", label: "Сотрудников в штате" },
		],
		faq: [
			{
				question: "Сколько стоит установка GPS трекера?",
				answer:
					"Стоимость установки зависит от типа транспортного средства и выбранного оборудования. Базовый комплект с установкой начинается от 600,000 сум. Для точного расчета свяжитесь с нами.",
			},
			{
				question: "Есть ли абонентская плата?",
				answer:
					"Да, абонентская плата включает в себя доступ к программному обеспечению, хранение данных на сервере и оплату сим-карты. Тарифы начинаются от 60,000 сум в месяц.",
			},
			{
				question: "Как быстро окупается система мониторинга?",
				answer:
					"В среднем система окупается за 1-3 месяца за счет экономии топлива (до 30%) и исключения нецелевого использования транспорта.",
			},
			{
				question: "Работает ли система за пределами Узбекистана?",
				answer:
					"Да, наши трекеры поддерживают роуминг. Мы можем настроить специальные тарифы для международных перевозок. Ознакомьтесь с <a href='/gps-monitoring/#equipment' class='text-brand-primary hover:underline'>каталогом GPS-оборудования</a>.",
			},
			{
				question: "Какая гарантия на оборудование?",
				answer:
					"Мы предоставляем гарантию 12 месяцев на все оборудование и монтажные работы. В случае неисправности мы оперативно заменим устройство.",
			},
		],
		meta: {
			title: "GPS24.UZ - Мониторинг транспорта в Узбекистане",
			description:
				"GPS24.UZ - Профессиональные системы GPS-мониторинга транспорта и контроля топлива в Узбекистане. Снижение расходов на ГСМ до 30%, онлайн-контроль 24/7.",
		},
		directions: {
			title: "Наши направления",
			subtitle:
				"Комплексные решения для автоматизации и контроля вашего бизнеса",
			items: {
				gps: { title: "GPS Мониторинг", desc: "ПОДРОБНЕЕ" },
				video: { title: "Видеомониторинг", desc: "ПОДРОБНЕЕ" },
				fuel: { title: "Контроль топлива", desc: "ПОДРОБНЕЕ" },
				solutions: {
					title: "Отраслевые решения",
					desc: "Готовые наборы оборудования и ПО для логистики, строительства, агросектора и других сфер.",
					cta: "ВСЕ РЕШЕНИЯ",
				},
				software: {
					title: "Программное обеспечение",
					desc: "Мощные платформы для мониторинга, аналитики и управления автопарком любой сложности.",
					cta: "ВСЕ ПРОГРАММЫ",
				},
				services: {
					title: "Услуги и сервис",
					desc: "Профессиональный монтаж, техническая поддержка, обучение персонала и консалтинг.",
					cta: "ВСЕ УСЛУГИ",
				},
			},
		},
		systemInfo: {
			title: "Принцип работы системы",
			p1: "Принцип работы системы мониторинга транспорта заключается в наблюдении за подвижными объектами при помощи спутников **GPS/GLONASS** и обработке информации на собственных серверах нашей компании.",
			p2: "Данные доступны в режиме **on-line**, что позволяет всегда быть в курсе местонахождения транспорта. В разделе «История поездок» можно просмотреть детальные отчеты за любой период.",
			p3: "Контролируйте пробег, моточасы, стоянки, расход топлива и более 30 других параметров. Настраивайте геозоны и получайте уведомления о нарушениях.",
			cta: "Попробовать демо-версию",
		},
		partners: {
			title: "Наши партнеры",
		},
		contactSection: {
			tag: "Готовы обсудить проект?",
			title: "Получите персональное предложение сегодня",
			desc: "Оставьте заявку, и мы подготовим коммерческое предложение с учетом масштаба вашего парка и особенностей эксплуатации транспорта и техники.",
		},
		faqTitle: "Популярные вопросы",
	},
	uz: {
		hero: {
			tag: "Oʻzbekiston boʻylab 24/7 onlayn-monitoring",
			title: "Avtopark nazorat ostida. Kecha-yu kunduz.",
			subtitle:
				"GPS-monitoring, yoqilg'i nazorati va videokuzatuv bitta platformada. Birinchi oydayoq yoqilg'ida 30% gacha tejang.",
			cta: "Narxni hisoblash",
			features: "Imkoniyatlar",
		},
		benefits: [
			{ value: 30, label: "Sarf tejash", sublabel: "yonilg'i uchun" },
			{
				value: 60,
				label: "Vaqtni qisqartirish",
				sublabel: "transport to'xtab turishi",
			},
			{ value: 20, label: "Kamaytirish", sublabel: "bosib o'tilgan yo'l" },
		],
		stats: [
			{ value: "35 000+", label: "Ulangan obyektlar" },
			{ value: "10 000+", label: "Mamnun mijozlar" },
			{ value: "7+", label: "Bozorda yillar" },
			{ value: "45", label: "Shtatdagi xodimlar" },
		],
		faq: [
			{
				question: "GPS treker o'rnatish qancha turadi?",
				answer:
					"O'rnatish narxi transport vositasi turi va tanlangan uskunaga bog'liq. Asosiy to'plam o'rnatish bilan birga 600 000 so'mdan boshlanadi. Aniq hisoblash uchun biz bilan bog'laning.",
			},
			{
				question: "Abonent to'lovi bormi?",
				answer:
					"Ha, abonent to'lovi dasturiy ta'minotdan foydalanish, ma'lumotlarni serverda saqlash va sim-karta to'lovini o'z ichiga oladi. Tariflar oyiga 60 000 so'mdan boshlanadi.",
			},
			{
				question: "Monitoring tizimi qancha vaqtda o'zini oqlaydi?",
				answer:
					"O'rtacha tizim 1-3 oy ichida yonilg'i tejash (30% gacha) va transportdan maqsadsiz foydalanishni istisno qilish hisobiga o'zini oqlaydi.",
			},
			{
				question: "Tizim O'zbekistondan tashqarida ishlaydimi?",
				answer:
					"Ha, bizning trekerlarimiz roumingni qo'llab-quvvatlaydi. Xalqaro tashishlar uchun maxsus tariflarni sozlashimiz mumkin. <a href='/uz/gps-monitoring/#equipment' class='text-brand-primary hover:underline'>GPS-uskunalar katalogi bilan tanishing.</a>",
			},
			{
				question: "Uskunaga qanday kafolat beriladi?",
				answer:
					"Biz barcha uskunalar va montaj ishlari uchun 12 oylik kafolat beramiz. Nosozlik yuzaga kelganda, biz qurilmani tezda almashtiramiz.",
			},
		],
		meta: {
			title: "GPS24.UZ - O'zbekistonda transport monitoringi",
			description:
				"GPS24.UZ - O'zbekistonda transport monitoringi va yonilg'i nazorati tizimlari. Yo'nalishlarni nazorat qilish va xarajatlarni 30% gacha kamaytirish.",
		},
		directions: {
			title: "Bizning yo'nalishlar",
			subtitle:
				"Biznesingizni avtomatlashtirish va nazorat qilish uchun kompleks yechimlar",
			items: {
				gps: { title: "GPS Monitoring", desc: "BATAFSIL" },
				video: { title: "Videomonitoring", desc: "BATAFSIL" },
				fuel: { title: "Yoqilg'i nazorati", desc: "BATAFSIL" },
				solutions: {
					title: "Sohaviy yechimlar",
					desc: "Logistika, qurilish, agrosektor va boshqa sohalar uchun tayyor uskunalar va dasturlar to'plami.",
					cta: "BARCHA YECHIMLAR",
				},
				software: {
					title: "Dasturiy ta'minot",
					desc: "Har qanday murakkablikdagi avtoparkni monitoring qilish, tahlil qilish va boshqarish uchun kuchli platformalar.",
					cta: "BARCHA DASTURLAR",
				},
				services: {
					title: "Xizmatlar va servis",
					desc: "Professional montaj, texnik yordam, xodimlarni o'qitish va konsalting.",
					cta: "BARCHA XIZMATLAR",
				},
			},
		},
		systemInfo: {
			title: "Tizim ishlash prinsipi",
			p1: "Transport monitoringi tizimining ishlash prinsipi harakatlanuvchi obyektlarni **GPS/GLONASS** yo'ldoshlari yordamida kuzatish va ma'lumotlarni kompaniyamizning shaxsiy serverlarida qayta ishlashdan iborat.",
			p2: "Ma'lumotlar **on-line** rejimida mavjud bo'lib, bu har doim transportning joylashuvidan xabardor bo'lish imkonini beradi. «Sayohatlar tarixi» bo'limida istalgan davr uchun batafsil hisobotlarni ko'rish mumkin.",
			p3: "Bosib o'tilgan yo'l, motor soatlari, to'xtashlar, yonilg'i sarfi va 30 dan ortiq boshqa parametrlarni nazorat qiling. Geozonalarni sozlang va qoidabuzarliklar haqida xabarnomalar oling.",
			cta: "Demo versiyani sinab ko'rish",
		},
		partners: {
			title: "Bizning hamkorlar",
		},
		contactSection: {
			tag: "Loyihani muhokama qilishga tayyormisiz?",
			title: "Bugun shaxsiy taklifni oling",
			desc: "So'rov qoldiring va biz sizning parkingiz ko'lami va transport hamda texnikadan foydalanish xususiyatlarini hisobga olgan holda tijorat taklifini tayyorlaymiz.",
		},
		faqTitle: "Ko'p so'raladigan savollar",
	},
	en: {
		hero: {
			tag: "Effective fleet control",
			title: "Effective fleet control",
			subtitle:
				"Reduce fuel costs by up to 30%, control routes and cargo safety with the GPS24.uz system",
			cta: "Free consultation",
			features: "Features",
		},
		benefits: [
			{ value: 40, label: "Cost savings", sublabel: "on fuel" },
			{ value: 60, label: "Time reduction", sublabel: "vehicle downtime" },
			{ value: 20, label: "Mileage", sublabel: "reduction" },
		],
		stats: [
			{ value: "35 000+", label: "Connected objects" },
			{ value: "10 000+", label: "Happy clients" },
			{ value: "7+", label: "Years on the market" },
			{ value: "45", label: "Staff members" },
		],
		faq: [
			{
				question: "How much does GPS tracker installation cost?",
				answer:
					"The installation cost depends on the vehicle type and selected equipment. The basic kit with installation starts from 600,000 UZS. Contact us for an accurate calculation.",
			},
			{
				question: "Is there a subscription fee?",
				answer:
					"Yes, the subscription fee includes access to software, data storage on the server, and SIM card payment. Tariffs start from 60,000 UZS per month.",
			},
			{
				question: "How quickly does the monitoring system pay off?",
				answer:
					"On average, the system pays off in 1-3 months due to fuel savings (up to 30%) and exclusion of misuse of transport.",
			},
			{
				question: "Does the system work outside Uzbekistan?",
				answer:
					"Yes, our trackers support roaming. We can set up special tariffs for international transportation. Check out our <a href='/en/gps-monitoring/#equipment' class='text-brand-primary hover:underline'>GPS equipment catalog</a>.",
			},
			{
				question: "What is the warranty on the equipment?",
				answer:
					"We provide a 12-month warranty on all equipment and installation work. In case of malfunction, we will promptly replace the device.",
			},
		],
		meta: {
			title: "GPS24.UZ - Transport Monitoring in Uzbekistan",
			description:
				"GPS24.UZ - Professional GPS fleet tracking and fuel monitoring systems in Uzbekistan. Reduce fuel costs by 30% and monitor your vehicles 24/7 online.",
		},
		directions: {
			title: "Our Directions",
			subtitle:
				"Comprehensive solutions for automation and control of your business",
			items: {
				gps: { title: "GPS Monitoring", desc: "LEARN MORE" },
				video: { title: "Video Monitoring", desc: "LEARN MORE" },
				fuel: { title: "Fuel Control", desc: "LEARN MORE" },
				solutions: {
					title: "Industry Solutions",
					desc: "Ready-made sets of equipment and software for logistics, construction, agricultural sector and other areas.",
					cta: "ALL SOLUTIONS",
				},
				software: {
					title: "Software",
					desc: "Powerful platforms for monitoring, analytics and fleet management of any complexity.",
					cta: "ALL SOFTWARE",
				},
				services: {
					title: "Services & Support",
					desc: "Professional installation, technical support, staff training and consulting.",
					cta: "ALL SERVICES",
				},
			},
		},
		systemInfo: {
			title: "How the System Works",
			p1: "The principle of operation of the transport monitoring system is to observe moving objects using **GPS/GLONASS** satellites and process information on our company's own servers.",
			p2: "Data is available **on-line**, which allows you to always be aware of the location of transport. In the «Trip History» section, you can view detailed reports for any period.",
			p3: "Control mileage, engine hours, parking, fuel consumption and more than 30 other parameters. Set up geozones and receive notifications of violations.",
			cta: "Try Demo Version",
		},
		partners: {
			title: "Our Partners",
		},
		contactSection: {
			tag: "Ready to discuss the project?",
			title: "Get a personal offer today",
			desc: "Leave a request, and we will prepare a commercial proposal taking into account the scale of your fleet and the features of transport and equipment operation.",
		},
		faqTitle: "Frequently Asked Questions",
	},
} as Record<Locale, any>;
