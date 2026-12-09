import type { Locale } from "../types";

export const videoMonitoringContent = {
	ru: {
		seo: {
			title: "Видеомониторинг транспорта: Контроль автопарка",
			description:
				"MDVR и AI Dashcam для видеомониторинга транспорта. Анализ поведения водителя, защита грузов и предотвращение ДТП. Глаза диспетчера в кабине 24/7.",
		},
		hero: {
			breadcrumb: "Видеомониторинг",
			title: "Видеомониторинг транспорта: Полный визуальный контроль автопарка",
			desc: "Профессиональные системы MDVR и AI Dashcam для глубокого анализа поведения водителей, предотвращения ДТП и защиты грузов. Глаза вашего диспетчера в каждой кабине 24/7.",
			btn: "Получить консультацию",
		},
		intro: {
			title: "Превращаем слепые зоны в полную видимость и доказательную базу",
			desc: "В условиях постоянно растущих требований к безопасности и эффективности, видеомониторинг становится не просто опцией, а необходимостью. Но знаете ли вы, как максимально эффективно использовать эти данные? Мы предлагаем не просто установку камер, а многоуровневую систему защиты и оптимизации:",
			bullets: [
				{
					title: "Физический уровень:",
					desc: "Высококачественные MDVR, AI Dashcam, беспроводные и проводные камеры.",
				},
				{
					title: "Цифровой уровень:",
					desc: "Интеллектуальная аналитика (ADAS, DMS), облачные платформы, удаленный доступ.",
				},
				{
					title: "Операционный уровень:",
					desc: "Интеграция с телематикой (Wialon) и системами CRM для комплексного контроля.",
				},
			],
		},
		tech: {
			title: "Больше, чем просто запись: MDVR, AI Dashcam и Комплексные Камеры",
			desc: "Нет универсального решения для всех. Мы подбираем оборудование под тип техники и ваши задачи:",
			bullets: [
				{
					title: "Мобильные Видеорегистраторы (MDVR):",
					desc: "Многоканальная запись (до 16 каналов) с поддержкой HDD/SSD, 4G и Wi-Fi. Идеально для автобусов и спецтехники.",
				},
				{
					title: "AI Dashcam:",
					desc: "Интеллектуальные решения с функциями ADAS и DMS. Не только фиксируют события, но и предотвращают их, предупреждая водителя.",
				},
				{
					title: "Комплексные Системы:",
					desc: "Купольные, боковые и камеры заднего вида с ИК-подсветкой. Обеспечивают полный 360-градусный обзор всех зон.",
				},
			],
		},
		problems: {
			title: "Анатомия рисков: Что выявляет мониторинг?",
			desc: "Камеры — это не только доказательства после инцидента, но и мощный инструмент для его предотвращения.",
			items: [
				{
					title: "Опасное вождение",
					desc: "Резкое торможение, превышение скорости, небезопасная дистанция. ИИ-видеорегистраторы (ADAS) предупреждают водителя и записывают событие.",
				},
				{
					title: "Усталость водителя",
					desc: "Использование телефона, курение, закрытие глаз или зевание. Системы DMS немедленно оповещают водителя и диспетчера.",
				},
				{
					title: "Нецелевое использование",
					desc: "Движение по несанкционированным маршрутам или использование ТС в личных целях с видеоподтверждением.",
				},
				{
					title: "Кража и вандализм",
					desc: "Попытки взлома грузового отсека или повреждение ТС. Видеозапись в реальном времени и по тревожным событиям.",
				},
				{
					title: "Спорные ситуации",
					desc: "ДТП или конфликты на дороге. Видеозапись является неоспоримым доказательством вашей правоты в суде или ГАИ.",
				},
				{
					title: "Манипуляции с грузом",
					desc: "Неправильная погрузка, разгрузка или повреждение товаров. Полный видеоконтроль грузового отсека.",
				},
			],
		},
		tabs: {
			title: "Интеллектуальный контроль вашего автопарка",
			prefix: "Решение",
			ready: "Готово к внедрению",
			items: [
				{
					id: "safety",
					label: "Безопасность",
					title: "ADAS & DMS: Предотвращение инцидентов",
					desc: "AI Dashcams активно следят за дорогой (ADAS) и состоянием водителя (DMS). Предупреждение о лобовом столкновении, выезде из полосы, а также обнаружение усталости или отвлечения на смартфон. Видеоархив и отчеты для анализа поведения.",
				},
				{
					id: "protection",
					label: "Защита",
					title: "Круглосуточное видеонаблюдение и запись",
					desc: "Многоканальные MDVR с возможностью подключения до 16 камер обеспечивают полный обзор. Камеры высокой четкости с ИК-подсветкой гарантируют видимость днем и ночью. Удаленный доступ к живому видео позволяет оперативно реагировать.",
				},
				{
					id: "efficiency",
					label: "Эффективность",
					title: "Управление и аналитика на основе видео",
					desc: "Интеграция с телематикой (Wialon) позволяет привязывать видео к данным GPS и датчиков. Анализ стиля вождения, выявление опасных маневров и использование видеоматериалов для обучения персонала.",
				},
				{
					id: "wireless",
					label: "Гибкость",
					title: "Беспроводные решения",
					desc: "Для задач, где прокладка кабелей затруднительна, мы предлагаем беспроводные системы камер (2.4G/5.8G). Идеально для полуприцепов, строительной техники или временных объектов контроля.",
				},
			],
		},
		integration: {
			title: "Единая платформа: Интеграция с телематикой и облаком",
			desc: "Данные с камер не должны быть изолированы. Мы замыкаем контур управления:",
			bullets: [
				{
					title: "Интеграция с Wialon:",
					desc: "Видеопоток и записи событий привязываются к данным GPS, скорости и моточасам. Полная картина происходящего на карте.",
				},
				{
					title: "Облачное хранение:",
					desc: "Автоматическая загрузка ключевых событий в облако. Доступ к данным из любой точки мира через защищенный веб-портал.",
				},
				{
					title: "Оперативное реагирование:",
					desc: "Прямая передача тревожных видео в диспетчерский центр при возникновении инцидентов.",
				},
			],
		},
		benefits: {
			title: "Наши преимущества",
			items: [
				{
					title: "Окупаемость 3-6 месяцев",
					desc: "Снижение расходов на ДТП, штрафы, ремонт и страховые выплаты.",
				},
				{
					title: "Повышенная безопасность",
					desc: "Активная защита водителей, грузов и общественного транспорта.",
				},
				{
					title: "Снижение рисков",
					desc: "Проактивное предотвращение аварий и нарушений дисциплины.",
				},
				{
					title: "Доказательная база",
					desc: "Неоспоримые видеоданные при любых инцидентах и спорах на дороге.",
				},
				{
					title: "Оптимизация обучения",
					desc: "Использование видео для тренировки и коррекции поведения водителей.",
				},
				{
					title: "Дисциплина",
					desc: "Повышение сознательности персонала благодаря прозрачному контролю.",
				},
			],
		},
		steps: {
			title: "Этапы внедрения",
			items: [
				{
					title: "Проектирование",
					desc: "Определяем зоны контроля и подбираем количество камер и тип MDVR.",
				},
				{
					title: "Монтаж СКУ",
					desc: "Профессиональная установка оборудования с защитой кабельных трасс.",
				},
				{
					title: "Настройка облака",
					desc: "Подключение к платформе мониторинга и обучение диспетчеров.",
				},
			],
		},
		faq: {
			title: "Популярные вопросы",
			questions: [
				{
					q: "Можно ли удаленно просматривать видео с камер?",
					a: "Да, большинство наших систем MDVR и AI Dashcam поддерживают 3G/4G/5G для удаленного просмотра видео в реальном времени и загрузки архивных записей.",
				},
				{
					q: "Что происходит с видеоданными при отключении интернета?",
					a: "Все MDVR и Dashcam имеют локальное хранилище (HDD/SSD/SD-карты), на которое ведется непрерывная запись. После восстановления связи данные могут быть автоматически выгружены.",
				},
				{
					q: "Какое количество камер можно подключить к системе?",
					a: "Это зависит от выбранной модели MDVR. У нас есть решения, поддерживающие от 1-2 до 4, 8 или даже 16 каналов видео.",
				},
				{
					q: "Как системы ИИ определяют усталость или отвлечение водителя?",
					a: "ИИ-алгоритмы анализируют изображение, фокусируясь на глазах, лице и позе водителя. Они распознают закрытие глаз, телефон и курение.",
				},
				{
					q: "Влияют ли погодные условия (жара/холод) на работу камер?",
					a: "Наши камеры разработаны для работы в экстремальных условиях Узбекистана и имеют защиту IP67/IP69K от влаги и пыли.",
				},
				{
					q: "Нужна ли специальная установка?",
					a: "Да, для обеспечения максимальной надежности требуется профессиональная установка. Мы предоставляем услуги по монтажу по всему Узбекистану.",
				},
				{
					q: "Можно ли использовать данные для оценки водителей?",
					a: "Безусловно. Видеоданные — это ценный источник для оценки стиля вождения и программ обучения.",
				},
			],
		},
		cta: {
			label: "Готовы обсудить проект?",
			title: "Получите персональное <br /> предложение сегодня",
			desc: "Оставьте заявку, и мы подготовим коммерческое предложение с учетом масштаба вашего парка и особенностей эксплуатации транспорта и техники.",
			dept: "Отдел продаж GPS24",
		},
	},
	uz: {
		seo: {
			title: "Video kuzatuv transportda — MDVR va AI Dashcam o'rnatish",
			description:
				"Kabinaga AI Dashcam yoki MDVR o'rnatib, haydovchi xulq-atvorini masofadan kuzating: charchoq va telefon aniqlash, yo'l hodisalari yozuvi, yuk xavfsizligi 24/7.",
		},
		hero: {
			breadcrumb: "Video monitoring",
			title: "Kabinada nima bo'layotganini diqqatingiz jamlanmasa ham biling",
			desc: "MDVR va AI Dashcam kamerlari yo'lni ham, haydovchini ham kuzatib boradi — xavfli holat yuzaga kelganda ogohlantiradi, hodisa bo'lsa videoni saqlab qoladi. Bu dispetcherning har bir kabinadagi «ko'zi».",
			btn: "Konsultatsiya olish",
		},
		intro: {
			title: "Nazoratsiz qolgan daqiqalarni ham ko'rinadigan qilamiz",
			desc: "Xavfsizlik talablari kuchayib borayotgan bir paytda video monitoring endi ortiqcha imkoniyat emas, balki zarurat hisoblanadi. Savol — kamerani qayerga o'rnatish emas, balki undan kelayotgan ma'lumotni qanday ishlatish. Biz uch bosqichli yechim taklif qilamiz:",
			bullets: [
				{
					title: "Jihoz bosqichi:",
					desc: "Sifatli MDVR, AI Dashcam, simsiz va simli kameralar.",
				},
				{
					title: "Tahlil bosqichi:",
					desc: "ADAS va DMS algoritmlari, bulutli saqlash, istalgan joydan masofaviy kirish.",
				},
				{
					title: "Boshqaruv bosqichi:",
					desc: "Telematika (Wialon) va CRM tizimlari bilan bog'lab, video ma'lumotni qaror qabul qilishga aylantirish.",
				},
			],
		},
		tech: {
			title: "MDVR, AI Dashcam yoki kompleks kamera: farqi nimada?",
			desc: "Har bir texnika turi uchun mos yechim bor — bittasi hammaga to'g'ri kelmaydi:",
			bullets: [
				{
					title: "Mobil videoregistrator (MDVR):",
					desc: "HDD yoki SSDga yozadigan, 4G orqali uzatadigan, 16 tagacha kamerani boshqaradigan ko'p kanalli tizim. Avtobus va maxsus texnika uchun mos.",
				},
				{
					title: "AI Dashcam:",
					desc: "ADAS (yo'l holatini kuzatish) va DMS (haydovchi holatini kuzatish) funksiyali qurilma — u nafaqat hodisani yozib oladi, balki haydovchini oldindan ogohlantirib, uning oldini olishga harakat qiladi.",
				},
				{
					title: "Kompleks kamera tizimi:",
					desc: "IQ yoritgichli gumbazsimon, yon va orqa kameralar birgalikda mashina atrofini 360 daraja qamrab oladi.",
				},
			],
		},
		problems: {
			title: "Video kuzatuv qanday holatlarni oshkor qiladi",
			desc: "Kamera nafaqat hodisadan keyingi dalil, balki uni oldindan bartaraf etuvchi vosita bo'lib ham xizmat qiladi:",
			items: [
				{
					title: "Xavfli haydash uslubi",
					desc: "Keskin tormozlash, tezlikdan oshib ketish yoki oldingi mashinaga yaqinlashish. AI-registrator buni darhol qayd etib, haydovchini ogohlantiradi.",
				},
				{
					title: "Haydovchining charchashi",
					desc: "Telefon bilan chalg'ish, chekish yoki ko'zlarni yumib qolish. DMS tizimi buni sezgan zahoti signal beradi.",
				},
				{
					title: "Texnikadan noto'g'ri foydalanish",
					desc: "Belgilangan marshrutdan chetga chiqib, ruxsat berilmagan yo'nalishlarda harakatlanish videoda qayd etiladi.",
				},
				{
					title: "O'g'irlik yoki vandalizm urinishi",
					desc: "Yuk bo'limini buzishga urinish real vaqtda yoki signal bo'yicha yoziladi.",
				},
				{
					title: "Bahsli vaziyatlar va YTH",
					desc: "Yo'l hodisasi yuz berganda videoyozuv sud yoki YHXX (yo'l harakati xavfsizligi xizmati)da dalil sifatida ishlatiladi.",
				},
				{
					title: "Yuk bilan bog'liq nosozliklar",
					desc: "Noto'g'ri yuklash yoki tushirish paytidagi holat yuk bo'limi kamerasi orqali kuzatiladi.",
				},
			],
		},
		tabs: {
			title: "Avtoparkni aqlli nazorat qilish yo'llari",
			prefix: "Yechim",
			ready: "Joriy etishga tayyor",
			items: [
				{
					id: "safety",
					label: "Xavfsizlik",
					title: "ADAS va DMS: hodisa yuz berishidan oldin ogohlantirish",
					desc: "AI Dashcam bir vaqtning o'zida yo'lni (ADAS) va haydovchi holatini (DMS) kuzatadi — chalg'ish, charchoq yoki xavfli manyovrni sezgan zahoti signal beradi.",
				},
				{
					id: "protection",
					label: "Himoya",
					title: "Kecha-kunduz uzluksiz videokuzatuv",
					desc: "Ko'p kanalli MDVR 16 ta kameragacha ulash imkoniyatiga ega, tungi rejimda ham aniq tasvir beradi. Video oqimga istalgan vaqtda masofadan kirish mumkin.",
				},
				{
					id: "efficiency",
					label: "Samaradorlik",
					title: "Videoni boshqaruv qaroriga aylantirish",
					desc: "Wialon bilan integratsiya videoni GPS va datchiklar ma'lumotiga bog'laydi — bu haydash uslubini tahlil qilish va xodimlarni baholashni osonlashtiradi.",
				},
				{
					id: "wireless",
					label: "Moslashuvchanlik",
					title: "Simsiz kamera yechimlari",
					desc: "Kabel tortish qiyin bo'lgan obyektlar (yarim tirkamalar, qurilish texnikasi) uchun 2.4G/5.8G simsiz kameralar taklif qilinadi.",
				},
			],
		},
		integration: {
			title: "Kameradan olingan ma'lumot telematika bilan birlashadi",
			desc: "Video alohida arxivda yotib qolmasligi kerak — biz uni umumiy nazorat tizimiga ulaymiz:",
			bullets: [
				{
					title: "Wialon bilan integratsiya:",
					desc: "Video oqimi GPS koordinatalari va tezlik ma'lumotlariga bog'lanadi — bitta ekranda to'liq manzara ko'rinadi.",
				},
				{
					title: "Bulutli saqlash:",
					desc: "Muhim voqealar avtomatik ravishda bulutga yuklanadi va istalgan nuqtadan xavfsiz portal orqali ochiladi.",
				},
				{
					title: "Tezkor javob berish:",
					desc: "Signal yuborilgan hodisalar to'g'ridan-to'g'ri dispetcherlik markaziga yetkaziladi.",
				},
			],
		},
		benefits: {
			title: "Bu nimaga olib keladi",
			items: [
				{
					title: "3-6 oyda o'zini oqlashi mumkin",
					desc: "YTH, jarima va ta'mirlash xarajatlari kamayishi hisobiga.",
				},
				{
					title: "Xavfsizlik darajasi oshadi",
					desc: "Haydovchi, yo'lovchi va yuk bir vaqtning o'zida nazoratda bo'ladi.",
				},
				{
					title: "Xavf-xatarlar oldindan bartaraf etiladi",
					desc: "Avariyaviy vaziyat va qoidabuzarliklarning oldi proaktiv tarzda olinadi.",
				},
				{
					title: "Ishonchli dalillar bazasi shakllanadi",
					desc: "Bahsli vaziyatlarda videoyozuv eng kuchli dalil bo'lib xizmat qiladi.",
				},
				{
					title: "O'qitish jarayoni yaxshilanadi",
					desc: "Real video lavhalar orqali xodimlarning xatti-harakatini ko'rsatib, to'g'rilash mumkin.",
				},
				{
					title: "Tartib-intizom mustahkamlanadi",
					desc: "Shaffof nazorat borligini bilgan xodim ko'proq mas'uliyat bilan ishlaydi.",
				},
			],
		},
		steps: {
			title: "Joriy etish qanday bosqichlarda o'tadi",
			items: [
				{
					title: "1. Loyihalash",
					desc: "Qaysi zonalar nazorat qilinishi va necha hamda qanday kamera kerakligi aniqlanadi.",
				},
				{
					title: "2. O'rnatish",
					desc: "Uskuna kabellarni yashirib, professional tarzda o'rnatiladi.",
				},
				{
					title: "3. Sozlash va o'qitish",
					desc: "Monitoring platformasiga ulanadi, dispetcherlar tizimdan foydalanishni o'rganadi.",
				},
			],
		},
		faq: {
			title: "Ko'p beriladigan savollar",
			questions: [
				{
					q: "Kameralardagi videoni masofadan ko'rish mumkinmi?",
					a: "Ha, tizimlarimizning aksariyati 3G/4G/5G orqali real vaqtda video ko'rish va arxivdan yozuv olishni qo'llab-quvvatlaydi.",
				},
				{
					q: "Internet uzilib qolsa, video ma'lumot yo'qoladimi?",
					a: "Yo'q. Barcha MDVR va Dashcam qurilmalarida mahalliy xotira (HDD/SSD/SD-karta) bor, yozuv uzluksiz davom etadi. Aloqa tiklangach yozuvlar avtomatik ravishda yuklanadi.",
				},
				{
					q: "Bitta tizimga nechta kamera ulash mumkin?",
					a: "Bu tanlangan MDVR modeliga bog'liq — 1-2 tadan tortib 4, 8 yoki hatto 16 ta video kanalgacha ulash imkoniyati bor.",
				},
				{
					q: "Sun'iy intellekt charchoq yoki chalg'ishni qanday aniqlaydi?",
					a: "Algoritm haydovchining ko'zi, yuzi va bosh holatini tahlil qiladi — ko'zning yumilishi, telefondan foydalanish yoki chekish kabi holatlarni taniydi.",
				},
				{
					q: "Ob-havo sharoiti (issiq yoki sovuq) kameraga ta'sir qiladimi?",
					a: "Kameralarimiz O'zbekistonning ekstremal sharoitlarida ishlash uchun mo'ljallangan va namlik hamda changdan IP67/IP69K standarti darajasida himoyalangan.",
				},
				{
					q: "O'rnatish uchun maxsus mutaxassis kerakmi?",
					a: "Ha, ishonchli ishlashi uchun professional o'rnatish talab etiladi. Bu xizmatni O'zbekiston bo'ylab taqdim etamiz.",
				},
				{
					q: "Video ma'lumotdan haydovchilarni baholashda foydalanish mumkinmi?",
					a: "Ha, video yozuvlar haydash uslubini baholash va xodimlarni o'qitish dasturlari uchun qimmatli manba hisoblanadi.",
				},
				{
					q: "MDVR va oddiy avtomobil videoregistratorining farqi nima?",
					a: "Oddiy videoregistrator faqat yozib boradi va odatda bitta kamerani qo'llab-quvvatlaydi. MDVR esa bir nechta kamerani birlashtiradi, GPS va datchiklar bilan integratsiyalashadi hamda masofadan real vaqtda kuzatishga imkon beradi.",
				},
			],
		},
		cta: {
			label: "Loyihani muhokama qilishga tayyormisiz?",
			title: "Bugun shaxsiy <br /> taklifingizni oling",
			desc: "Ariza qoldiring va biz avtoparkingiz ko'lami hamda transport xususiyatlarini hisobga olgan holda tijorat taklifini tayyorlaymiz.",
			dept: "GPS24 Savdo bo'limi",
		},
	},
	en: {
		seo: {
			title: "Transport Video Monitoring: Full Visual Control of Fleet",
			description:
				"Professional MDVR and AI Dashcam systems to analyze driver behavior, prevent accidents, and secure cargo. 24/7 dispatcher eyes.",
		},
		hero: {
			breadcrumb: "Video Monitoring",
			title: "Transport Video Monitoring: Full Visual Control of Fleet",
			desc: "Professional MDVR and AI Dashcam systems to analyze driver behavior, prevent accidents, and secure cargo. 24/7 dispatcher eyes.",
			btn: "Get a consultation",
		},
		intro: {
			title: "Turning blind spots into full visibility and evidence",
			desc: "With growing safety and efficiency demands, video monitoring goes from optional to necessary. We offer a multi-level protection system:",
			bullets: [
				{
					title: "Physical level:",
					desc: "High-quality MDVR, AI Dashcam, wireless and wired cameras.",
				},
				{
					title: "Digital level:",
					desc: "Smart analytics (ADAS, DMS), cloud platforms, remote access.",
				},
				{
					title: "Operational level:",
					desc: "Integration with telematics (Wialon) and CRM systems for comprehensive control.",
				},
			],
		},
		tech: {
			title: "More than recording: MDVR, AI Dashcam & Multi-cameras",
			desc: 'No "one size fits all". We match hardware to machinery and tasks:',
			bullets: [
				{
					title: "Mobile DVR (MDVR):",
					desc: "Multi-channel recording (up to 16) with HDD/SSD, 4G, Wi-Fi. Perfect for buses and heavy gear.",
				},
				{
					title: "AI Dashcam:",
					desc: "Smart ADAS and DMS functions. Not only records but proactively warns the driver to prevent incidents.",
				},
				{
					title: "Complex Systems:",
					desc: "Dome, side, rear cameras with IR lighting for a true 360-degree view around vehicles.",
				},
			],
		},
		problems: {
			title: "Anatomy of risks: What does monitoring detect?",
			desc: "Cameras serve not just as post-factum evidence but as a strong preventative tool.",
			items: [
				{
					title: "Dangerous driving",
					desc: "Hard braking, speeding, tailgating. AI warns and records.",
				},
				{
					title: "Driver fatigue",
					desc: "Phone usage, smoking, eyes closing. DMS sends alerts immediately.",
				},
				{
					title: "Misuse",
					desc: "Following unauthorized routes or personal driving with proof.",
				},
				{
					title: "Theft & Vandalism",
					desc: "Cargo break-ins or vehicle damages. Real-time footage on alarm.",
				},
				{
					title: "Disputes",
					desc: "Accidents or conflicts. Undeniable video proof in your favor.",
				},
				{
					title: "Cargo manipulation",
					desc: "Improper loading or unloading. Total cargo hold surveillance.",
				},
			],
		},
		tabs: {
			title: "Intelligent control of your fleet",
			prefix: "Solution",
			ready: "Ready for deployment",
			items: [
				{
					id: "safety",
					label: "Safety",
					title: "ADAS & DMS: Incident Prevention",
					desc: "AI Dashcam watches the road (ADAS) and driver (DMS). Warnings for frontal crash, lane departure, fatigue, or phone usage.",
				},
				{
					id: "protection",
					label: "Protection",
					title: "24/7 Video Surveillance",
					desc: "Multi-channel MDVRs up to 16 cameras for a complete view. Night-vision included.",
				},
				{
					id: "efficiency",
					label: "Efficiency",
					title: "Video-based Analytics",
					desc: "Integration with Wialon links video to GPS info for deep driver style analysis.",
				},
				{
					id: "wireless",
					label: "Flexibility",
					title: "Wireless Solutions",
					desc: "2.4G/5.8G cameras when cabling is difficult (e.g., trailers, cranes).",
				},
			],
		},
		integration: {
			title: "Unified Platform: Telematics Integration",
			desc: "Camera footage must not be isolated. We close the control loop:",
			bullets: [
				{
					title: "Wialon Integration:",
					desc: "Video feeds attach to GPS tracks and speed/events logic.",
				},
				{
					title: "Cloud Storage:",
					desc: "Auto-uploads of key events to the cloud. Access via web.",
				},
				{
					title: "Quick Response:",
					desc: "Direct alarm routing to dispatchers during critical moments.",
				},
			],
		},
		benefits: {
			title: "Our Advantages",
			items: [
				{
					title: "3-6 months ROI",
					desc: "Reduced costs for accidents, fines, and insurance.",
				},
				{
					title: "Enhanced Safety",
					desc: "Active protection for drivers and cargo.",
				},
				{
					title: "Risk Mitigation",
					desc: "Proactive prevention of violations.",
				},
				{
					title: "Evidence Base",
					desc: "Undeniable video data for any disputes.",
				},
				{
					title: "Training Optimizations",
					desc: "Real footage used for behavioral correction.",
				},
				{
					title: "Discipline",
					desc: "Increased staff responsibility via transparent control.",
				},
			],
		},
		steps: {
			title: "Implementation Stages",
			items: [
				{ title: "Projecting", desc: "Defining control zones and MDVR types." },
				{
					title: "Installation",
					desc: "Professional mounting with hidden cable routing.",
				},
				{
					title: "Cloud Setup",
					desc: "Platform linking and dispatcher training.",
				},
			],
		},
		faq: {
			title: "Popular Questions",
			questions: [
				{
					q: "Can I view cameras remotely?",
					a: "Yes, our MDVRs support 3G/4G/5G for live streams and remote archive retrieval.",
				},
				{
					q: "What happens if there's no internet?",
					a: "Systems feature local storage (HDD/SSD). Recording continues and uploads once coverage returns.",
				},
				{
					q: "How many cameras can be attached?",
					a: "From 1-2 for dashcams up to 16 for heavy MDVRs.",
				},
				{
					q: "How does AI detect fatigue?",
					a: "Algorithms analyze face, eyes, and posture. It knows if the driver closes eyes, yawns, or uses a phone.",
				},
				{
					q: "Do weather conditions affect cameras?",
					a: "Our equipment operates in extreme temperatures and is IP67/IP69K certified.",
				},
				{
					q: "Is special installation required?",
					a: "Yes, professional installation is needed to ensure longevity and covert cabling.",
				},
				{
					q: "Can we rate drivers using data?",
					a: "Absolutely. Footages perfectly complement driver rating systems and training materials.",
				},
			],
		},
		cta: {
			label: "Ready to discuss your project?",
			title: "Get a personalized <br /> offer today",
			desc: "Leave a request and we will prepare a dedicated commercial proposal based on your fleet size.",
			dept: "GPS24 Sales Dept",
		},
	},
} as Record<Locale, any>;
