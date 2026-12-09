import type { Locale } from "../../types";

export const gv50 = {
	ru: {
		seo: {
			title: "Queclink GV50: Ультракомпактный GPS-трекер для скрытой установки",
			description:
				"Миниатюрное устройство для мониторинга легкового автотранспорта. Идеально подходит для скрытого монтажа в условиях ограниченного пространства.",
		},
		hero: {
			title:
				'Queclink GV50:<br /><span class="text-[#008744]">Ультракомпактный GPS-трекер</span>',
			desc: "Миниатюрное устройство с широкими возможностями. GV50 — это выбор тех, кому важен скрытый монтаж и надежность от мирового бренда Queclink. Идеален для мониторинга курьеров, торговых представителей и личных авто в Ташкенте.",
			btn: "Заказать GV50",
			label: "Queclink GV50",
		},
		intro: {
			title: "Невидимая защита вашего транспорта",
			p1: "Размер Queclink GV50 позволяет установить его так, что даже опытный автоэлектрик не сразу найдет устройство. Это критически важно для защиты от угона и контроля недобросовестных сотрудников.",
			p2: "Несмотря на малый размер, внутри находится высокочувствительная GPS-антенна, которая ловит сигнал даже в гаражах и под плотной застройкой.",
		},
		fuelControl: {
			title: "Стабильность Queclink",
			desc: "Бренд Queclink славится своей стабильной прошивкой. Устройство не зависает и не требует перезагрузки годами.",
			items: [
				{
					icon: "Shield",
					iconColor: "text-emerald-600",
					iconBg: "bg-emerald-100",
					title: "Защита питания",
					desc: "Устройство выдерживает скачки напряжения и защищено от переполюсовки.",
				},
				{
					icon: "Compass",
					iconColor: "text-blue-600",
					iconBg: "bg-blue-100",
					title: "Точный GPS",
					desc: "Поддержка GPS/GLONASS обеспечивает точность до 2.5 метров даже в условиях городской застройки.",
				},
			],
		},
		problems: {
			title: "Где GV50 незаменим?",
			desc: "Малый размер открывает возможности, недоступные обычным трекерам:",
			items: [
				{
					icon: "Truck",
					iconColor: "text-blue-500",
					iconBg: "bg-blue-50",
					title: "Доставка еды",
					desc: "Установка на скутеры и мопеды, где нет места для большого оборудования. Контроль курьеров в реальном времени.",
				},
				{
					icon: "User",
					iconColor: "text-emerald-500",
					iconBg: "bg-emerald-50",
					title: "Торговые агенты",
					desc: "Следите за посещением торговых точек. Исключите использование служебного авто в личных целях.",
				},
				{
					icon: "Zap",
					iconColor: "text-amber-500",
					iconBg: "bg-amber-50",
					title: "Аренда самокатов",
					desc: "Компактность позволяет встроить трекер прямо в корпус электросамоката или велосипеда.",
				},
				{
					icon: "Lock",
					iconColor: "text-red-500",
					iconBg: "bg-red-50",
					title: "Скрытый маяк",
					desc: "Используйте как резервное устройство. Если основной трекер найдут и отключат, GV50 останется на связи.",
				},
			],
		},
		features: {
			title: "Технические возможности",
			label: "Функция",
			items: [
				{
					id: "io",
					label: "Входы/Выходы",
					title: "Гибкая логика",
					desc: "Один цифровой вход для контроля зажигания и один настраиваемый цифровой выход для блокировки двигателя.",
				},
				{
					id: "geo",
					label: "Геозоны",
					title: "Контроль границ",
					desc: "Настройка до 20 геозон. Вы узнаете, если машина покинула разрешенную территорию или заехала в запретную зону.",
				},
				{
					id: "motion",
					label: "Датчик движения",
					title: "Умный сон",
					desc: "Встроенный 3-осевой акселерометр. Трекер понимает, когда машина едет, а когда стоит, экономя трафик и заряд АКБ.",
				},
				{
					id: "prot",
					label: "@Track протокол",
					title: "Надежная передача",
					desc: "Уникальный протоколQueclink гарантирует доставку данных даже при плохом GSM-сигнале.",
				},
			],
		},
		evBlock: {
			title: "Простота и надежность",
			desc: "GV50 — это рабочая лошадка мониторинга. Ничего лишнего, только то, что нужно для стабильного слежения.",
			badge: "Проверен годами",
			cardTitle: "Queclink Reliability",
			cardDesc:
				"Минимальный процент брака и стабильная работа в широком диапазоне температур (-30°C до +80°C).",
			stats: [
				{ title: "20", desc: "Геозон." },
				{ title: "2.5м", desc: "Точность." },
			],
		},
		advantages: {
			title: "Преимущества GV50",
			items: [
				{ title: "Размер", desc: "Один из самых маленьких трекеров на рынке." },
				{
					title: "Бренд",
					desc: "Мировой лидер в производстве GPS-оборудования.",
				},
				{
					title: "Цена",
					desc: "Доступное решение для массового оснащения автопарка.",
				},
				{
					title: "Низкий трафик",
					desc: "Оптимизирован для работы с минимальными затратами на SIM-карту.",
				},
			],
		},
		faq: {
			title: "Вопросы по GV50",
			items: [
				{
					q: "Смогу ли я сам установить GV50?",
					a: "Мы рекомендуем профессиональную установку, так как устройство требует правильного подключения к бортовой сети (8-32В) и настройки.",
				},
				{
					q: "Есть ли в нем встроенный аккумулятор?",
					a: "В модели GV50 отсутствует встроенная АКБ. Для работы с АКБ обратите внимание на модель GV50 Plus или GV65.",
				},
				{
					q: "Поддерживает ли он 4G?",
					a: "Нет, Queclink GV50 работает в сетях 2G. Этого достаточно для передачи координат и основных статусов.",
				},
				{
					q: "Можно ли подключить датчик топлива?",
					a: "Нет, GV50 предназначен для слежения и блокировки, он не имеет портов для ДУТ.",
				},
				{
					q: "Видит ли он накрутку спидометра?",
					a: "Да, он передает реальный пробег по GPS, который вы можете сравнить с показаниями на приборной панели.",
				},
			],
		},
		cta: {
			label: "Обсудим проект?",
			title: "Заказать Queclink GV50",
			desc: "Оставьте контактные данные, и мы подготовим для вас коммерческое предложение на оснащение вашего парка.",
			dept: "Отдел продаж",
		},
	},
	uz: {
		seo: {
			title:
				"Queclink GV50 — kuryer va savdo vakillari uchun kichik GPS-treker",
			description:
				"GV50 nima uchun tanlanadi: ultraixcham o'lcham, yashirin o'rnatish imkoniyati va aniq GPS/GLONASS pozitsiyalash. Skuter, mopedlar va shaxsiy transport uchun sharh.",
		},
		hero: {
			title:
				'Queclink GV50:<br /><span class="text-[#008744]">Ultraixcham GPS-treker</span>',
			desc: "Katta imkoniyatlarni kichik korpusga sig'dirgan qurilma. GV50 — o'rnatilgan joyi ko'zga tashlanmasligi va ishonchli jahon brendi kerak bo'lganlar uchun tanlov. Toshkentdagi kuryerlar, savdo vakillari va shaxsiy avtomobil egalari orasida keng tarqalgan.",
			btn: "GV50 buyurtma berish",
			label: "Queclink GV50",
		},
		intro: {
			title: "Kichik o'lcham — katta afzallik",
			p1: "GV50ning o'lchami shu qadar kichikki, uni tajribali avtoelektrik ham darhol topa olmaydi. Bu, ayniqsa, o'g'irlikka qarshi zaxira qurilma sifatida yoki xodimlarning ishlab chiqilgan ish tartibiga rioya qilishini yashirincha nazorat qilishda foydali xususiyat.",
			p2: "Kichik o'lchamiga qaramay, ichida sezgir GPS-antenna o'rnatilgan — u hatto yopiq garaj yoki zich qurilgan hududlarda ham signalni yo'qotmaydi.",
		},
		fuelControl: {
			title: "Queclink nega barqaror ishlaydi",
			desc: "Queclink — dunyoda tanilgan GPS-uskunalar ishlab chiqaruvchisi, brendning asosiy afzalligi dasturiy ta'minotining barqarorligi: qurilma yillar davomida qayta yuklashga muhtoj bo'lmaydi.",
			items: [
				{
					icon: "Shield",
					iconColor: "text-emerald-600",
					iconBg: "bg-emerald-100",
					title: "Quvvat manbaidan himoya",
					desc: "Kuchlanish sakrashlariga chidamli va noto'g'ri ulanishdan (polyarlik almashsa ham) himoyalangan.",
				},
				{
					icon: "Compass",
					iconColor: "text-blue-600",
					iconBg: "bg-blue-100",
					title: "GPS aniqligi",
					desc: "GPS va GLONASS tizimlarini bir vaqtda qo'llab-quvvatlashi shahar ko'chalarida ham 2,5 metrgacha aniq joylashuvni ta'minlaydi.",
				},
			],
		},
		problems: {
			title: "GV50 qanday vaziyatlarda foydali bo'ladi?",
			desc: "Kichik o'lcham katta trekerlarga sig'maydigan joylarda ham ishlash imkonini beradi:",
			items: [
				{
					icon: "Truck",
					iconColor: "text-blue-500",
					iconBg: "bg-blue-50",
					title: "Ovqat yetkazib berish xizmati",
					desc: "Skuter va mopedlarda katta uskunaga joy yo'q. GV50 kuryerning real vaqtdagi joylashuvini kuzatish imkonini beradi.",
				},
				{
					icon: "User",
					iconColor: "text-emerald-500",
					iconBg: "bg-emerald-50",
					title: "Savdo vakillari",
					desc: "Savdo nuqtalariga tashrif buyurilganini tasdiqlash va xizmat avtomobilidan shaxsiy maqsadda foydalanishning oldini olish uchun qo'llaniladi.",
				},
				{
					icon: "Zap",
					iconColor: "text-amber-500",
					iconBg: "bg-amber-50",
					title: "Elektrosamokat ijarasi",
					desc: "Ixcham o'lcham trekerni to'g'ridan-to'g'ri elektrosamokat yoki velosiped korpusiga joylashtirish imkonini beradi.",
				},
				{
					icon: "Lock",
					iconColor: "text-red-500",
					iconBg: "bg-red-50",
					title: "Zaxira (yashirin) mayoq",
					desc: "Asosiy treker ko'rsatilib o'chirib qo'yilgan taqdirda ham, GV50 ikkinchi, yashirin nazorat nuqtasi bo'lib qolaveradi.",
				},
			],
		},
		features: {
			title: "GV50ning texnik imkoniyatlari",
			label: "Funksiya",
			items: [
				{
					id: "io",
					label: "Kirish/Chiqish",
					title: "Sodda, lekin yetarli mantiq",
					desc: "O't oldirish holatini nazorat qilish uchun bitta raqamli kirish va dvigatelni blokirovka qilish uchun bitta sozlanadigan chiqish mavjud.",
				},
				{
					id: "geo",
					label: "Geozonalar",
					title: "Hudud chegaralarini nazorat qilish",
					desc: "20 tagacha geozona sozlash mumkin. Mashina ruxsat etilgan hududdan chiqsa yoki taqiqlangan zonaga kirsa, darhol xabar keladi.",
				},
				{
					id: "motion",
					label: "Harakat datchigi",
					title: "Quvvatni tejovchi «uyqu» rejimi",
					desc: "Ichki uch o'qli akselerometr mashina harakatda yoki to'xtab turganini aniqlab, shunga qarab trafik va batareya sarfini kamaytiradi.",
				},
				{
					id: "prot",
					label: "@Track protokoli",
					title: "Ishonchli ma'lumot uzatish",
					desc: "Queclinkning o'ziga xos protokoli GSM signali zaif bo'lgan joylarda ham ma'lumot yetib borishini kafolatlaydi.",
				},
			],
		},
		evBlock: {
			title: "Ortiqcha narsasiz — faqat kerakli funksiyalar",
			desc: "GV50 monitoring sohasidagi «ishchi ot»: murakkab qo'shimchalarsiz, faqat barqaror kuzatish uchun zarur bo'lgan funksiyalar.",
			badge: "Yillar davomida sinovdan o'tgan",
			cardTitle: "Queclink ishonchliligi",
			cardDesc:
				"Nosozlik foizi past va -30°C dan +80°C gacha bo'lgan keng harorat oralig'ida barqaror ishlaydi — bu O'zbekiston iqlimi uchun muhim.",
			stats: [
				{ title: "20", desc: "Sozlanadigan geozonalar soni" },
				{ title: "2,5 m", desc: "Joylashuvni aniqlash aniqligi" },
			],
		},
		advantages: {
			title: "GV50 nima uchun tanlanadi",
			items: [
				{
					title: "Kichik o'lcham",
					desc: "Bozordagi eng ixcham trekerlardan biri.",
				},
				{
					title: "Tanilgan brend",
					desc: "Queclink — GPS-uskunalar ishlab chiqarishda jahon yetakchilaridan biri.",
				},
				{
					title: "Qulay narx",
					desc: "Avtoparkni ommaviy jihozlash uchun arzon yechim.",
				},
				{
					title: "Kam trafik sarfi",
					desc: "SIM-karta uchun oylik xarajatni minimal darajada ushlab turadi.",
				},
			],
		},
		faq: {
			title: "GV50 haqida ko'p so'raladigan savollar",
			items: [
				{
					q: "GV50-ni o'zim o'rnatsam bo'ladimi?",
					a: "Mutaxassis tomonidan o'rnatishni tavsiya qilamiz, chunki to'g'ri ulanish (8-32V) va dasturiy sozlash muhim ahamiyatga ega.",
				},
				{
					q: "Ichida zaxira batareyasi bormi?",
					a: "Yo'q, bazaviy GV50 modelida ichki akkumulyator ko'zda tutilmagan. Batareyali variant kerak bo'lsa, GV50 Plus yoki GV65 modeliga qarashni tavsiya qilamiz.",
				},
				{
					q: "4G tarmog'ini qo'llab-quvvatlaydimi?",
					a: "Yo'q, GV50 2G tarmog'ida ishlaydi. Koordinatalarni va asosiy statuslarni uzatish uchun bu yetarli.",
				},
				{
					q: "Yoqilg'i datchigi ulansa bo'ladimi?",
					a: "Yo'q, GV50 kuzatish va blokirovka uchun mo'ljallangan — yoqilg'i darajasi datchigi (DUT) uchun porti yo'q.",
				},
				{
					q: "Spidometr ko'rsatkichi bilan o'ynashni sezadimi?",
					a: "Ha, u haqiqiy bosib o'tilgan masofani GPS orqali hisoblaydi, buni asbob panelidagi ko'rsatkich bilan solishtirish mumkin.",
				},
			],
		},
		cta: {
			label: "Loyihani muhokama qilamizmi?",
			title: "Queclink GV50 buyurtma berish",
			desc: "Aloqa ma'lumotlaringizni qoldiring — biz avtoparkingizni jihozlash bo'yicha taklif tayyorlaymiz.",
			dept: "Sotuvlar bo'limi",
		},
	},
	en: {
		seo: {
			title: "Queclink GV50: Ultra-compact GPS Tracker for Covert Installation",
			description:
				"Miniature device for passenger vehicle monitoring. Ideal for covert mounting in space-constrained conditions.",
		},
		hero: {
			title:
				'Queclink GV50:<br /><span class="text-[#008744]">Ultra-compact GPS Tracker</span>',
			desc: "A miniature device with big capabilities. GV50 is the choice for those who value discreet mounting and reliability from the global Queclink brand. Perfect for couriers and private cars.",
			btn: "Order GV50",
			label: "Queclink GV50",
		},
		intro: {
			title: "Invisibile Protection for Your Transport",
			p1: "The size of Queclink GV50 allows it to be installed so that even an experienced auto electrician won't find it easily. This is vital for theft protection.",
			p2: "Despite its small scale, it houses a high-sensitivity GPS antenna that maintains a lock even in urban canyons.",
		},
		fuelControl: {
			title: "Queclink Stability",
			desc: "The Queclink brand is famous for its stable firmware. The device doesn't hang and requires no reboots for years.",
			items: [
				{
					icon: "Shield",
					iconColor: "text-emerald-600",
					iconBg: "bg-emerald-100",
					title: "Power Protection",
					desc: "The device withstands voltage spikes and is protected against reverse polarity.",
				},
				{
					icon: "Compass",
					iconColor: "text-blue-600",
					iconBg: "bg-blue-100",
					title: "Precise GPS",
					desc: "GPS/GLONASS support provides accuracy up to 2.5 meters even in dense city streets.",
				},
			],
		},
		problems: {
			title: "Where is GV50 Indispensable?",
			desc: "Small size opens possibilities unavailable to standard trackers:",
			items: [
				{
					icon: "Truck",
					iconColor: "text-blue-500",
					iconBg: "bg-blue-50",
					title: "Food Delivery",
					desc: "Installation on scooters/mopeds where there's no room for big hardware. Real-time courier control.",
				},
				{
					icon: "User",
					iconColor: "text-emerald-500",
					iconBg: "bg-emerald-50",
					title: "Sales Agents",
					desc: "Track visits to retail outlets. Eliminate personal use of company cars.",
				},
				{
					icon: "Zap",
					iconColor: "text-amber-500",
					iconBg: "bg-amber-50",
					title: "Scooter Rental",
					desc: "Compactness allows integration directly into the e-scooter or bike frame.",
				},
				{
					icon: "Lock",
					iconColor: "text-red-500",
					iconBg: "bg-red-50",
					title: "Covert Beacon",
					desc: "Use as a backup device. If the main tracker is found, GV50 stays online.",
				},
			],
		},
		features: {
			title: "Technical Capabilities",
			label: "Feature",
			items: [
				{
					id: "io",
					label: "I/O",
					title: "Flexible Logic",
					desc: "One digital input for ignition monitoring and one configurable digital output for engine cut-off.",
				},
				{
					id: "geo",
					label: "Geofences",
					title: "Border Control",
					desc: "Setup up to 20 geofences. You'll know if a car leaves its allowed area or enters a restricted zone.",
				},
				{
					id: "motion",
					label: "Motion Sensor",
					title: "Smart Sleep",
					desc: "Built-in 3-axis accelerometer. The tracker knows when its moving vs parked, saving data and power.",
				},
				{
					id: "prot",
					label: "@Track Protocol",
					title: "Reliable Transfer",
					desc: "Queclink's unique protocol ensures data delivery even under poor GSM coverage.",
				},
			],
		},
		evBlock: {
			title: "Simplicity & Reliability",
			desc: "GV50 is the workhorse of monitoring. No fluff, just what's needed for stable tracking.",
			badge: "Time-tested",
			cardTitle: "Queclink Reliability",
			cardDesc:
				"Minimal failure rate and stable operation in wide temperature ranges (-30°C to +80°C).",
			stats: [
				{ title: "20", desc: "Geofences." },
				{ title: "2.5m", desc: "Accuracy." },
			],
		},
		advantages: {
			title: "GV50 Advantages",
			items: [
				{ title: "Size", desc: "One of the smallest trackers on the market." },
				{
					title: "Brand",
					desc: "Global leader in GPS hardware manufacturing.",
				},
				{
					title: "Price",
					desc: "Affordable solution for mass fleet deployment.",
				},
				{
					title: "Low Traffic",
					desc: "Optimized for minimal SIM-card data usage.",
				},
			],
		},
		faq: {
			title: "GV50 F.A.Q",
			items: [
				{
					q: "Can I install GV50 myself?",
					a: "We recommend professional installation as it requires correct wiring (8-32V) and setup.",
				},
				{
					q: "Is there a backup battery?",
					a: "The base GV50 lacks an internal battery. See GV50 Plus for backup power.",
				},
				{
					q: "Does it support 4G?",
					a: "No, GV50 runs on 2G. Sufficient for basic tracking and statuses.",
				},
				{
					q: "Can I connect fuel sensors?",
					a: "No, GV50 is for tracking and blocking, it lacks LLS ports.",
				},
				{
					q: "Does it see odometer spoofing?",
					a: "Yes, it reports real GPS mileage which you can compare to the dashboard.",
				},
			],
		},
		cta: {
			label: "Discuss a project?",
			title: "Order Queclink GV50",
			desc: "Leave your contact info and we will prepare a proposal for your fleet.",
			dept: "Sales Dept.",
		},
	},
} as Record<Locale, any>;
