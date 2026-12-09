// Тексты разделов: услуги, отрасли, оборудование, «О компании».
// Написаны для GPS24 заново, без цифр о компании.
import type { LandingContent, Localized } from "./landing-types";

const ctaRu = {
	tag: "Заявка",
	title: "Расскажите о своей технике — подберём решение",
	desc: "Оставьте контакты и коротко опишите задачу. Перезвоним, уточним детали и подготовим предложение.",
};
const ctaUz = {
	tag: "Ariza",
	title: "Texnikangiz haqida aytib bering — yechim tanlab beramiz",
	desc: "Kontaktlaringizni qoldiring va vazifani qisqacha yozing. Qo'ng'iroq qilamiz, tafsilotlarni aniqlaymiz va taklif tayyorlaymiz.",
};

export const servicesContent: Localized<LandingContent> = {
	ru: {
		meta: {
			title: "Услуги: установка GPS-трекеров, датчиков и камер | GPS24.UZ",
			description:
				"Подбор и установка GPS-трекеров, датчиков уровня топлива, камер и дополнительных датчиков. Настройка системы, отчётов и поддержка после запуска.",
		},
		hero: {
			eyebrow: "Услуги",
			title: "От подбора оборудования до поддержки после запуска",
			lead: "Берём на себя всё, что нужно для работы системы: подбираем и устанавливаем оборудование, настраиваем отчёты и помогаем, когда возникают вопросы.",
			points: ["Монтаж трекеров и датчиков", "Настройка под ваши задачи", "Поддержка после запуска"],
			cta: "Оставить заявку",
			secondary: { label: "Оборудование", page: "equipment_hub" },
		},
		blocks: [
			{
				type: "catalog",
				eyebrow: "Что мы делаем",
				title: "Основные услуги",
				items: [
					{
						id: "ustanovka",
						icon: "wrench",
						title: "Установка GPS-трекеров",
						text: "Монтаж трекеров на легковые и грузовые машины, автобусы и спецтехнику. Подключаем к питанию, зажиганию и при необходимости к CAN-шине.",
						bullets: ["Скрытая установка", "Реле блокировки двигателя", "Проверка работы на месте"],
						link: { label: "GPS-мониторинг", page: "gps_monitoring" },
					},
					{
						id: "toplivo",
						icon: "fuel",
						title: "Датчики уровня топлива",
						text: "Установка погружных датчиков в баки и ёмкости, тарировка и пломбировка. Для машин с CAN — подключение к бортовому компьютеру.",
						bullets: ["Тарировка бака", "Пломбы на датчике", "Генераторы и ёмкости"],
						link: { label: "Контроль топлива", page: "fuel_control" },
					},
					{
						id: "video",
						icon: "video",
						title: "Видеонаблюдение",
						text: "Камеры и видеорегистраторы для кабины, дороги, салона и кузова. Онлайн-просмотр и архив вместе с GPS-треком.",
						bullets: ["Камеры на дорогу и в кабину", "Камеры в салон и кузов", "Онлайн-просмотр"],
						link: { label: "Видеонаблюдение", page: "video_monitoring" },
					},
					{
						id: "datchiki",
						icon: "thermometer",
						title: "Дополнительные датчики",
						text: "Температура в рефрижераторе, открытие дверей, работа навесного оборудования, идентификация водителя.",
						bullets: ["Датчики температуры", "Датчики дверей", "Карточки водителей"],
					},
					{
						id: "nastroyka",
						icon: "settings",
						title: "Настройка системы",
						text: "Заводим машины, водителей, геозоны, нормы расхода и уведомления. Собираем отчёты под вашу структуру и рассылку по расписанию.",
						bullets: ["Геозоны и маршруты", "Уведомления", "Отчёты по расписанию"],
					},
					{
						id: "podderzhka",
						icon: "headset",
						title: "Обслуживание и поддержка",
						text: "Диагностика оборудования, перенос трекера на другую машину, консультации по работе с системой.",
						bullets: ["Диагностика", "Перенос и демонтаж", "Консультации"],
					},
				],
			},
			{
				type: "steps",
				tone: "gray",
				eyebrow: "Порядок работы",
				title: "Как проходит подключение",
				items: [
					{ title: "Заявка", text: "Вы рассказываете о технике и задачах, мы задаём уточняющие вопросы." },
					{ title: "Предложение", text: "Подбираем оборудование и присылаем расчёт стоимости." },
					{ title: "Монтаж", text: "Устанавливаем оборудование и проверяем передачу данных." },
					{ title: "Запуск", text: "Настраиваем систему, обучаем сотрудников и остаёмся на связи." },
				],
			},
		],
		faq: {
			items: [
				{
					question: "Можно ли подключить машины, на которых уже стоят трекеры?",
					answer: "Часто да: многие трекеры можно перенастроить без замены. Сообщите модель, и мы проверим.",
				},
				{
					question: "Что нужно от нас для начала работ?",
					answer: "Список техники с марками и годом выпуска и задачи, которые вы хотите решить. Остальное уточним в разговоре.",
				},
			],
		},
		cta: ctaRu,
	},
	uz: {
		meta: {
			title: "Xizmatlar: GPS-treker, datchik va kameralarni o'rnatish | GPS24.UZ",
			description:
				"GPS-trekerlar, yoqilg'i darajasi datchiklari, kameralar va qo'shimcha datchiklarni tanlash va o'rnatish. Tizim va hisobotlarni sozlash, ishga tushirilgandan keyin qo'llab-quvvatlash.",
		},
		hero: {
			eyebrow: "Xizmatlar",
			title: "Uskuna tanlashdan ishga tushirilgandan keyingi yordamgacha",
			lead: "Tizim ishlashi uchun kerakli hamma narsani o'z zimmamizga olamiz: uskunani tanlaymiz va o'rnatamiz, hisobotlarni sozlaymiz va savollar tug'ilganda yordam beramiz.",
			points: ["Treker va datchiklar montaji", "Vazifalaringizga moslab sozlash", "Ishga tushirilgandan keyin yordam"],
			cta: "Ariza qoldirish",
			secondary: { label: "Uskunalar", page: "equipment_hub" },
		},
		blocks: [
			{
				type: "catalog",
				eyebrow: "Nima qilamiz",
				title: "Asosiy xizmatlar",
				items: [
					{
						id: "ustanovka",
						icon: "wrench",
						title: "GPS-treker o'rnatish",
						text: "Yengil va yuk mashinalari, avtobuslar va maxsus texnikaga treker montaji. Quvvatga, o't oldirishga va kerak bo'lsa CAN-shinaga ulaymiz.",
						bullets: ["Yashirin o'rnatish", "Dvigatelni bloklash relesi", "Joyida ishlashini tekshirish"],
						link: { label: "GPS-monitoring", page: "gps_monitoring" },
					},
					{
						id: "toplivo",
						icon: "fuel",
						title: "Yoqilg'i darajasi datchiklari",
						text: "Bak va idishlarga botiriladigan datchiklarni o'rnatish, tarirovka va plombalash. CAN-li mashinalar uchun — bort kompyuteriga ulash.",
						bullets: ["Bakni tarirovka qilish", "Datchikka plomba", "Generatorlar va idishlar"],
						link: { label: "Yoqilg'i nazorati", page: "fuel_control" },
					},
					{
						id: "video",
						icon: "video",
						title: "Videokuzatuv",
						text: "Kabina, yo'l, salon va kuzov uchun kameralar va videoregistratorlar. Onlayn ko'rish va arxiv GPS-trek bilan birga.",
						bullets: ["Yo'l va kabina kameralari", "Salon va kuzov kameralari", "Onlayn ko'rish"],
						link: { label: "Videokuzatuv", page: "video_monitoring" },
					},
					{
						id: "datchiki",
						icon: "thermometer",
						title: "Qo'shimcha datchiklar",
						text: "Refrijeratordagi harorat, eshiklar ochilishi, osma uskunalar ishi, haydovchini identifikatsiya qilish.",
						bullets: ["Harorat datchiklari", "Eshik datchiklari", "Haydovchi kartalari"],
					},
					{
						id: "nastroyka",
						icon: "settings",
						title: "Tizimni sozlash",
						text: "Mashinalar, haydovchilar, geozonalar, sarf me'yorlari va bildirishnomalarni kiritamiz. Hisobotlarni tuzilmangizga moslaymiz va jadval bo'yicha yuborishni sozlaymiz.",
						bullets: ["Geozonalar va marshrutlar", "Bildirishnomalar", "Jadval bo'yicha hisobotlar"],
					},
					{
						id: "podderzhka",
						icon: "headset",
						title: "Xizmat ko'rsatish va yordam",
						text: "Uskunani diagnostika qilish, trekerni boshqa mashinaga ko'chirish, tizimda ishlash bo'yicha maslahatlar.",
						bullets: ["Diagnostika", "Ko'chirish va demontaj", "Maslahatlar"],
					},
				],
			},
			{
				type: "steps",
				tone: "gray",
				eyebrow: "Ish tartibi",
				title: "Ulanish qanday o'tadi",
				items: [
					{ title: "Ariza", text: "Siz texnika va vazifalar haqida aytasiz, biz aniqlashtiruvchi savollar beramiz." },
					{ title: "Taklif", text: "Uskunani tanlaymiz va narx hisob-kitobini yuboramiz." },
					{ title: "Montaj", text: "Uskunani o'rnatamiz va ma'lumot uzatilishini tekshiramiz." },
					{ title: "Ishga tushirish", text: "Tizimni sozlaymiz, xodimlarni o'rgatamiz va aloqada qolamiz." },
				],
			},
		],
		faq: {
			items: [
				{
					question: "Treker o'rnatilgan mashinalarni ulash mumkinmi?",
					answer: "Ko'pincha ha: ko'p trekerlarni almashtirmasdan qayta sozlash mumkin. Modelini ayting, tekshirib beramiz.",
				},
				{
					question: "Ishni boshlash uchun bizdan nima kerak?",
					answer: "Markasi va ishlab chiqarilgan yili ko'rsatilgan texnika ro'yxati va hal qilmoqchi bo'lgan vazifalaringiz. Qolganini suhbatda aniqlaymiz.",
				},
			],
		},
		cta: ctaUz,
	},
};

