// src/i18n/content/wialon.ts
// Посадочная страница под кластер запросов «wialon» (GSC: ~7,7 тыс. показов/16 мес,
// ранее приземлялись на общий хаб /programmy/ и легаси-редиректы).
// Факты только из репозитория: статус партнёра Gurtam и охват Wialon — со страницы
// партнёров (src/i18n/content/partners.ts). Цен и клиентских цифр здесь нет намеренно.
import type { Locale, PageKey } from "../types";

export interface WialonFeature {
	title: string;
	desc: string;
}

export interface WialonEdition {
	name: string;
	tagline: string;
	desc: string;
	points: string[];
}

export interface WialonApp {
	key: PageKey;
	desc: string;
}

export interface WialonContent {
	seoTitle: string;
	seoDesc: string;
	kicker: string;
	heroTitle: string;
	heroDesc: string;
	heroCta: string;
	partnerNote: string;
	introTitle: string;
	intro: string;
	featuresTitle: string;
	featuresDesc: string;
	features: WialonFeature[];
	editionsTitle: string;
	editionsDesc: string;
	editions: WialonEdition[];
	appsTitle: string;
	appsDesc: string;
	apps: WialonApp[];
	appsMore: string;
	faqTitle: string;
	faqs: { question: string; answer: string }[];
	ctaLabel: string;
	ctaTitle: string;
	ctaDesc: string;
}

