import type { Locale } from "../../types";

export const fmc920 = {
	ru: {
		seo: {
			title: "Teltonika 920 Серия: Бестселлеры для легкого транспорта",
			description:
				"Самые популярные GPS-трекеры в Узбекистане теперь с поддержкой 4G. Выбирайте легендарную надежность FMB920 (2G) или скоростную передачу данных FMC920 (4G).",
		},
		hero: {
			title:
				'Teltonika 920 Серия:<br /><span class="text-[#008744]">Бестселлеры для легкого транспорта</span>',
			desc: "Самые популярные GPS-трекеры в Узбекистане теперь с поддержкой 4G. Выбирайте легендарную надежность FMB920 (2G) или скоростную передачу данных FMC920 (4G). Компактность, блокировка двигателя и европейское качество для такси, проката и личных авто.",
			btn: "Заказать трекер",
			label: "Teltonika 920 Series",
		},
		intro: {
			title: "«Автомат Калашникова» в мире телематики",
			p1: "Серия 920 — это стандарт надежности. Компактный корпус (размером со спичечный коробок) позволяет спрятать трекер в любом месте автомобиля: под панелью, в стойке или багажнике.",
			p2: "Это идеальное решение типа «установил и забыл» для Chevrolet Cobalt, Gentra, Damas и Labo.",
		},
		fuelControl: {
			title: "Зачем переплачивать за 4G (FMC920)?",
			desc: "В Узбекистане сети развиваются стремительно. Модель FMC920 гарантирует, что ваше оборудование не устареет через 5 лет.",
			items: [
				{
					icon: "Zap",
					iconColor: "text-emerald-600",
					iconBg: "bg-emerald-100",
					title: "Мгновенная блокировка",
					desc: "Команда на остановку двигателя через 4G проходит за доли секунды (критично при угоне).",
				},
				{
					icon: "Globe",
					iconColor: "text-blue-600",
					iconBg: "bg-blue-100",
					title: "Покрытие",
					desc: "Стабильная связь в горах и удаленных районах, где операторы ставят приоритет на LTE.",
				},
			],
		},
		problems: {
			title: "Защита бизнеса «Аренда с выкупом»",
			desc: "Владельцы таксопарков и инвесторы сталкиваются с рисками неплатежей и угонов. Серия 920 решает эти боли:",
			items: [
				{
					icon: "Zap",
					iconColor: "text-amber-500",
					iconBg: "bg-amber-50",
					title: "Неоплата «плана»",
					desc: "Арендатор не перевел деньги? Вы глушите машину с телефона через приложение. Запуск невозможен без вашей команды.",
				},
				{
					icon: "AlertTriangle",
					iconColor: "text-red-500",
					iconBg: "bg-red-50",
					title: "Попытка угона",
					desc: "Встроенный акселерометр фиксирует буксировку или эвакуацию заглушенной машины и посылает сигнал тревоги.",
				},
				{
					icon: "Battery",
					iconColor: "text-orange-500",
					iconBg: "bg-orange-50",
					title: "Отключение питания",
					desc: "Если водитель скинет клеммы аккумулятора, трекер мгновенно пришлет тревогу и продолжит работать от встроенной батареи.",
				},
				{
					icon: "Globe",
					iconColor: "text-blue-500",
					iconBg: "bg-blue-50",
					title: "«Левые» рейсы",
					desc: "Геозоны контролируют выезд такси за пределы Ташкента или области, формируя автоматические отчеты.",
				},
			],
		},
		features: {
			title: "Функционал серии 920",
			label: "Функция",
			items: [
				{
					id: "do",
					label: "Блокировка (DO)",
					title: "Дистанционная остановка",
					desc: "Управляемый цифровой выход для реле блокировки (бензонасос/зажигание). Безопасный алгоритм остановки авто при снижении скорости.",
				},
				{
					id: "ble",
					label: "Bluetooth 4.0",
					title: "Беспроводные датчики",
					desc: "Обе модели поддерживают подключение до 4-х BLE-датчиков: температуры (для рефрижераторов Labo), влажности или меток идентификации водителя.",
				},
				{
					id: "eco",
					label: "Эко-вождение",
					title: "Бережем подвеску",
					desc: "Детекция резких разгонов, торможений и поворотов. Помогает выявить водителей, которые «убивают» ходовую часть на ямах.",
				},
				{
					id: "blackbox",
					label: "Черный ящик",
					title: "Память событий",
					desc: "При потере сети трекер пишет маршрут во внутреннюю память (до 128 МБ). История поездок не потеряется даже в туннеле.",
				},
			],
		},
		evBlock: {
			title: "Скрытый монтаж и энергосбережение",
			desc: "Благодаря миниатюрным размерам и режиму Ultra Deep Sleep (потребление менее 2 мА), трекеры 920 серии не разряжают АКБ даже при долгой стоянке.",
			badge: "Минимальное потребление",
			cardTitle: "Универсальное питание",
			cardDesc:
				"Работает от 6В до 30В — подходит для мопедов, легковых авто и грузовиков.",
			stats: [
				{ title: "2 мА", desc: "Спящий режим." },
				{ title: "128 МБ", desc: "Флэш-память." },
			],
		},
		advantages: {
			title: "Преимущества серии 920",
			items: [
				{
					title: "Европейское качество",
					desc: "Сделано в Литве, гарантия 2 года.",
				},
				{ title: "Выбор связи", desc: "Бюджетный 2G или Скоростной 4G/LTE." },
				{
					title: "Резервное питание",
					desc: "Встроенный Li-Ion аккумулятор 170 мАч.",
				},
				{
					title: "Универсальность",
					desc: "Для любого транспорта: от скутера до фуры.",
				},
			],
		},
		faq: {
			title: "Вопросы и ответы",
			items: [
				{
					q: "В чем главная разница между FMB920 и FMC920?",
					a: "Только в модеме связи. FMB — 2G, FMC — 4G (LTE). Функционал и корпус одинаковые.",
				},
				{
					q: "Подойдет ли этот трекер на грузовик Isuzu?",
					a: "Да. Оба трекера имеют защиту от перенапряжения и работают в диапазоне 6-30 Вольт.",
				},
				{
					q: "Можно ли подключить датчик топлива (ДУТ)?",
					a: "Нет. В серии 920 нет цифровых интерфейсов для ДУТ. Для контроля топлива рекомендуем Teltonika FMC130.",
				},
				{
					q: "Сложно ли установить блокировку двигателя?",
					a: "Мы рекомендуем делать это в нашем сервисе, чтобы не вызвать ошибок «Check Engine».",
				},
				{
					q: "Что будет, если в районе нет 4G?",
					a: "Трекер FMC920 автоматически переключится на сеть 2G. Вы не потеряете связь.",
				},
				{
					q: "Есть ли микрофон для прослушки?",
					a: "В базовой версии нет. Но можно подключить Bluetooth-гарнитуру.",
				},
			],
		},
		cta: {
			label: "Обсудим проект?",
			title: "Заказать Teltonika 920 Series",
			desc: "Оставьте заявку, и наши специалисты подберут оптимальный тарифный план и договрятся о времени установки трекера.",
			dept: "Отдел продаж",
		},
	},
	uz: {
		seo: {
			title: "Teltonika FMB920 / FMC920 — taksi va ijara uchun GPS-treker",
			description:
				"920 seriyasi qanday tanlanadi: FMB920 (2G, arzon) yoki FMC920 (4G, tezkor blokirovka). Taksoparklar, ijara avtomobillari va shaxsiy transport uchun sharh.",
		},
		hero: {
			title:
				'Teltonika 920 seriyasi:<br /><span class="text-[#008744]">Yengil transport uchun bestsellerlar</span>',
			desc: "Ikkita model — bitta vazifa: kichik, ishonchli va oson yashiriladigan treker. FMB920 aloqa uchun 2G tarmog'idan foydalanadi va byudjetga mos keladi, FMC920 esa 4G orqali dvigatelni deyarli bir zumda bloklaydi. Taksi, ijara va shaxsiy avtomobillar uchun mashhur tanlov.",
			btn: "Treker buyurtma berish",
			label: "Teltonika 920 Series",
		},
		intro: {
			title: "Nega bu seriya shu qadar ommalashgan",
			p1: "920 seriyasining mashhurligi tasodifiy emas: korpus gugurt qutisidek kichik, shu sababli uni panel ostiga, stoykaga yoki bagaj bo'shlig'iga ko'zga tashlanmaydigan qilib joylashtirish mumkin. Kattaroq trekerlar sig'maydigan joylarda ham muammosiz o'rnatiladi.",
			p2: "Chevrolet Cobalt, Gentra, Damas va Labo egalari uchun bu «o'rnatdim va unutdim» tamoyilida ishlaydigan yechim — qo'shimcha sozlash yoki texnik xizmatga muhtoj emas.",
		},
		fuelControl: {
			title: "FMB920 va FMC920: qaysi birini tanlash kerak?",
			desc: "Ikkala model ham bir xil korpus va funksiyalarga ega, farqi faqat aloqa modulida — lekin bu farq amaliyotda sezilarli bo'lishi mumkin.",
			items: [
				{
					icon: "Zap",
					iconColor: "text-emerald-600",
					iconBg: "bg-emerald-100",
					title: "FMC920: bir zumda blokirovka",
					desc: "Dvigatelni to'xtatish buyrug'i 4G orqali soniyaning ulushida yetib boradi — bu o'g'irlik yoki ijara shartlarini buzish holatlarida muhim ahamiyatga ega.",
				},
				{
					icon: "Globe",
					iconColor: "text-blue-600",
					iconBg: "bg-blue-100",
					title: "Qamrov masalasi",
					desc: "Operatorlar 2G tarmog'ini asta-sekin qisqartirib, resurslarni 4G/LTE ga yo'naltirmoqda. Chekka hududlarda ishlaydigan avtoparklar uchun bu FMC920 foydasiga hal qiluvchi omil bo'lishi mumkin.",
				},
			],
		},
		problems: {
			title: "«Ijaraga berish» biznesidagi tipik xavflar",
			desc: "Taksopark egalari va investorlar ko'pincha bir xil muammolarga duch kelishadi — to'lov qilinmasligi, o'g'irlik yoki texnikadan noto'g'ri foydalanish. 920 seriyasi aynan shularni nazorat qilish uchun mo'ljallangan:",
			items: [
				{
					icon: "Zap",
					iconColor: "text-amber-500",
					iconBg: "bg-amber-50",
					title: "Ijarachi «plan» to'lamasa",
					desc: "Mobil ilova orqali mashinani masofadan o'chirish mumkin — sizning buyrug'ingizsiz dvigatel ishga tushmaydi.",
				},
				{
					icon: "AlertTriangle",
					iconColor: "text-red-500",
					iconBg: "bg-red-50",
					title: "Shatakka olib ketishga urinish",
					desc: "O'rnatilgan akselerometr o'chirilgan mashinaning joyidan siljiganini yoki ko'tarilganini seza olib, darhol signal yuboradi.",
				},
				{
					icon: "Battery",
					iconColor: "text-orange-500",
					iconBg: "bg-orange-50",
					title: "Akkumulyator uzib qo'yilsa",
					desc: "Haydovchi akkumulyator klemmasini uzsa ham, treker o'z ichki batareyasidan ishlashda davom etib, tokdan uzilgani haqida ogohlantiradi.",
				},
				{
					icon: "Globe",
					iconColor: "text-blue-500",
					iconBg: "bg-blue-50",
					title: "Ruxsatsiz safarlar",
					desc: "Geozonalar mashina Toshkent yoki belgilangan hudud chegarasidan chiqishini kuzatib, avtomatik hisobot shakllantiradi.",
				},
			],
		},
		features: {
			title: "920 seriyasining funksiyalari",
			label: "Funksiya",
			items: [
				{
					id: "do",
					label: "Blokirovka (DO)",
					title: "Masofaviy to'xtatish",
					desc: "Dvigatelni blokirovka qilish uchun boshqariladigan raqamli chiqish mavjud. Xavfsizlik uchun to'xtatish faqat mashina tezligi pasayganda amalga oshadi.",
				},
				{
					id: "ble",
					label: "Bluetooth 4.0",
					title: "Simsiz datchiklar qo'shish",
					desc: "4 tagacha simsiz datchikni ulash mumkin: harorat (Labo kabi refrijeratorlar uchun), namlik yoki haydovchini aniqlovchi ID-metka.",
				},
				{
					id: "eco",
					label: "Eko-haydash",
					title: "Xodovoy detallarini asraydi",
					desc: "Keskin tezlanish, tormozlash va burilishlarni aniqlaydi — bu orqali texnikani «shikastlayotgan» haydovchilarni ajratib olish mumkin.",
				},
				{
					id: "blackbox",
					label: "Qora quti",
					title: "Voqealar xotirasi",
					desc: "Aloqa uzilganda marshrut 128 MB gacha ichki xotiraga yoziladi — hatto tunneldan o'tishda ham sayohat tarixi yo'qolmaydi.",
				},
			],
		},
		evBlock: {
			title: "Yashirin o'rnatish va past quvvat sarfi",
			desc: "Kichik o'lcham va Ultra Deep Sleep rejimi (2 mA dan kam iste'mol) tufayli 920 seriyasi uzoq turgan mashinada ham akkumulyatorni holdan toydirmaydi.",
			badge: "Minimal iste'mol",
			cardTitle: "Keng quvvat diapazoni",
			cardDesc:
				"6V dan 30V gacha ishlaydi — mopedga ham, yengil avtomobilga ham, yuk mashinasiga ham mos keladi.",
			stats: [
				{ title: "2 mA", desc: "Kutish rejimidagi iste'mol" },
				{ title: "128 MB", desc: "Ichki flesh-xotira hajmi" },
			],
		},
		advantages: {
			title: "920 seriyasi nima uchun tanlanadi",
			items: [
				{
					title: "Yevropa sifati",
					desc: "Litvada ishlab chiqarilgan, 2 yillik kafolat bilan.",
				},
				{
					title: "Aloqa tanlovi",
					desc: "Arzon 2G (FMB920) yoki tezkor 4G/LTE (FMC920).",
				},
				{
					title: "Zaxira quvvat manbai",
					desc: "170 mAh li-ion akkumulyator o'rnatilgan.",
				},
				{
					title: "Universallik",
					desc: "Skuterdan tortib yuk mashinasigacha turli texnikaga mos.",
				},
			],
		},
		faq: {
			title: "920 seriyasi bo'yicha savol-javoblar",
			items: [
				{
					q: "FMB920 va FMC920 o'rtasidagi farq nimada?",
					a: "Faqat aloqa moduli farq qiladi: FMB920 — 2G, FMC920 — 4G (LTE). Korpus, funksiyalar va o'rnatish usuli bir xil.",
				},
				{
					q: "Isuzu kabi yuk mashinasiga o'rnatsa bo'ladimi?",
					a: "Ha. Ikkala model ham 6-30 Volt diapazonida ishlaydi va kuchlanish sakrashlaridan himoyalangan.",
				},
				{
					q: "Yoqilg'i datchigi (DUT) ulansa bo'ladimi?",
					a: "Yo'q, 920 seriyasida DUT uchun maxsus port yo'q. Yoqilg'ini nazorat qilish kerak bo'lsa, Teltonika FMC130 modelini tavsiya qilamiz.",
				},
				{
					q: "Blokirovkani o'rnatish qiyinmi?",
					a: "«Check Engine» xatoliklari chiqmasligi uchun buni bizning servis xodimlarimiz tomonidan o'rnatishni tavsiya qilamiz.",
				},
				{
					q: "Hududda 4G bo'lmasa nima bo'ladi?",
					a: "FMC920 avtomatik ravishda 2G rejimiga o'tadi, shuning uchun mashina bilan aloqa uzilmaydi.",
				},
				{
					q: "Salonni eshitish uchun mikrofon bormi?",
					a: "Bazaviy versiyada yo'q, lekin Bluetooth garnitura ulash orqali haydovchi bilan gaplashish mumkin.",
				},
			],
		},
		cta: {
			label: "Loyihani muhokama qilamizmi?",
			title: "Teltonika 920 seriyasini buyurtma qilish",
			desc: "So'rovnomani qoldiring — mutaxassislarimiz FMB920 yoki FMC920 orasidan sizning vazifangizga mos modelni tanlab, o'rnatish vaqtini kelishib oladi.",
			dept: "Sotuvlar bo'limi",
		},
	},
	en: {
		seo: {
			title: "Teltonika 920 Series: Bestsellers for Light Transport",
			description:
				"The most popular GPS trackers in Uzbekistan now with 4G support. Choose legendary reliability of FMB920 (2G) or high-speed data of FMC920 (4G).",
		},
		hero: {
			title:
				'Teltonika 920 Series:<br /><span class="text-[#008744]">Bestsellers for Light Transport</span>',
			desc: "Uzbekistan's #1 GPS trackers now with 4G. Select FMB920 (2G) for value or FMC920 (4G) for speed. European quality for taxis, rentals, and private cars.",
			btn: "Order Tracker",
			label: "Teltonika 920 Series",
		},
		intro: {
			title: "The 'AK-47' of Telematics",
			p1: "920 Series is the benchmark for reliability. Its compact matchbox-sized housing allows for covert installation anywhere: dashboard, pillars, or trunk.",
			p2: "It is the perfect 'fit and forget' solution for Chevrolet Cobalt, Gentra, Damas, and Labo.",
		},
		fuelControl: {
			title: "Why pay extra for 4G (FMC920)?",
			desc: " Uzbekistan's networks are developing rapidly. The FMC920 model ensures your hardware stays future-proof for 5+ years.",
			items: [
				{
					icon: "Zap",
					iconColor: "text-emerald-600",
					iconBg: "bg-emerald-100",
					title: "Instant Immobilization",
					desc: "Engine cut-off commands via 4G pass in milliseconds (critical for anti-theft).",
				},
				{
					icon: "Globe",
					iconColor: "text-blue-600",
					iconBg: "bg-blue-100",
					title: "Connectivity",
					desc: "Stable connection in mountains and remote areas where LTE is prioritized by carriers.",
				},
			],
		},
		problems: {
			title: "Protect 'Rent-to-Own' Business",
			desc: "Fleet owners and investors face non-payment and theft risks. 920 Series solves these pains:",
			items: [
				{
					icon: "Zap",
					iconColor: "text-amber-500",
					iconBg: "bg-amber-50",
					title: "Missed Payment",
					desc: "Renter didn't pay? You disable the car from your phone app. Starting is impossible without your command.",
				},
				{
					icon: "AlertTriangle",
					iconColor: "text-red-500",
					iconBg: "bg-red-50",
					title: "Theft Attempt",
					desc: "The built-in accelerometer detects towing or lifting of the parked car and triggers an alarm.",
				},
				{
					icon: "Battery",
					iconColor: "text-orange-500",
					iconBg: "bg-orange-50",
					title: "Power Cut",
					desc: "If a driver disconnects the car battery, the tracker sends an immediate alert and continues on its backup battery.",
				},
				{
					icon: "Globe",
					iconColor: "text-blue-500",
					iconBg: "bg-blue-50",
					title: "Side Runs",
					desc: "Geofences monitor taxi movement outside of Tashkent or specific city limits with automated reports.",
				},
			],
		},
		features: {
			title: "920 Series Functional",
			label: "Feature",
			items: [
				{
					id: "do",
					label: "Cut-off (DO)",
					title: "Remote Immobilizer",
					desc: "Digital output for engine blocking (pump/ignition). Safe stopping algorithm based on speed.",
				},
				{
					id: "ble",
					label: "Bluetooth 4.0",
					title: "Wireless Sensors",
					desc: "Connect up to 4 BLE sensors: Temperature (for reefers), Humidity, or Driver ID tags.",
				},
				{
					id: "eco",
					label: "Eco-Driving",
					title: "Save the Suspension",
					desc: "Detection of harsh acceleration, braking, and cornering to identify drivers who ruin the vehicle.",
				},
				{
					id: "blackbox",
					label: "Black Box",
					title: "Log Memory",
					desc: "Saves route history to 128 MB internal memory if GSM is lost. Data stays safe in tunnels.",
				},
			],
		},
		evBlock: {
			title: "Covert Installation & Low Power",
			desc: "Miniature size combined with Ultra Deep Sleep (under 2 mA) ensures the car battery doesn't drain even during long parking.",
			badge: "Low Draw",
			cardTitle: "Universal Voltage",
			cardDesc:
				"Works from 6V to 30V — fits mopeds, cars, and heavy commercial trucks.",
			stats: [
				{ title: "2 mA", desc: "Sleep Mode." },
				{ title: "128 MB", desc: "Flash Storage." },
			],
		},
		advantages: {
			title: "920 Series Benefits",
			items: [
				{ title: "EU Quality", desc: "Made in Lithuania, 2-year warranty." },
				{ title: "Comm Choice", desc: "Budget 2G or High-speed 4G/LTE." },
				{ title: "Backup Battery", desc: "Integrated 170 mAh Li-Ion battery." },
				{
					title: "Universal",
					desc: "For any transport: from scooter to big rig.",
				},
			],
		},
		faq: {
			title: "F.A.Q",
			items: [
				{
					q: "Difference between FMB920 and FMC920?",
					a: "Only the communication modem. FMB is 2G, FMC is 4G. Features are identical.",
				},
				{
					q: "Does it fit Isuzu trucks?",
					a: "Yes. Both have overvoltage protection and work on 6-30V range.",
				},
				{
					q: "Can I connect a fuel probe (LLS)?",
					a: "No. The 920 series lacks digital ports for probes. Use FMC130 for fuel control.",
				},
				{
					q: "Is engine cut-off hard to install?",
					a: "We recommend installation by our pros to avoid 'Check Engine' errors.",
				},
				{
					q: "What if there is no 4G?",
					a: "The FMC920 will auto-fallback to 2G. You won't lose tracking.",
				},
				{
					q: "Is there a mic for voice?",
					a: "Not built-in, but you can connect a BLE headset for communication.",
				},
			],
		},
		cta: {
			label: "Discuss a project?",
			title: "Order Teltonika 920 Series",
			desc: "Leave a request, and our experts will pick the best plan and set up the installation.",
			dept: "Sales Dept.",
		},
	},
} as Record<Locale, any>;