export const industriesContent: Localized<LandingContent> = {
	ru: {
		meta: {
			title: "GPS-мониторинг для отраслей: грузоперевозки, стройка, такси | GPS24.UZ",
			description:
				"Решения для грузоперевозок, строительства и спецтехники, пассажирского транспорта, такси и аренды, доставки и сельского хозяйства.",
		},
		hero: {
			eyebrow: "Отрасли",
			title: "У каждой отрасли свои потери — настраиваем систему под ваши",
			lead: "Где-то деньги уходят на лишние километры, где-то — на слитое топливо или простой техники. Мы начинаем с того, что болит именно у вас.",
			points: ["Грузоперевозки и доставка", "Стройка и спецтехника", "Пассажиры, такси, агро"],
			cta: "Обсудить задачу",
		},
		blocks: [
			{
				type: "catalog",
				eyebrow: "Решения",
				title: "С кем мы работаем",
				items: [
					{
						id: "gruzoperevozki",
						icon: "truck",
						title: "Грузоперевозки",
						text: "Контроль рейсов, пробега и расхода топлива на городских и междугородних маршрутах.",
						bullets: ["Маршрут и сроки доставки", "Расход топлива по рейсу", "Стоянки и простои"],
					},
					{
						id: "stroitelstvo",
						icon: "crane",
						title: "Строительство и спецтехника",
						text: "Моточасы, работа навесного оборудования и топливо экскаваторов, кранов, погрузчиков и самосвалов.",
						bullets: ["Учёт моточасов", "Простои на объекте", "Охрана техники ночью"],
					},
					{
						id: "passazhiry",
						icon: "bus",
						title: "Пассажирский транспорт",
						text: "Соблюдение маршрутов и расписания, безопасность пассажиров в салоне.",
						bullets: ["Отклонения от маршрута", "Интервалы движения", "Камеры в салоне"],
					},
					{
						id: "taksi",
						icon: "car",
						title: "Такси и аренда авто",
						text: "Пробег, зона работы, стиль вождения и удалённая блокировка двигателя при угоне или неоплате.",
						bullets: ["Блокировка двигателя", "Пробег для расчёта аренды", "Стиль вождения"],
					},
					{
						id: "dostavka",
						icon: "store",
						title: "Доставка и дистрибуция",
						text: "Посещение торговых точек, порядок объезда и время на маршруте у экспедиторов и торговых агентов.",
						bullets: ["Визиты по геозонам", "Опоздания и пропуски", "Отчёт по агентам"],
					},
					{
						id: "agro",
						icon: "wheat",
						title: "Сельское хозяйство",
						text: "Работа тракторов и комбайнов на полях, обработанная площадь и топливо в сезон.",
						bullets: ["Обработанная площадь", "Топливо техники", "Перемещения по полям"],
					},
				],
			},
		],
		cta: ctaRu,
	},
	uz: {
		meta: {
			title: "Sohalar uchun GPS-monitoring: yuk tashish, qurilish, taksi | GPS24.UZ",
			description:
				"Yuk tashish, qurilish va maxsus texnika, yo'lovchi transporti, taksi va ijara, yetkazib berish va qishloq xo'jaligi uchun yechimlar.",
		},
		hero: {
			eyebrow: "Sohalar",
			title: "Har bir sohaning o'z yo'qotishlari bor — tizimni sizga moslaymiz",
			lead: "Qayerdadir pul ortiqcha kilometrlarga, qayerdadir to'kilgan yoqilg'i yoki texnikaning bekor turishiga ketadi. Biz aynan sizni qiynayotgan narsadan boshlaymiz.",
			points: ["Yuk tashish va yetkazib berish", "Qurilish va maxsus texnika", "Yo'lovchilar, taksi, agro"],
			cta: "Vazifani muhokama qilish",
		},
		blocks: [
			{
				type: "catalog",
				eyebrow: "Yechimlar",
				title: "Kimlar bilan ishlaymiz",
				items: [
					{
						id: "gruzoperevozki",
						icon: "truck",
						title: "Yuk tashish",
						text: "Shahar ichi va shaharlararo marshrutlarda reyslar, yurgan masofa va yoqilg'i sarfini nazorat qilish.",
						bullets: ["Marshrut va yetkazish muddati", "Reys bo'yicha yoqilg'i sarfi", "To'xtash va bekor turishlar"],
					},
					{
						id: "stroitelstvo",
						icon: "crane",
						title: "Qurilish va maxsus texnika",
						text: "Ekskavator, kran, yuklagich va samosvallarning motosoatlari, osma uskunalar ishi va yoqilg'isi.",
						bullets: ["Motosoatlar hisobi", "Obyektda bekor turish", "Texnikani tunda qo'riqlash"],
					},
					{
						id: "passazhiry",
						icon: "bus",
						title: "Yo'lovchi transporti",
						text: "Marshrut va jadvalga rioya qilish, salondagi yo'lovchilar xavfsizligi.",
						bullets: ["Marshrutdan og'ishlar", "Harakat oraliqlari", "Salondagi kameralar"],
					},
					{
						id: "taksi",
						icon: "car",
						title: "Taksi va avtomobil ijarasi",
						text: "Yurgan masofa, ish hududi, haydash uslubi va o'g'irlik yoki to'lov qilinmaganda dvigatelni masofadan bloklash.",
						bullets: ["Dvigatelni bloklash", "Ijara uchun yurgan masofa", "Haydash uslubi"],
					},
					{
						id: "dostavka",
						icon: "store",
						title: "Yetkazib berish va distribyutsiya",
						text: "Ekspeditorlar va savdo agentlarining savdo nuqtalariga tashrifi, aylanib chiqish tartibi va marshrutdagi vaqti.",
						bullets: ["Geozonalar bo'yicha tashriflar", "Kechikish va o'tkazib yuborishlar", "Agentlar bo'yicha hisobot"],
					},
					{
						id: "agro",
						icon: "wheat",
						title: "Qishloq xo'jaligi",
						text: "Traktor va kombaynlarning dalada ishlashi, ishlov berilgan maydon va mavsumdagi yoqilg'i.",
						bullets: ["Ishlov berilgan maydon", "Texnika yoqilg'isi", "Dalalar bo'ylab harakat"],
					},
				],
			},
		],
		cta: ctaUz,
	},
};

