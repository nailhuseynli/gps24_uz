export const fmc130 = {
	ru: {
		seo: {
			title: "Teltonika FMC130: Продвинутый 4G-трекер для сложных задач",
			description:
				"Флагманское решение с поддержкой LTE (4G) и гибкими входами. Идеальный выбор для спецтехники, грузоперевозок и электромобилей.",
		},
		hero: {
			title:
				'Teltonika FMC130:<br /><span class="text-[#008744]">Продвинутый 4G-трекер для сложных задач</span>',
			desc: "Флагманское решение с поддержкой LTE (4G) и гибкими входами. Идеальный выбор для спецтехники, грузоперевозок (MAN, Isuzu) и рефрижераторов. Точный контроль топлива, температуры и данных CAN-шины в любых условиях.",
			btn: "Заказать FMC130",
			label: "Teltonika FMC130",
		},
		intro: {
			title: "Скорость 4G и универсальность интерфейсов",
			p1: "FMC130 — это «старший брат» популярных моделей. Его главное преимущество — работа в сетях 4G (LTE Cat 1) с резервным переключением на 2G. Это гарантирует мгновенную передачу данных даже там, где старые сети перегружены.",
			p2: "Устройство оснащено отрицательным входом, что позволяет проще подключать датчики дверей, кнопки сигнализации или ремни безопасности. Это универсальный хаб для подключения любой периферии: от датчиков топлива до расходомеров.",
		},
		fuelControl: {
			title: "Профессиональный контроль топлива и CAN",
			desc: "FMC130 — это мощный инструмент для экономии.",
			items: [
				{
					icon: "Zap",
					iconColor: "text-emerald-600",
					iconBg: "bg-emerald-100",
					title: "Импульсные входы",
					desc: "Позволяют подключить расходомеры топлива (для карьерной техники и дизель-генераторов), чтобы считать реальное потребление двигателя с точностью до миллилитра.",
				},
				{
					icon: "Cpu",
					iconColor: "text-blue-600",
					iconBg: "bg-blue-100",
					title: "Поддержка CAN-адаптеров",
					desc: "При подключении через адаптеры (LV-CAN200 / ALL-CAN300) трекер считывает данные бортового компьютера (расход, обороты, уровень топлива) без врезки в бак. Идеально для лизинговых Chevrolet Tracker, Onix и новых тягачей Sitrak.",
				},
			],
		},
		problems: {
			title: "Когда обычного трекера недостаточно?",
			desc: "Базовые модели (типа FMB920) хороши для слежения, но FMC130 нужен, когда бизнес сталкивается с технически сложными вызовами:",
			items: [
				{
					icon: "Network",
					iconColor: "text-blue-500",
					iconBg: "bg-blue-50",
					title: "Плохая связь",
					desc: "В зонах нестабильного 2G (горы, удаленные кишлаки) поддержка 4G обеспечивает бесперебойную передачу трека.",
				},
				{
					icon: "Fuel",
					iconColor: "text-red-500",
					iconBg: "bg-red-50",
					title: "Воровство «обратки»",
					desc: "Обычный ДУТ не видит слив через обратную магистраль. Импульсный вход FMC130 позволяет подключить расходомер и закрыть эту дыру.",
				},
				{
					icon: "Lock",
					iconColor: "text-emerald-500",
					iconBg: "bg-emerald-50",
					title: "Кража груза",
					desc: "Отрицательный вход позволяет легко подключить датчики открытия дверей фургона (на замыкание массы), что упрощает монтаж.",
				},
				{
					icon: "Activity",
					iconColor: "text-amber-500",
					iconBg: "bg-amber-50",
					title: "Контроль механизмов",
					desc: "Точный учет работы ВОМ (вала отбора мощности) на тракторах или вращения бочки бетономешалки.",
				},
			],
		},
		features: {
			title: "Технические преимущества FMC130",
			label: "Возможность",
			items: [
				{
					id: "lte",
					label: "Связь 4G",
					title: "Будущее связи",
					desc: "Сети 2G постепенно уходят в прошлое. FMC130 работает на высоких скоростях 4G, обеспечивая минимальную задержку данных. Это критично для видеомониторинга и онлайн-управления блокировками.",
				},
				{
					id: "inputs",
					label: "Гибкие входы",
					title: "Конструктор решений",
					desc: "3 цифровых входа, 2 аналоговых (для ДУТ), 2 цифровых выхода и 1-Wire. Вы можете одновременно подключить: зажигание, кнопку SOS, датчик топлива, термодатчик и реле блокировки.",
				},
				{
					id: "ble",
					label: "Bluetooth 4.0",
					title: "Беспроводные датчики",
					desc: "Поддержка до 4-х датчиков температуры и влажности (для рефрижераторов), меток идентификации водителя и гарнитуры Hands-Free. Никаких лишних проводов в кабине.",
				},
				{
					id: "logic",
					label: "Сценарии",
					title: "Логика устройства",
					desc: "Программируемые сценарии: «Зеленое вождение», обнаружение превышения скорости, детекция глушения GSM, расчет расхода топлива по GPS.",
				},
			],
		},
		evBlock: {
			title: "Готов к эре электротранспорта",
			desc: "В связке с CAN-адаптером он передает: заряд батареи (SOC), статус подключения к зарядной станции и остаток пути. Это делает его лучшим выбором для таксопарков, переходящих на электромобили.",
			badge: "Решение для BYD / Zeekr",
			cardTitle: "Идеален для Электромобилей",
			cardDesc:
				"Благодаря широкому диапазону питания (10-30В) и защите от импульсных перенапряжений, FMC130 отлично подходит для BYD, Zeekr и других «электричек».",
			stats: [
				{ title: "SOC %", desc: "Уровень заряда батареи." },
				{ title: "Status", desc: "Статус зарядки и запас хода." },
			],
		},
		advantages: {
			title: "Преимущества FMC130",
			items: [
				{
					title: "Надежность 4G",
					desc: "Стабильная работа в сетях Ucell, Beeline, Uztelecom, Mobiuz.",
				},
				{
					title: "Универсальность",
					desc: "Подходит для 99% техники: от мопеда до тепловоза.",
				},
				{
					title: "Внутренняя память",
					desc: "Хранит историю маршрута при потере сети.",
				},
				{
					title: "Сертификация",
					desc: "Европейское качество, защита корпуса IP41.",
				},
			],
		},
		faq: {
			title: "Вопросы по FMC130",
			items: [
				{
					q: "В чем отличие от FMB920?",
					a: "FMC130 поддерживает сети 4G (FMB920 — только 2G) и имеет в 3 раза больше входов/выходов. Это позволяет подключать датчики уровня топлива, расходомеры и CAN-адаптеры, чего FMB920 не умеет.",
				},
				{
					q: "Можно ли подключить к нему датчик топлива (ДУТ)?",
					a: "Да, и даже два сразу (для двухбаковых тягачей). У трекера есть аналоговые и импульсные входы, а также поддержка цифровых ДУТ через интерфейс (при использовании адаптеров).",
				},
				{
					q: "Работает ли он, если нет 4G покрытия?",
					a: "Да. Устройство имеет функцию «Fallback» — автоматический переход на 2G (GSM), если сеть 4G недоступна. Вы не потеряете машину из виду.",
				},
				{
					q: "Сложно ли установить на лизинговое авто?",
					a: "Нет. Мы используем бесконтактные CAN-считыватели. Трекер получает данные о пробеге и топливе без физического подключения к проводам. Гарантия дилера сохраняется.",
				},
				{
					q: "Подходит ли для рефрижераторов?",
					a: "Идеально. Вы можете подключить датчики температуры по Bluetooth (без сверления стенок фургона) и датчик открытия дверей на отрицательный вход.",
				},
				{
					q: "Есть ли встроенный аккумулятор?",
					a: "Да, Li-Ion батарея на 170 мАч. Она позволяет трекеру работать автономно несколько часов после отключения аккумулятора автомобиля и отправить тревогу диспетчеру.",
				},
			],
		},
		cta: {
			label: "Обсудим проект?",
			title: "Заказать Teltonika FMC130",
			desc: "Оставьте заявку, и наши специалисты подберут оптимальный тарифный план и договрятся о времени установки трекера.",
			dept: "Отдел продаж",
		},
	},
	uz: {
		seo: {
			title: "Teltonika FMC130 4G GPS-treker — CAN-shina va yoqilg'i nazorati",
			description:
				"FMC130 nima uchun kerak: LTE tarmog'ida ishlaydi, bort kompyuteridan ma'lumot o'qiydi va yoqilg'i sarfini nazorat qiladi. Maxsus texnika, yuk tashish va elektromobillar uchun sharh.",
		},
		hero: {
			title:
				'Teltonika FMC130:<br /><span class="text-[#008744]">Murakkab vazifalar uchun ilg\'or 4G-treker</span>',
			desc: "Og'ir texnika, uzoq masofali yuk tashish (MAN, Isuzu) va refrijeratorlar uchun mo'ljallangan flagman modeli. Asosiy xususiyati — LTE (4G) tarmog'ida ishlashi va bir nechta kirishlari orqali yoqilg'i, harorat hamda CAN-shinasi (avtomobilning ichki ma'lumot tarmog'i) ko'rsatkichlarini bir vaqtning o'zida kuzatishi.",
			btn: "FMC130 buyurtma berish",
			label: "Teltonika FMC130",
		},
		intro: {
			title: "Nega aynan FMC130: tezlik va ulanish imkoniyatlari",
			p1: "Ko'pchilik uchun GPS-treker — shunchaki nuqtani xaritada ko'rsatuvchi qurilma. Lekin FMC130 boshqacha: u ma'lumotni deyarli kechikishsiz uzatadi, chunki 2G o'rniga 4G (LTE Cat 1) tarmog'idan foydalanadi, aloqa yo'qolganda esa avtomatik 2G rejimiga tushib qoladi. Bu, masalan, dvigatelni bloklash buyrug'ining bir necha soniyada emas, balki bir zumda yetib borishini anglatadi.",
			p2: "Qurilmaning yana bir muhim tomoni — «manfiy kirish» deb ataladigan port. Oddiy tilda aytganda, bu eshik datchigi yoki signalizatsiya tugmasini minimal simlar bilan ulash imkonini beradi. Natijada bitta korpusga yoqilg'i datchigidan tortib sarf o'lchagichgacha turli qurilmalarni bog'lash mumkin bo'ladi — alohida modullar sotib olishning hojati yo'q.",
		},
		fuelControl: {
			title: "Yoqilg'i va CAN-shina: ikki yo'l bilan nazorat",
			desc: "Har bir avtoparkda yoqilg'ini nazorat qilishning o'z sharoiti bor — shuning uchun FMC130 ikkita usulni taklif qiladi.",
			items: [
				{
					icon: "Zap",
					iconColor: "text-emerald-600",
					iconBg: "bg-emerald-100",
					title: "Impulsli kirishlar (sarf o'lchagich uchun)",
					desc: "Bak murakkab shaklga ega bo'lgan yoki yoqilg'i «obratka» orqali qaytadigan texnikada (karyer mashinalari, dizel generatorlari) faqat sarf o'lchagich haqiqiy rasmni beradi — u dvigatelga ketgan har bir millilitrni sanaydi.",
				},
				{
					icon: "Cpu",
					iconColor: "text-blue-600",
					iconBg: "bg-blue-100",
					title: "CAN-adapterlar orqali (bakni teshmasdan)",
					desc: "LV-CAN200 yoki ALL-CAN300 adapteri ulanganda treker bakka umuman tegmasdan, bort kompyuteridan tayyor ma'lumotni (sarf, aylanma, yoqilg'i darajasi) o'qiydi. Lizingdagi Chevrolet Tracker, Onix yoki yangi Sitrak tortgichlar uchun qulay yechim.",
				},
			],
		},
		problems: {
			title: "Qachon oddiy treker yetmay qoladi?",
			desc: "FMB920 kabi bazaviy modellar joylashuvni kuzatish uchun yetarli. Ammo biznes quyidagi savollarga duch kelganda, FMC130ga o'tish mantiqan to'g'ri:",
			items: [
				{
					icon: "Network",
					iconColor: "text-blue-500",
					iconBg: "bg-blue-50",
					title: "Aloqa uzilib qoladi",
					desc: "Tog'li hududlar yoki chekka qishloqlarda 2G tarmog'i beqaror ishlaydi. 4G qo'llab-quvvatlash izning uzluksiz yangilanishini ta'minlaydi, aloqa yo'qolsa — 2Gga avtomatik o'tadi.",
				},
				{
					icon: "Fuel",
					iconColor: "text-red-500",
					iconBg: "bg-red-50",
					title: "«Obratka» orqali yoqilg'i o'g'irlanadi",
					desc: "Oddiy yoqilg'i darajasi datchigi (DUT) teskari quvur orqali oqib chiqishni ko'rmaydi. Sarf o'lchagich ulash bu bo'shliqni yopadi.",
				},
				{
					icon: "Lock",
					iconColor: "text-emerald-500",
					iconBg: "bg-emerald-50",
					title: "Yukni saqlash muammosi",
					desc: "Manfiy kirish furgon eshigi ochilishini nazorat qiluvchi datchikni bir necha simda ulash imkonini beradi — o'rnatish ancha soddalashadi.",
				},
				{
					icon: "Activity",
					iconColor: "text-amber-500",
					iconBg: "bg-amber-50",
					title: "Mexanizmlarning ishlashini bilish kerak",
					desc: "Traktordagi VOM (quvvat olish vali) yoki betonaralashtirgich bochkasining necha soat aylanganini aniq hisoblash uchun oddiy trekerning imkoniyati yetmaydi.",
				},
			],
		},
		features: {
			title: "FMC130ning texnik imkoniyatlari",
			label: "Imkoniyat",
			items: [
				{
					id: "lte",
					label: "4G aloqa",
					title: "Kechikishsiz ma'lumot uzatish",
					desc: "2G tarmoqlari asta-sekin ishdan chiqmoqda. FMC130 4G tezligida ishlaganda videokuzatuv oqimi va blokirovka buyruqlari deyarli darhol yetib boradi — bu o'g'irlikka qarshi kurashda muhim.",
				},
				{
					id: "inputs",
					label: "Moslashuvchan kirishlar",
					title: "Bitta korpusda bir nechta funksiya",
					desc: "3 raqamli kirish, 2 analog (DUT uchun), 2 raqamli chiqish va 1-Wire interfeysi. Bitta trekerga o't oldirish, SOS tugmasi, yoqilg'i va harorat datchiklari hamda blokirovka relesini bir vaqtda ulash mumkin.",
				},
				{
					id: "ble",
					label: "Bluetooth 4.0",
					title: "Simlarsiz qo'shimcha datchiklar",
					desc: "4 tagacha simsiz harorat va namlik datchigi (refrijeratorlar uchun), haydovchini aniqlovchi metka va Hands-Free garnitura qo'llab-quvvatlanadi — kabinada ortiqcha sim yo'q.",
				},
				{
					id: "logic",
					label: "Dasturlash ssenariylari",
					title: "Qurilma «mantig'i»",
					desc: "«Yashil haydash» rejimi, tezlik oshib ketishini aniqlash, GSM signalini bo'g'ishga (jamming) qarshi ogohlantirish va GPS bo'yicha yoqilg'i sarfini taxminiy hisoblash oldindan sozlanadi.",
				},
			],
		},
		evBlock: {
			title: "Elektromobillar uchun ham mos",
			desc: "CAN-adapter ulanganda FMC130 batareya zaryadi (SOC), quvvatlash stansiyasiga ulanganlik holati va qolgan masofani ham uzatadi — bu ayniqsa elektromobillarga o'tayotgan taksoparklar uchun foydali.",
			badge: "BYD / Zeekr uchun yechim",
			cardTitle: "Elektromobillarga moslashgan",
			cardDesc:
				"Keng quvvat diapazoni (10-30V) va kuchlanish sakrashlaridan himoya tufayli FMC130 BYD, Zeekr va boshqa elektromobillarda ham ishonchli ishlaydi.",
			stats: [
				{ title: "SOC %", desc: "Batareya zaryadi darajasi" },
				{ title: "Status", desc: "Quvvatlash holati va yurish masofasi" },
			],
		},
		advantages: {
			title: "FMC130ni tanlashning sabablari",
			items: [
				{
					title: "4G ishonchliligi",
					desc: "Ucell, Beeline, Uztelecom va Mobiuz tarmoqlarida barqaror ishlaydi.",
				},
				{
					title: "Universallik",
					desc: "Mopeddan tortib teplovozgacha — deyarli har qanday texnikaga o'rnatiladi.",
				},
				{
					title: "Ichki xotira",
					desc: "Aloqa uzilganda marshrut tarixini saqlab, keyin uzatib beradi.",
				},
				{
					title: "IP41 himoya sinfi",
					desc: "Yevropada ishlab chiqarilgan, changdan va tomchilardan himoyalangan korpus.",
				},
			],
		},
		faq: {
			title: "FMC130 bo'yicha ko'p beriladigan savollar",
			items: [
				{
					q: "FMB920 dan asosiy farqi nimada?",
					a: "FMC130 4G tarmog'ini qo'llab-quvvatlaydi (FMB920 faqat 2G) va uch baravar ko'proq kirish/chiqishga ega — bu yoqilg'i datchiklari, sarf o'lchagichlar va CAN-adapterlarni ulash imkonini beradi, FMB920da esa bu yo'q.",
				},
				{
					q: "Bir nechta yoqilg'i datchigini ulash mumkinmi?",
					a: "Ha, hatto ikkitasini bir vaqtda — masalan, ikki bakli tortgichlar uchun. Trekerda analog va impulsli kirishlar hamda adapterlar orqali raqamli DUTni qo'llab-quvvatlash mavjud.",
				},
				{
					q: "4G qamrovi bo'lmagan hududda qanday ishlaydi?",
					a: "Qurilmada «Fallback» funksiyasi bor — 4G mavjud bo'lmasa, avtomatik ravishda 2G (GSM) rejimiga o'tadi va mashina nazoratdan chiqib qolmaydi.",
				},
				{
					q: "Lizingdagi avtomobilga o'rnatish qiyinmi?",
					a: "Yo'q. Biz kontaktsiz CAN-o'quvchilardan foydalanamiz — treker sim ulanishlarisiz, bort kompyuteridan masofa va yoqilg'i haqidagi ma'lumotni o'qiydi. Diler kafolati saqlanib qoladi.",
				},
				{
					q: "Refrijerator uchun mos keladimi?",
					a: "Ha. Furgon devorlarini teshmasdan Bluetooth orqali harorat datchiklarini ulash va eshik ochilishini manfiy kirishga bog'lash mumkin.",
				},
				{
					q: "Ichida akkumulyator bormi?",
					a: "Ha, 170 mAh li-ion batareya bor. U mashina akkumulyatori uzilgandan keyin ham trekerni bir necha soat ishlab turishga va dispetcherga signal yuborishga imkon beradi.",
				},
			],
		},
		cta: {
			label: "Loyihani muhokama qilamizmi?",
			title: "Teltonika FMC130 buyurtma berish",
			desc: "So'rovnomani qoldiring — mutaxassislarimiz sizning texnikangizga mos konfiguratsiyani tanlab, o'rnatish vaqtini kelishib oladi.",
			dept: "Sotuvlar Bo'limi",
		},
	},
	en: {
		seo: {
			title: "Teltonika FMC130: Advanced 4G Tracker for Complex Tasks",
			description:
				"A flagship solution with LTE (4G) support and flexible inputs. Ideal choice for heavy machinery, freight transport and electric vehicles.",
		},
		hero: {
			title:
				'Teltonika FMC130:<br /><span class="text-[#008744]">Advanced 4G Tracker for Complex Tasks</span>',
			desc: "Flagship solution with LTE (4G) support and flexible inputs. Ideal for heavy machinery, international cargo (MAN, Isuzu), and refrigerated transport.",
			btn: "Order FMC130",
			label: "Teltonika FMC130",
		},
		intro: {
			title: "4G Speed and Interface Versatility",
			p1: 'FMC130 is the "big brother" of popular models. Its key advantage is operating in 4G (LTE Cat 1) networks with a fallback to 2G.',
			p2: "The device features a negative input, which makes connecting door sensors, alarm buttons, or seatbelts easier.",
		},
		fuelControl: {
			title: "Professional Fuel and CAN Control",
			desc: "FMC130 is a powerful tool for cost saving.",
			items: [
				{
					icon: "Zap",
					iconColor: "text-emerald-600",
					iconBg: "bg-emerald-100",
					title: "Pulse Inputs",
					desc: "Connect fuel flow meters (for mining equipment and diesel generators) to monitor engine consumption precisely.",
				},
				{
					icon: "Cpu",
					iconColor: "text-blue-600",
					iconBg: "bg-blue-100",
					title: "CAN Adapters Support",
					desc: "When connected via adapters (LV-CAN200 / ALL-CAN300), the tracker reads driving computer data.",
				},
			],
		},
		problems: {
			title: "When an Ordinary Tracker is Not Enough?",
			desc: "Basic models are fine for simple tracing, but FMC130 is needed for challenging goals:",
			items: [
				{
					icon: "Network",
					iconColor: "text-blue-500",
					iconBg: "bg-blue-50",
					title: "Poor Connectivity",
					desc: "Support for 4G ensures seamless track transmission even in remote mountainous regions.",
				},
				{
					icon: "Fuel",
					iconColor: "text-red-500",
					iconBg: "bg-red-50",
					title: "Fuel Drain Protection",
					desc: "Ordinary sensors don't notice reverse line drain. The tracker fixes it using an extra flowmeter via impulse integration.",
				},
				{
					icon: "Lock",
					iconColor: "text-emerald-500",
					iconBg: "bg-emerald-50",
					title: "Cargo Theft",
					desc: "Negative input allows swift connecting of specialized van door-opening detectors.",
				},
				{
					icon: "Activity",
					iconColor: "text-amber-500",
					iconBg: "bg-amber-50",
					title: "Mechanism Tracking",
					desc: "Precise accounting for PTO (Power Take-Off) functioning or concrete mixer rotation.",
				},
			],
		},
		features: {
			title: "FMC130 Tech Advantages",
			label: "Feature",
			items: [
				{
					id: "lte",
					label: "4G Network",
					title: "Future Connectivity",
					desc: "4G assures zero-latency data transport for online operations.",
				},
				{
					id: "inputs",
					label: "Flexible I/Os",
					title: "Solutions Builder",
					desc: "3 DI, 2 AI, 2 DO, 1-Wire allows you to connect SOS, Fuel, Temp & Relays all together.",
				},
				{
					id: "ble",
					label: "Bluetooth 4.0",
					title: "Wireless Sensors",
					desc: "Wire-free BLE temperature monitoring, Hands-free earpieces, etc.",
				},
				{
					id: "logic",
					label: "Scenarios",
					title: "Device Logic",
					desc: "Eco-driving functions, Jamming detection, trip configurations built-in.",
				},
			],
		},
		evBlock: {
			title: "Ready for EV Era",
			desc: "Linked with CAN adapter it transfers battery percentage, plugging status, and remaining distance parameters. Excellent for EV taxi parks!",
			badge: "BYD / Zeekr Solution",
			cardTitle: "Ideal for Electric Cars",
			cardDesc:
				"Thanks to wide input voltage (10-30V) and overvoltage protections, it ideally matches the complex wiring of BYD or Zeekr.",
			stats: [
				{ title: "SOC %", desc: "Battery Charge Rate" },
				{ title: "Status", desc: "Range prediction & EV modes" },
			],
		},
		advantages: {
			title: "FMC130 Benefits",
			items: [
				{
					title: "4G Reliability",
					desc: "High-speed and stable transfer for mobile networks.",
				},
				{
					title: "Versatility",
					desc: "Connectable to 99% of vehicle units worldwide.",
				},
				{
					title: "Internal Memory",
					desc: "Keeps history in dead zones safely.",
				},
				{
					title: "Certified Hardware",
					desc: "EU-manufactured top class device cases.",
				},
			],
		},
		faq: {
			title: "FMC130 F.A.Q",
			items: [
				{
					q: "What's the difference between FMB920?",
					a: "FMC has 4G capacity and 3x more inputs.",
				},
				{
					q: "Can I connect fuel sensors?",
					a: "Yes, including double tanks connection.",
				},
				{
					q: "Does it work outside 4G coverage?",
					a: "Yes, it safely fallbacks to 2G networks seamlessly.",
				},
				{
					q: "Is it suitable for leased cars?",
					a: "It has contactless connection support, so no warranty wires issue.",
				},
				{
					q: "Good for food delivery and refrigerators?",
					a: "Extremely. Best fit for Bluetooth thermoscanners.",
				},
				{
					q: "Has it got a battery inside?",
					a: "170mAh is onboard to stay alive in blackouts.",
				},
			],
		},
		cta: {
			label: "Let's discuss?",
			title: "Order Teltonika FMC130",
			desc: "Leave us your contacts and our manager will set everything up quickly!",
			dept: "Sales Dept.",
		},
	},
} as const;