export const wialonContent: Record<Locale, WialonContent> = {
	ru: {
		seoTitle:
			"Wialon в Узбекистане — система GPS-мониторинга транспорта | GPS24.UZ",
		seoDesc:
			"Wialon — платформа GPS-мониторинга транспорта: подключение, настройка и поддержка в Узбекистане. Wialon Hosting и Wialon Local, приложения Hecterra, Nimbus, Fleetrun. GPS24 — партнёр Gurtam.",
		kicker: "Платформа мониторинга",
		heroTitle: "Wialon в Узбекистане",
		heroDesc:
			"Wialon — платформа для GPS-мониторинга транспорта и техники, на которой работают наши клиенты в Ташкенте и по всему Узбекистану. GPS24 подключает, настраивает и сопровождает систему: от установки оборудования до отчётов, которыми пользуется ваш диспетчер.",
		heroCta: "Получить доступ к Wialon",
		partnerNote: "GPS24 — партнёр Gurtam, разработчика Wialon",
		introTitle: "Что такое Wialon",
		intro:
			"Wialon — разработка компании Gurtam, одна из самых распространённых в мире телематических платформ: она используется в 150 странах. Это не «программа для просмотра точек на карте», а полноценная система управления автопарком: платформа принимает данные с GPS-трекеров и датчиков, хранит историю, считает отчёты и отправляет уведомления о событиях.\n\nGPS24 работает с Wialon как партнёр Gurtam в Узбекистане: мы подбираем и устанавливаем оборудование, подключаем объекты к платформе, настраиваем датчики, отчёты и права доступа, а затем сопровождаем систему — чтобы данные, на которые вы опираетесь в решениях, были достоверными.",
		featuresTitle: "Что вы получаете в Wialon",
		featuresDesc:
			"Возможности, которые мы настраиваем под задачи вашего парка.",
		features: [
			{
				title: "Онлайн-мониторинг и история",
				desc: "Положение техники в реальном времени и треки за любой период — с адресами, скоростью и остановками.",
			},
			{
				title: "Контроль топлива",
				desc: "Заправки, сливы и фактический расход по данным датчиков уровня топлива или CAN-шины.",
			},
			{
				title: "Отчёты и аналитика",
				desc: "Готовые и настраиваемые отчёты: пробег, моточасы, простои, нарушения, работа механизмов.",
			},
			{
				title: "Геозоны и уведомления",
				desc: "Оповещения о въезде и выезде, отклонении от маршрута, превышении скорости и других событиях.",
			},
			{
				title: "Датчики и телеметрия",
				desc: "Температура, открытие дверей, нагрузка на ось, наклон кузова, работа навесного оборудования.",
			},
			{
				title: "Мобильный доступ",
				desc: "Просмотр парка со смартфона — руководителю не нужен компьютер, чтобы видеть ситуацию.",
			},
			{
				title: "Интеграции и API",
				desc: "Обмен данными с учётными системами — от путевых листов до передачи данных в 1С и ERP.",
			},
			{
				title: "Разграничение доступа",
				desc: "Отдельные учётные записи для диспетчеров, механиков и руководителей — каждый видит своё.",
			},
		],
		editionsTitle: "Wialon Hosting и Wialon Local",
		editionsDesc:
			"Платформа существует в двух вариантах — облачном и серверном. Выбор зависит от требований к размещению данных.",
		editions: [
			{
				name: "Wialon Hosting",
				tagline: "Облачный вариант",
				desc: "Платформа развёрнута в облаке: вам не нужны свои серверы и системные администраторы — достаточно браузера или мобильного приложения.",
				points: [
					"Быстрый старт без своей инфраструктуры",
					"Обновления платформы на стороне разработчика",
					"Подходит парку любого размера",
				],
			},
			{
				name: "Wialon Local",
				tagline: "Серверный вариант",
				desc: "Платформа устанавливается на собственный сервер организации. Вариант для тех, у кого есть требования к хранению данных внутри своей инфраструктуры.",
				points: [
					"Данные остаются на вашем сервере",
					"Контроль над обновлениями и доступом",
					"Востребован в госструктурах и крупных парках",
				],
			},
		],
		appsTitle: "Приложения на базе Wialon",
		appsDesc:
			"Отраслевые решения, которые расширяют платформу под конкретные задачи — мы настраиваем их вместе с базовым мониторингом.",
		apps: [
			{
				key: "software_hecterra",
				desc: "Учёт полевых работ в агробизнесе: обработанная площадь, культуры, техника.",
			},
			{
				key: "software_nimbus",
				desc: "Пассажирские перевозки: расписания, маршруты, контроль выполнения рейсов.",
			},
			{
				key: "software_fleetrun",
				desc: "Техобслуживание парка: интервалы ТО, напоминания, история работ и затрат.",
			},
			{
				key: "software_eco_driving",
				desc: "Контроль качества вождения: оценка стиля езды и рейтинг водителей.",
			},
			{
				key: "software_fuel_management",
				desc: "Углублённый контроль топлива и газа: графики, отклонения, аналитика заправок.",
			},
			{
				key: "software_wiatag",
				desc: "Мобильный трекер: отслеживание сотрудников и курьеров без установки оборудования.",
			},
		],
		appsMore: "Все программы",
		faqTitle: "Частые вопросы о Wialon",
		faqs: [
			{
				question:
					"Чем Wialon отличается от бесплатных приложений для слежения?",
				answer:
					"Wialon работает с промышленными GPS-трекерами и датчиками, хранит историю за длительный период и считает отчёты, на которые можно опираться в учёте — пробег, моточасы, расход топлива, нарушения. Бесплатные приложения показывают положение на карте, но не дают проверяемых данных для бухгалтерии и контроля.",
			},
			{
				question: "Нужно ли покупать оборудование отдельно?",
				answer:
					"Да, платформе нужны GPS-трекеры и, при необходимости, датчики — уровня топлива, температуры, открытия дверей. Мы подбираем оборудование под тип техники и задачи и устанавливаем его; каталог — в разделе оборудования.",
			},
			{
				question: "Что выбрать — Wialon Hosting или Wialon Local?",
				answer:
					"Если нет требований к размещению данных на собственных серверах, обычно выбирают облачный Wialon Hosting — он быстрее запускается и не требует своей инфраструктуры. Wialon Local нужен там, где данные должны храниться внутри организации. Мы поможем определиться по вашим требованиям.",
			},
			{
				question: "Можно ли интегрировать Wialon с 1С или нашей ERP?",
				answer:
					"Да, у платформы есть API для обмена данными с учётными системами. Мы настраиваем передачу данных — например, для автоматического заполнения путевых листов и учёта топлива.",
			},
			{
				question: "Кто обучает сотрудников работе с системой?",
				answer:
					"Мы. После подключения проводим обучение диспетчеров и ответственных сотрудников, настраиваем нужные отчёты и остаёмся на поддержке.",
			},
		],
		ctaLabel: "Готовы обсудить проект?",
		ctaTitle: "Подключить Wialon для вашего парка",
		ctaDesc:
			"Оставьте заявку — покажем систему на демо-доступе, подберём оборудование под ваш транспорт и рассчитаем решение под задачи парка.",
	},

	uz: {
		seoTitle:
			"O'zbekistonda Wialon — transport GPS-monitoringi tizimi | GPS24.UZ",
		seoDesc:
			"Wialon — transport GPS-monitoringi platformasi: O'zbekistonda ulash, sozlash va qo'llab-quvvatlash. Wialon Hosting va Wialon Local, Hecterra, Nimbus, Fleetrun ilovalari. GPS24 — Gurtam hamkori.",
		kicker: "Monitoring platformasi",
		heroTitle: "O'zbekistonda Wialon",
		heroDesc:
			"Wialon — transport va texnikani GPS-monitoring qilish platformasi bo'lib, Toshkentda va butun O'zbekistonda mijozlarimiz aynan shu tizimda ishlaydi. GPS24 uni ulaydi, sozlaydi va qo'llab-quvvatlaydi: uskuna o'rnatishdan dispetcheringiz foydalanadigan hisobotlargacha.",
		heroCta: "Wialon'ga kirish olish",
		partnerNote: "GPS24 — Wialon ishlab chiquvchisi Gurtam hamkori",
		introTitle: "Wialon nima",
		intro:
			"Wialon — Gurtam kompaniyasining mahsuloti, dunyodagi eng keng tarqalgan telematik platformalardan biri: u 150 davlatda qo'llaniladi. Bu shunchaki «xaritadagi nuqtalarni ko'rish dasturi» emas, balki to'liq avtoparkni boshqarish tizimi: platforma GPS-trekerlar va datchiklardan ma'lumot qabul qiladi, tarixni saqlaydi, hisobotlarni hisoblaydi va hodisalar haqida xabar yuboradi.\n\nGPS24 Wialon bilan O'zbekistonda Gurtam hamkori sifatida ishlaydi: uskunani tanlab o'rnatamiz, obyektlarni platformaga ulaymiz, datchiklar, hisobotlar va kirish huquqlarini sozlaymiz, so'ngra tizimni qo'llab-quvvatlaymiz — qarorlaringiz asosidagi ma'lumotlar ishonchli bo'lishi uchun.",
		featuresTitle: "Wialon'da nima olasiz",
		featuresDesc: "Parkingiz vazifalariga moslab sozlaydigan imkoniyatlar.",
		features: [
			{
				title: "Onlayn monitoring va tarix",
				desc: "Texnikaning real vaqtdagi joylashuvi va istalgan davr uchun treklar — manzillar, tezlik va to'xtashlar bilan.",
			},
			{
				title: "Yoqilg'i nazorati",
				desc: "Quyilishlar, to'kishlar va haqiqiy sarf — yoqilg'i sathi datchiklari yoki CAN-shina ma'lumotlari bo'yicha.",
			},
			{
				title: "Hisobotlar va tahlil",
				desc: "Tayyor va moslashtiriladigan hisobotlar: yurgan yo'l, motor-soatlar, bo'sh turish, qoidabuzarliklar, mexanizmlar ishi.",
			},
			{
				title: "Geozonalar va bildirishnomalar",
				desc: "Kirish va chiqish, yo'nalishdan chetlash, tezlikni oshirish va boshqa hodisalar haqida ogohlantirishlar.",
			},
			{
				title: "Datchiklar va telemetriya",
				desc: "Harorat, eshik ochilishi, o'q yuklamasi, kuzov qiyaligi, osma uskunalar ishi.",
			},
			{
				title: "Mobil kirish",
				desc: "Parkni smartfondan ko'rish — rahbarga vaziyatni ko'rish uchun kompyuter kerak emas.",
			},
			{
				title: "Integratsiyalar va API",
				desc: "Hisob tizimlari bilan ma'lumot almashish — yo'l varaqalaridan 1C va ERP'ga ma'lumot uzatishgacha.",
			},
			{
				title: "Kirish huquqlarini taqsimlash",
				desc: "Dispetcherlar, mexaniklar va rahbarlar uchun alohida hisoblar — har biri o'zining ma'lumotini ko'radi.",
			},
		],
		editionsTitle: "Wialon Hosting va Wialon Local",
		editionsDesc:
			"Platforma ikki variantda mavjud — bulutli va serverli. Tanlov ma'lumotlarni joylashtirish talablariga bog'liq.",
		editions: [
			{
				name: "Wialon Hosting",
				tagline: "Bulutli variant",
				desc: "Platforma bulutda joylashtirilgan: sizga o'z serverlaringiz va tizim administratorlari kerak emas — brauzer yoki mobil ilova yetarli.",
				points: [
					"O'z infratuzilmasisiz tez start",
					"Platforma yangilanishlari ishlab chiquvchi tomonida",
					"Har qanday hajmdagi parkka mos",
				],
			},
			{
				name: "Wialon Local",
				tagline: "Serverli variant",
				desc: "Platforma tashkilotning o'z serveriga o'rnatiladi. Ma'lumotlar o'z infratuzilmasi ichida saqlanishi talab qilinadigan holatlar uchun.",
				points: [
					"Ma'lumotlar sizning serveringizda qoladi",
					"Yangilanishlar va kirish ustidan nazorat",
					"Davlat tuzilmalari va yirik parklarda talab qilinadi",
				],
			},
		],
		appsTitle: "Wialon asosidagi ilovalar",
		appsDesc:
			"Platformani aniq vazifalar uchun kengaytiruvchi tarmoq yechimlari — ularni asosiy monitoring bilan birga sozlaymiz.",
		apps: [
			{
				key: "software_hecterra",
				desc: "Agrobiznesda dala ishlari hisobi: ishlangan maydon, ekinlar, texnika.",
			},
			{
				key: "software_nimbus",
				desc: "Yo'lovchi tashish: jadvallar, yo'nalishlar, reyslar bajarilishini nazorat qilish.",
			},
			{
				key: "software_fleetrun",
				desc: "Parkka texnik xizmat: TX intervallari, eslatmalar, ishlar va xarajatlar tarixi.",
			},
			{
				key: "software_eco_driving",
				desc: "Haydash uslubini nazorat qilish: haydash sifatini baholash va haydovchilar reytingi.",
			},
			{
				key: "software_fuel_management",
				desc: "Yoqilg'i va gazni chuqur nazorat qilish: grafiklar, chetlashishlar, quyilish tahlili.",
			},
			{
				key: "software_wiatag",
				desc: "Mobil treker: uskuna o'rnatmasdan xodimlar va kuryerlarni kuzatish.",
			},
		],
		appsMore: "Barcha dasturlar",
		faqTitle: "Wialon haqida ko'p beriladigan savollar",
		faqs: [
			{
				question: "Wialon bepul kuzatuv ilovalaridan nimasi bilan farq qiladi?",
				answer:
					"Wialon sanoat GPS-trekerlari va datchiklari bilan ishlaydi, uzoq davr tarixini saqlaydi va hisobga tayanish mumkin bo'lgan hisobotlarni hisoblaydi — yurgan yo'l, motor-soatlar, yoqilg'i sarfi, qoidabuzarliklar. Bepul ilovalar xaritada joylashuvni ko'rsatadi, lekin buxgalteriya va nazorat uchun tekshiriladigan ma'lumot bermaydi.",
			},
			{
				question: "Uskunani alohida sotib olish kerakmi?",
				answer:
					"Ha, platformaga GPS-trekerlar va zarur bo'lganda datchiklar — yoqilg'i sathi, harorat, eshik ochilishi — kerak. Biz texnika turi va vazifalarga qarab uskunani tanlaymiz va o'rnatamiz; katalog uskunalar bo'limida.",
			},
			{
				question: "Wialon Hosting yoki Wialon Local — nimani tanlash kerak?",
				answer:
					"Agar ma'lumotlarni o'z serverlarida saqlash talabi bo'lmasa, odatda bulutli Wialon Hosting tanlanadi — u tezroq ishga tushadi va o'z infratuzilmasini talab qilmaydi. Wialon Local ma'lumotlar tashkilot ichida saqlanishi kerak bo'lgan joylarda zarur. Talablaringizga qarab tanlashda yordam beramiz.",
			},
			{
				question:
					"Wialon'ni 1C yoki bizning ERP bilan integratsiya qilish mumkinmi?",
				answer:
					"Ha, platformada hisob tizimlari bilan ma'lumot almashish uchun API mavjud. Biz ma'lumot uzatishni sozlaymiz — masalan, yo'l varaqalarini avtomatik to'ldirish va yoqilg'i hisobi uchun.",
			},
			{
				question: "Xodimlarni tizimda ishlashga kim o'qitadi?",
				answer:
					"Biz. Ulagandan so'ng dispetcherlar va mas'ul xodimlarni o'qitamiz, kerakli hisobotlarni sozlaymiz va qo'llab-quvvatlashda qolamiz.",
			},
		],
		ctaLabel: "Loyihani muhokama qilishga tayyormisiz?",
		ctaTitle: "Parkingiz uchun Wialon'ni ulash",
		ctaDesc:
			"So'rov qoldiring — tizimni demo-kirishda ko'rsatamiz, transportingizga uskuna tanlaymiz va park vazifalari uchun yechimni hisoblaymiz.",
	},

	en: {
		seoTitle: "Wialon in Uzbekistan — GPS Fleet Monitoring Platform | GPS24.UZ",
		seoDesc:
			"Wialon — GPS fleet monitoring platform: setup, configuration and support in Uzbekistan. Wialon Hosting and Wialon Local, Hecterra, Nimbus, Fleetrun apps. GPS24 is a Gurtam partner.",
		kicker: "Monitoring platform",
		heroTitle: "Wialon in Uzbekistan",
		heroDesc:
			"Wialon is the GPS monitoring platform our clients in Tashkent and across Uzbekistan run their fleets on. GPS24 connects, configures and supports it — from installing the hardware to the reports your dispatcher works with every day.",
		heroCta: "Get access to Wialon",
		partnerNote: "GPS24 is a partner of Gurtam, the developer of Wialon",
		introTitle: "What Wialon is",
		intro:
			"Wialon is built by Gurtam and is one of the world's most widely deployed telematics platforms — used in 150 countries. It is not merely a map with dots: it is a full fleet management system that ingests data from GPS trackers and sensors, stores history, computes reports and sends event notifications.\n\nGPS24 works with Wialon as a Gurtam partner in Uzbekistan: we select and install the hardware, connect units to the platform, configure sensors, reports and access rights, and then support the system — so the data behind your decisions stays reliable.",
		featuresTitle: "What you get in Wialon",
		featuresDesc: "Capabilities we configure around your fleet's tasks.",
		features: [
			{
				title: "Live monitoring and history",
				desc: "Real-time positions and tracks for any period — with addresses, speed and stops.",
			},
			{
				title: "Fuel control",
				desc: "Refuelings, drains and actual consumption from fuel level sensors or the CAN bus.",
			},
			{
				title: "Reports and analytics",
				desc: "Ready-made and custom reports: mileage, engine hours, idling, violations, mechanism operation.",
			},
			{
				title: "Geofences and notifications",
				desc: "Alerts on entry and exit, route deviation, speeding and other events.",
			},
			{
				title: "Sensors and telemetry",
				desc: "Temperature, door opening, axle load, body tilt, implement operation.",
			},
			{
				title: "Mobile access",
				desc: "See the fleet from a phone — a manager doesn't need a desktop to know what's happening.",
			},
			{
				title: "Integrations and API",
				desc: "Data exchange with accounting systems — from waybills to feeding data into 1C and ERP.",
			},
			{
				title: "Access separation",
				desc: "Separate accounts for dispatchers, mechanics and managers — each sees their own scope.",
			},
		],
		editionsTitle: "Wialon Hosting and Wialon Local",
		editionsDesc:
			"The platform comes in two editions — cloud and on-premise. The choice depends on your data hosting requirements.",
		editions: [
			{
				name: "Wialon Hosting",
				tagline: "Cloud edition",
				desc: "The platform runs in the cloud: no servers or sysadmins on your side — a browser or the mobile app is enough.",
				points: [
					"Fast start without your own infrastructure",
					"Platform updates handled by the developer",
					"Suits a fleet of any size",
				],
			},
			{
				name: "Wialon Local",
				tagline: "On-premise edition",
				desc: "The platform is installed on the organization's own server — for cases where data must stay inside your own infrastructure.",
				points: [
					"Data stays on your server",
					"Control over updates and access",
					"Common in government bodies and large fleets",
				],
			},
		],
		appsTitle: "Applications built on Wialon",
		appsDesc:
			"Industry solutions that extend the platform for specific tasks — we configure them alongside core monitoring.",
		apps: [
			{
				key: "software_hecterra",
				desc: "Field work accounting for agribusiness: treated area, crops, machinery.",
			},
			{
				key: "software_nimbus",
				desc: "Passenger transport: schedules, routes, trip execution control.",
			},
			{
				key: "software_fleetrun",
				desc: "Fleet maintenance: service intervals, reminders, work and cost history.",
			},
			{
				key: "software_eco_driving",
				desc: "Driver behaviour monitoring: driving style scoring and driver ratings.",
			},
			{
				key: "software_fuel_management",
				desc: "In-depth fuel and gas control: charts, deviations, refueling analytics.",
			},
			{
				key: "software_wiatag",
				desc: "Mobile tracker: track staff and couriers without installing hardware.",
			},
		],
		appsMore: "All software",
		faqTitle: "Frequently asked questions about Wialon",
		faqs: [
			{
				question: "How is Wialon different from free tracking apps?",
				answer:
					"Wialon works with industrial GPS trackers and sensors, keeps long-term history and computes reports you can rely on for accounting — mileage, engine hours, fuel consumption, violations. Free apps show a position on a map but don't produce verifiable data for bookkeeping and control.",
			},
			{
				question: "Do I need to buy hardware separately?",
				answer:
					"Yes — the platform needs GPS trackers and, where required, sensors for fuel level, temperature or door opening. We select hardware for your vehicle types and tasks and install it; see the equipment section for the catalogue.",
			},
			{
				question: "Wialon Hosting or Wialon Local — which should I choose?",
				answer:
					"Without specific data-hosting requirements, most choose cloud Wialon Hosting — it starts faster and needs no infrastructure of your own. Wialon Local is for cases where data must remain inside the organization. We'll help you decide based on your requirements.",
			},
			{
				question: "Can Wialon be integrated with 1C or our ERP?",
				answer:
					"Yes, the platform provides an API for exchanging data with accounting systems. We set up the data flow — for example, to fill waybills and account for fuel automatically.",
			},
			{
				question: "Who trains our staff to use the system?",
				answer:
					"We do. After connecting, we train dispatchers and responsible staff, configure the reports you need and stay on support.",
			},
		],
		ctaLabel: "Ready to discuss the project?",
		ctaTitle: "Set up Wialon for your fleet",
		ctaDesc:
			"Leave a request — we'll show the system on a demo account, select hardware for your vehicles and scope a solution for your fleet.",
	},
};