export const equipmentContent: Localized<LandingContent> = {
	ru: {
		meta: {
			title: "GPS-трекеры Teltonika и Queclink: подбор и установка | GPS24.UZ",
			description:
				"Трекеры для легковых машин, грузовиков, спецтехники и скрытой установки. Датчики топлива и температуры, камеры. Подбор под задачу и монтаж.",
		},
		hero: {
			eyebrow: "Оборудование",
			title: "Трекер под каждую задачу — от такси до спецтехники",
			lead: "Подбираем оборудование под технику и цели: где-то хватит компактного трекера, где-то нужны входы для датчиков топлива и чтение CAN-шины.",
			points: ["Трекеры Teltonika и Queclink", "Сети 2G и 4G", "Датчики и камеры"],
			cta: "Подобрать оборудование",
			secondary: { label: "Установка", page: "services_hub" },
		},
		blocks: [
			{
				type: "devices",
				eyebrow: "Трекеры",
				title: "Модели, которые мы устанавливаем",
				items: [
					{
						id: "fmc920",
						image: "fmc920",
						name: "Teltonika FMB920 / FMC920",
						tag: "Легковые авто, такси, аренда",
						text: "Компактный трекер для лёгкого транспорта. FMC920 работает в сети 4G, FMB920 — в 2G.",
						specs: ["GPS, ГЛОНАСС, Galileo, BeiDou", "Встроенный акселерометр", "Блокировка двигателя через реле", "Резервный аккумулятор"],
					},
					{
						id: "fmb140",
						image: "fmb140",
						name: "Teltonika FMB140",
						tag: "Машины с CAN-шиной",
						text: "Трекер со встроенным считывателем CAN: уровень топлива, пробег и обороты без врезки в бак.",
						specs: ["Чтение данных CAN-шины", "Цифровые и аналоговые входы", "Bluetooth для датчиков", "Сеть 2G"],
					},
					{
						id: "fmc130",
						image: "fmc130",
						name: "Teltonika FMC130",
						tag: "Грузовики и спецтехника",
						text: "Трекер 4G с набором входов для датчиков топлива, температуры и навесного оборудования.",
						specs: ["4G (LTE Cat 1) с резервом 2G", "Цифровые, аналоговые и импульсные входы", "1-Wire для датчиков температуры", "Подключение CAN-адаптеров"],
					},
					{
						id: "gv50",
						image: "gv50",
						name: "Queclink GV50",
						tag: "Скрытая установка",
						text: "Миниатюрный трекер для случаев, когда устройство должно быть незаметным.",
						specs: ["Компактный корпус", "Защита от пыли и влаги", "Широкий диапазон питания", "Сеть 2G"],
					},
				],
				note: "Работаем и с другими моделями трекеров — уточните модель у менеджера.",
			},
			{
				type: "cards",
				tone: "gray",
				eyebrow: "Дополнительно",
				title: "Датчики и периферия",
				items: [
					{ icon: "fuel", title: "Датчики уровня топлива", text: "Погружные датчики для баков, генераторов и ёмкостей с тарировкой под форму бака." },
					{ icon: "thermometer", title: "Датчики температуры", text: "Контроль температуры в рефрижераторах и фургонах с уведомлением при выходе за пределы." },
					{ icon: "video", title: "Камеры и регистраторы", text: "Камеры на дорогу, в кабину, салон и кузов с записью на регистратор." },
					{ icon: "lock", title: "Реле блокировки", text: "Удалённая остановка двигателя по команде из системы." },
					{ icon: "users", title: "Идентификация водителя", text: "Карты или ключи водителей: в отчётах видно, кто был за рулём." },
					{ icon: "cpu", title: "CAN-адаптеры", text: "Чтение данных бортового компьютера для трекеров без встроенного CAN." },
				],
			},
		],
		faq: {
			items: [
				{
					question: "Чем 4G-трекер лучше 2G?",
					answer: "4G-трекер передаёт данные быстрее и стабильнее работает там, где сети 2G перегружены или их отключают. Для простых задач 2G-трекера обычно достаточно.",
				},
				{
					question: "Можно ли купить оборудование без установки?",
					answer: "Мы рекомендуем установку нашими специалистами: от монтажа зависит точность данных. Если у вас есть свои монтажники, обсудим варианты.",
				},
			],
		},
		cta: ctaRu,
	},
	uz: {
		meta: {
			title: "Teltonika va Queclink GPS-trekerlari: tanlash va o'rnatish | GPS24.UZ",
			description:
				"Yengil mashinalar, yuk mashinalari, maxsus texnika va yashirin o'rnatish uchun trekerlar. Yoqilg'i va harorat datchiklari, kameralar. Vazifaga mos tanlash va montaj.",
		},
		hero: {
			eyebrow: "Uskunalar",
			title: "Har bir vazifa uchun treker — taksidan maxsus texnikagacha",
			lead: "Uskunani texnika va maqsadga qarab tanlaymiz: qayerdadir ixcham treker yetadi, qayerdadir yoqilg'i datchiklari uchun kirishlar va CAN-shinani o'qish kerak.",
			points: ["Teltonika va Queclink trekerlari", "2G va 4G tarmoqlari", "Datchiklar va kameralar"],
			cta: "Uskuna tanlash",
			secondary: { label: "O'rnatish", page: "services_hub" },
		},
		blocks: [
			{
				type: "devices",
				eyebrow: "Trekerlar",
				title: "Biz o'rnatadigan modellar",
				items: [
					{
						id: "fmc920",
						image: "fmc920",
						name: "Teltonika FMB920 / FMC920",
						tag: "Yengil avtomobillar, taksi, ijara",
						text: "Yengil transport uchun ixcham treker. FMC920 4G tarmog'ida, FMB920 esa 2G da ishlaydi.",
						specs: ["GPS, GLONASS, Galileo, BeiDou", "O'rnatilgan akselerometr", "Rele orqali dvigatelni bloklash", "Zaxira akkumulyator"],
					},
					{
						id: "fmb140",
						image: "fmb140",
						name: "Teltonika FMB140",
						tag: "CAN-shinali mashinalar",
						text: "O'rnatilgan CAN o'quvchili treker: bakka aralashmasdan yoqilg'i darajasi, yurgan masofa va aylanishlar soni.",
						specs: ["CAN-shina ma'lumotlarini o'qish", "Raqamli va analog kirishlar", "Datchiklar uchun Bluetooth", "2G tarmog'i"],
					},
					{
						id: "fmc130",
						image: "fmc130",
						name: "Teltonika FMC130",
						tag: "Yuk mashinalari va maxsus texnika",
						text: "Yoqilg'i, harorat datchiklari va osma uskunalar uchun kirishlarga ega 4G treker.",
						specs: ["4G (LTE Cat 1), zaxirada 2G", "Raqamli, analog va impuls kirishlar", "Harorat datchiklari uchun 1-Wire", "CAN-adapterlarni ulash"],
					},
					{
						id: "gv50",
						image: "gv50",
						name: "Queclink GV50",
						tag: "Yashirin o'rnatish",
						text: "Qurilma ko'rinmasligi kerak bo'lgan holatlar uchun miniatyura treker.",
						specs: ["Ixcham korpus", "Chang va namlikdan himoya", "Keng quvvat diapazoni", "2G tarmog'i"],
					},
				],
				note: "Boshqa treker modellari bilan ham ishlaymiz — modelni menejerdan aniqlang.",
			},
			{
				type: "cards",
				tone: "gray",
				eyebrow: "Qo'shimcha",
				title: "Datchiklar va periferiya",
				items: [
					{ icon: "fuel", title: "Yoqilg'i darajasi datchiklari", text: "Baklar, generatorlar va idishlar uchun bak shakliga moslab tarirovka qilinadigan datchiklar." },
					{ icon: "thermometer", title: "Harorat datchiklari", text: "Refrijerator va furgonlarda haroratni nazorat qilish, chegaradan chiqilganda xabar berish." },
					{ icon: "video", title: "Kameralar va registratorlar", text: "Yo'l, kabina, salon va kuzov kameralari, yozuv registratorga." },
					{ icon: "lock", title: "Bloklash relesi", text: "Tizimdan buyruq bilan dvigatelni masofadan to'xtatish." },
					{ icon: "users", title: "Haydovchini aniqlash", text: "Haydovchi kartalari yoki kalitlari: hisobotlarda rul ortida kim bo'lgani ko'rinadi." },
					{ icon: "cpu", title: "CAN-adapterlar", text: "O'rnatilgan CAN-i bo'lmagan trekerlar uchun bort kompyuteri ma'lumotlarini o'qish." },
				],
			},
		],
		faq: {
			items: [
				{
					question: "4G treker 2G dan nimasi bilan yaxshi?",
					answer: "4G treker ma'lumotlarni tezroq uzatadi va 2G tarmoqlari band yoki o'chirilayotgan joylarda barqarorroq ishlaydi. Oddiy vazifalar uchun odatda 2G treker yetarli.",
				},
				{
					question: "Uskunani o'rnatishsiz sotib olish mumkinmi?",
					answer: "Mutaxassislarimiz tomonidan o'rnatishni tavsiya qilamiz: ma'lumotlar aniqligi montajga bog'liq. Agar o'z montajchilaringiz bo'lsa, variantlarni muhokama qilamiz.",
				},
			],
		},
		cta: ctaUz,
	},
};

export const aboutContent: Localized<LandingContent> = {
	ru: {
		meta: {
			title: "О компании GPS24.UZ — GPS-мониторинг транспорта",
			description:
				"GPS24 подключает транспорт к онлайн-мониторингу: подбирает и устанавливает оборудование, настраивает систему и помогает получать пользу от данных.",
		},
		hero: {
			eyebrow: "О компании",
			title: "Помогаем видеть автопарк целиком и тратить меньше",
			lead: "GPS24 подключает транспорт и технику к онлайн-мониторингу. Мы подбираем оборудование, устанавливаем его, настраиваем систему и помогаем превращать данные в решения.",
			points: ["GPS-мониторинг", "Контроль топлива", "Видеонаблюдение"],
			cta: "Связаться с нами",
			secondary: { label: "Наши услуги", page: "services_hub" },
		},
		blocks: [
			{
				type: "cards",
				eyebrow: "Принципы",
				title: "Как мы работаем",
				columns: 2,
				items: [
					{ icon: "target", title: "Начинаем с задачи", text: "Сначала выясняем, где вы теряете деньги и время, и только потом подбираем оборудование." },
					{ icon: "wrench", title: "Аккуратный монтаж", text: "От установки зависит точность данных. Мы проверяем каждую машину после монтажа." },
					{ icon: "report", title: "Понятные отчёты", text: "Настраиваем отчёты так, чтобы руководитель видел главное, а не тонул в цифрах." },
					{ icon: "handshake", title: "На связи после запуска", text: "Помогаем сотрудникам освоиться с системой и отвечаем на вопросы, когда они появляются." },
				],
			},
			{
				type: "split",
				tone: "gray",
				eyebrow: "Что мы делаем",
				title: "Одна система для всего парка",
				text: [
					"Местоположение, топливо, видео и работа водителей собираются в одном окне. Не нужно сводить данные из разных программ и таблиц.",
				],
				bullets: [
					"GPS-мониторинг и отчёты по пробегу",
					"Контроль заправок, сливов и расхода",
					"Камеры с привязкой к треку",
				],
				visual: "dashboard",
				link: { label: "Подробнее о GPS-мониторинге", page: "gps_monitoring" },
			},
		],
		cta: ctaRu,
	},
	uz: {
		meta: {
			title: "GPS24.UZ kompaniyasi haqida — transport GPS-monitoringi",
			description:
				"GPS24 transportni onlayn monitoringga ulaydi: uskunani tanlaydi va o'rnatadi, tizimni sozlaydi va ma'lumotlardan foyda olishga yordam beradi.",
		},
		hero: {
			eyebrow: "Kompaniya haqida",
			title: "Avtoparkni to'liq ko'rishga va kamroq sarflashga yordam beramiz",
			lead: "GPS24 transport va texnikani onlayn monitoringga ulaydi. Uskunani tanlaymiz, o'rnatamiz, tizimni sozlaymiz va ma'lumotlarni qarorlarga aylantirishga yordam beramiz.",
			points: ["GPS-monitoring", "Yoqilg'i nazorati", "Videokuzatuv"],
			cta: "Biz bilan bog'lanish",
			secondary: { label: "Xizmatlarimiz", page: "services_hub" },
		},
		blocks: [
			{
				type: "cards",
				eyebrow: "Tamoyillar",
				title: "Qanday ishlaymiz",
				columns: 2,
				items: [
					{ icon: "target", title: "Vazifadan boshlaymiz", text: "Avval qayerda pul va vaqt yo'qotayotganingizni aniqlaymiz, shundan keyingina uskuna tanlaymiz." },
					{ icon: "wrench", title: "Puxta montaj", text: "Ma'lumotlar aniqligi o'rnatishga bog'liq. Montajdan keyin har bir mashinani tekshiramiz." },
					{ icon: "report", title: "Tushunarli hisobotlar", text: "Hisobotlarni rahbar raqamlarga cho'kib ketmasdan asosiysini ko'radigan qilib sozlaymiz." },
					{ icon: "handshake", title: "Ishga tushirilgandan keyin ham aloqada", text: "Xodimlarga tizimni o'zlashtirishda yordam beramiz va savollar paydo bo'lganda javob beramiz." },
				],
			},
			{
				type: "split",
				tone: "gray",
				eyebrow: "Nima qilamiz",
				title: "Butun avtopark uchun bitta tizim",
				text: [
					"Joylashuv, yoqilg'i, video va haydovchilar ishi bitta oynada jamlanadi. Turli dastur va jadvallardan ma'lumot yig'ish shart emas.",
				],
				bullets: [
					"GPS-monitoring va yurgan masofa bo'yicha hisobotlar",
					"Quyish, to'kish va sarf nazorati",
					"Trekka bog'langan kameralar",
				],
				visual: "dashboard",
				link: { label: "GPS-monitoring haqida batafsil", page: "gps_monitoring" },
			},
		],
		cta: ctaUz,
	},
};
