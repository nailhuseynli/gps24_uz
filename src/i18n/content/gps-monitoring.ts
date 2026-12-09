import type { Locale } from "../types";

export const gpsMonitoringContent = {
	ru: {
		seo: {
			title: "GPS-мониторинг транспорта в Узбекистане онлайн",
			description:
				"GPS-мониторинг транспорта в Узбекистане: онлайн-контроль местоположения, топлива и маршрутов для автопарков в Ташкенте и по всей стране. Более 2500 моделей оборудования.",
		},
		hero: {
			breadcrumb: "GPS Мониторинг",
			title:
				'GPS-мониторинг <span class="text-brand-primary">транспорта</span><br /> в Узбекистане',
			desc: "Онлайн-платформа для контроля местоположения, топлива и безопасности транспорта в Ташкенте и по всему Узбекистану. Прозрачность процессов и экономия ресурсов на одной платформе.",
			btn: "Получить расчет внедрения",
		},
		functionalModules: {
			title: "Что видит клиент онлайн",
			desc: "Все данные GPS-мониторинга транспорта собираются в единой платформе и доступны онлайн с компьютера или смартфона.",
			online: {
				title: "Онлайн Мониторинг",
				desc: "Точное местоположение, состояние зажигания и скорость в реальном времени.",
			},
			history: {
				title: "История и Треки",
				desc: "Хранение истории передвижения до 1 года с детализацией каждой остановки.",
			},
			reports: {
				title: "Отчеты и Аналитика",
				desc: "Более 250 видов табличных и графических отчетов по любым параметрам.",
			},
			mobile: {
				title: "Мобильное Приложение",
				desc: "Полный контроль бизнеса со смартфона (iOS/Android) из любой точки мира.",
			},
			geozones: {
				title: "Геозоны и События",
				desc: "Мгновенные оповещения о въезде и выезде из контрольных зон в Telegram.",
			},
		},
		solutions: {
			title: "Сферы Применения",
			desc: "Мы объединяем передовое оборудование и мощное ПО для решения конкретных бизнес-задач.",
			prefix: "Решение",
			items: {
				fuel: {
					title: "Контроль Топлива",
					desc: "Исключите хищения и махинации с чеками. Высокоточные датчики уровня топлива (DUT) позволяют контролировать заправки и сливы с точностью до 1 литра. Программная аналитика выявит повышенный расход и неэффективную работу двигателя.",
					cta: "Перейти к решению",
				},
				video: {
					title: "Видео-телематика и MDVR",
					desc: "Развернутая система визуального контроля. Удаленный онлайн-просмотр с камер в кабине и снаружи ТС. Видеофиксация событий при резких торможениях или ДТП.",
					cta: "Видеомониторинг",
				},
				temp: {
					title: "Рефрижераторные перевозки",
					desc: "Сенсоры температуры и влажности с передачей данных по Bluetooth. Контроль «холодовой цепи» для перевозки продуктов и лекарств. Уведомления о поломке холодильной установки или открытии дверей.",
					cta: "Контроль температуры",
				},
				international: {
					title: "Международный Транзит",
					desc: "Беспрерывный трекинг при пересечении границ. Специальные тарифы на роуминг и возможность интеграции данных в таможенные системы или TIR-логистику. Контроль сохранности пломб и грузов.",
					cta: "Международный мониторинг",
				},
			},
		},
		vehicleTypes: {
			title: "Для каких видов транспорта подходит GPS-мониторинг",
			desc: "Подключаем GPS-мониторинг транспорта в Узбекистане для любого парка — от легковых автомобилей до тяжелой спецтехники.",
			items: [
				{
					title: "Легковой транспорт и такси",
					desc: "Контроль поездок служебных Cobalt, Spark и корпоративных легковых автомобилей, включая такси и арендный транспорт.",
					pageKey: "industries_taxi_rent",
				},
				{
					title: "Грузовой транспорт",
					desc: "Мониторинг MAN, Isuzu, Howo и другой техники для междугородних и международных грузоперевозок.",
					pageKey: "industries_trucking",
				},
				{
					title: "Спецтехника на стройке",
					desc: "Экскаваторы, краны, самосвалы и бетономешалки на объектах гражданского и промышленного строительства.",
					pageKey: "industries_civil_construction",
				},
				{
					title: "Общественный транспорт",
					desc: "Автобусы и маршрутки: контроль расписания, интервалов движения и пассажиропотока.",
					pageKey: "industries_public_transport",
				},
				{
					title: "Сельхозтехника",
					desc: "Тракторы, комбайны и агромашины для контроля топлива и обработанной площади полей.",
					pageKey: "industries_agriculture",
				},
				{
					title: "Рефрижераторы и холодовая цепь",
					desc: "Контроль температуры при перевозке продуктов питания и лекарств.",
					pageKey: "industries_cold_chain",
				},
			],
		},
		connection: {
			title: "Как проходит подключение",
			desc: "От заявки до полноценной работы GPS-мониторинга транспорта в Узбекистане — за несколько дней.",
			steps: [
				{
					title: "Заявка и расчет",
					desc: "Оставляете заявку — мы рассчитываем комплект оборудования под ваш парк и задачи.",
				},
				{
					title: "Выезд и монтаж",
					desc: "Инженер устанавливает трекеры и датчики на объекте в Ташкенте или любом регионе Узбекистана.",
				},
				{
					title: "Настройка платформы",
					desc: "Создаем геозоны, маршруты и отчеты под ваши бизнес-процессы.",
				},
				{
					title: "Доступ и обучение",
					desc: "Даем диспетчеру и руководителю доступ к онлайн-платформе и мобильному приложению, обучаем работе с отчетами.",
				},
			],
		},
		platform: {
			title: "Умная Платформа <br /> Аналитики",
			desc: "Наша система обрабатывает миллионы сообщений от объектов ежедневно, превращая их в наглядные графики и таблицы.",
			features: [
				"Более 2500 поддерживаемых устройств",
				"Хранение данных до 1 года",
				"Приложения для Android и iOS",
			],
		},
		equipment: {
			title: "Оборудование",
			desc: "Надежные терминалы для любых условий эксплуатации.",
			more: "Подробнее о системе",
			select: "Выбрать",
			products: {
				fmc920: {
					title: "Teltonika 920 Series",
					subtitle: "БЕСТСЕЛЛЕР 2G/4G ТРЕКЕР",
					price: "",
					badge: "БЕСТСЕЛЛЕР 2G/4G ТРЕКЕР",
					features: [
						"Европейская надежность (Литва)",
						"Компактный скрытый монтаж",
						"Удаленная блокировка двигателя",
						"Встроенный резервный аккумулятор",
					],
					footerLabel: "ПРИМЕНЕНИЕ",
					footerText: "Оптимальный выбор",
				},
				fmb140: {
					title: "Teltonika FMB140 (CAN)",
					subtitle: "ТРЕКЕР И CAN-ПРОЦЕССОР 2-В-1",
					price: "",
					badge: "ТРЕКЕР И CAN-ПРОЦЕССОР 2-В-1",
					features: [
						"Чтение данных бортового компьютера",
						"Бесконтактное подключение (Гарантия)",
						"Контроль топлива без врезки",
						"Bluetooth 4.0 и Резервная батарея",
					],
					footerLabel: "ПРИМЕНЕНИЕ",
					footerText: "Для новых авто",
				},
				fmc130: {
					title: "Teltonika FMC130 (Advanced 4G)",
					subtitle: "ФЛАГМАН С LTE И ГИБКИМИ ВХОДАМИ",
					price: "",
					badge: "ФЛАГМАН С LTE И ГИБКИМИ ВХОДАМИ",
					features: [
						"Скоростной 4G (LTE) Модем",
						"Чтение данных из CAN/J1939",
						"Учет расходомеров топлива",
						"Решение для электромобилей",
					],
					footerLabel: "ПРИМЕНЕНИЕ",
					footerText: "Для спецтехники & 4G",
				},
				gv50: {
					title: "Queclink GV50 (Mini LTE)",
					subtitle: "МИНИ-ТРЕКЕР ДЛЯ СКРЫТОЙ ЗАЩИТЫ",
					price: "",
					badge: "МИНИ-ТРЕКЕР ДЛЯ СКРЫТОЙ ЗАЩИТЫ",
					features: [
						"LTE Cat M1/NB1 (4G) + 2G",
						"Сверхкомпактный размер",
						"Функция блокировки двигателя",
						"Датчик буксировки и ДТП",
					],
					footerLabel: "ПРИМЕНЕНИЕ",
					footerText: "Для лизинга & Такси",
				},
			},
		},
		services: {
			label: "Дополнительно",
			title: "Сервис и <br /> Поддержка",
			desc: "Мы обеспечиваем полный цикл внедрения систем мониторинга: от проектирования инфраструктуры до обучения диспетчеров.",
			dept: "Гарантия качества GPS24",
			items: {
				install: {
					title: "Скрытый монтаж",
					desc: "Профессиональная установка трекеров без нарушения гарантии авто.",
				},
				fuel: {
					title: "Тарировка баков",
					desc: "Точная настройка датчиков топлива для минимальной погрешности.",
				},
				can: {
					title: "Чтение CAN-шины",
					desc: "Получение данных о работе двигателя, оборотах и пробеге.",
				},
				mobile: {
					title: "Выездной сервис",
					desc: "Обслуживание и настройка оборудования на вашей территории.",
				},
			},
		},
		faq: {
			title: "Популярные вопросы",
			questions: [
				{
					q: "Насколько точно GPS-мониторинг определяет местоположение транспорта?",
					a: "Оборудование, которое мы устанавливаем (например, Queclink GV50), обеспечивает точность позиционирования до 2,5 метров даже в плотной городской застройке Ташкента.",
				},
				{
					q: "Оборудование каких брендов вы поддерживаете?",
					a: "Наша платформа поддерживает более 2500 моделей устройств, включая мировых лидеров: Teltonika, Ruptela, Queclink, Meitrack, Concox, Навтелеком и другие.",
				},
				{
					q: "Как быстро окупается система мониторинга?",
					a: "В среднем, окупаемость внедрения составляет от 2 до 4 месяцев. Эффект достигается за счет пресечения сливов топлива и нецелевых рейсов.",
				},
				{
					q: "Где хранятся мои данные и как долго?",
					a: "Все данные хранятся в защищенном облачном хранилище. Мы гарантируем хранение истории передвижения и отчетов за 365 дней.",
				},
				{
					q: "Можно ли интегрировать данные в 1С или ERP?",
					a: "Да, наша система обладает открытым API (REST) для передачи данных в 1С:УАТ, SAP или любую другую систему.",
				},
				{
					q: "Предоставляете ли вы выездной сервис в регионы?",
					a: "Безусловно. Наши монтажные бригады работают по всему Узбекистану.",
				},
				{
					q: "Работает ли мониторинг за пределами Узбекистана?",
					a: "Да, мы предлагаем специальные роуминговые тарифы для международных перевозок.",
				},
				{
					q: "Какая гарантия предоставляется на оборудование?",
					a: "На все трекеры и датчики распространяется официальная гарантия от 12 до 36 месяцев.",
				},
			],
		},
		cta: {
			label: "Готовы обсудить проект?",
			title: "Получите персональное <br /> предложение сегодня",
			desc: "Оставьте заявку, и мы подготовим коммерческое предложение с учетом масштаба вашего парка и особенностей эксплуатации транспорта.",
			dept: "Отдел продаж GPS24",
		},
	},
	uz: {
		seo: {
			title: "O'zbekistonda transport GPS-monitoringi onlayn",
			description:
				"O'zbekistonda transport GPS-monitoringi: Toshkent va barcha hududlarda joylashuv, yoqilg'i va marshrutlarni onlayn nazorat qilish. 2500 dan ortiq uskuna modeli.",
		},
		hero: {
			breadcrumb: "GPS Monitoring",
			title:
				'O‘zbekistonda <span class="text-brand-primary">transport</span><br /> GPS-monitoringi',
			desc: "Toshkent va butun O'zbekiston bo'ylab transportni onlayn nazorat qilish platformasi: joylashuv, yoqilg'i va xavfsizlikni bir tizimda kuzating.",
			btn: "Joriy etish hisob-kitobini olish",
		},
		functionalModules: {
			title: "Mijoz onlayn nimalarni ko'radi",
			desc: "Transport GPS-monitoringining barcha ma'lumotlari yagona platformada to'planadi va kompyuter yoki smartfondan onlayn mavjud.",
			online: {
				title: "Onlayn Monitoring",
				desc: "Aniq joylashuv, o't oldirish holati va real vaqtda tezlik.",
			},
			history: {
				title: "Tarix va Treklari",
				desc: "Har bir bekatni tafsilotlarigacha o'z ichiga olgan 1 yilgacha harakat tarixini saqlash.",
			},
			reports: {
				title: "Hisobotlar va Analitika",
				desc: "Har qanday parametrlar bo'yicha 250 dan ortiq jadvalli va grafik hisobot turlari.",
			},
			mobile: {
				title: "Mobil Ilova",
				desc: "Dunyodagi istalgan joydan smartfon (iOS/Android) orqali biznesni to'liq nazorat qilish.",
			},
			geozones: {
				title: "Geozonalar va Hodisalar",
				desc: "Telegram orqali nazorat hududlariga kirish va chiqish haqida tezkor xabarnomalar.",
			},
		},
		solutions: {
			title: "Qo'llanilish sohalari",
			desc: "Biz aniq biznes vazifalarini hal qilish uchun ilg'or uskunalar va kuchli dasturiy ta'minotni birlashtiramiz.",
			prefix: "Yechim",
			items: {
				fuel: {
					title: "Yoqilg'i Nazorati",
					desc: "O'g'rilik va cheklar bilan firibgarliklarni bartaraf eting. Yuqori aniqlikdagi DUM (DQY) 1 litrgacha aniqlikda nazorat qilish imkonini beradi.",
					cta: "Yechimga o'tish",
				},
				video: {
					title: "Video-telematika va MDVR",
					desc: "Keng qamrovli vizual nazorat tizimi. Kabina va transport vositasi tashqarisidagi kameralardan masofaviy onlayn ko'rish.",
					cta: "Video monitoring",
				},
				temp: {
					title: "Refrijerator tashuvlari",
					desc: "Bluetooth orqali harorat va namlik datchiklari. Oziq-ovqat va dori-darmonlarni tashish uchun sovuq zanjirni nazorat qilish.",
					cta: "Harorat nazorati",
				},
				international: {
					title: "Xalqaro Tranzit",
					desc: "Chegaralarni kesib o'tishda uzluksiz kuzatuv. Rouming uchun maxsus tariflar va bojxona tizimlariga integratsiya.",
					cta: "Xalqaro monitoring",
				},
			},
		},
		vehicleTypes: {
			title: "GPS-monitoring qanday transport turlariga mos keladi",
			desc: "O'zbekistonda transport GPS-monitoringini istalgan parkka ulaymiz — yengil avtomobillardan og'ir maxsus texnikagacha.",
			items: [
				{
					title: "Yengil transport va taksi",
					desc: "Xizmat Cobalt, Spark va korporativ yengil avtomobillar, shu jumladan taksi va ijara transportini nazorat qilish.",
					pageKey: "industries_taxi_rent",
				},
				{
					title: "Yuk transporti",
					desc: "Shaharlararo va xalqaro yuk tashish uchun MAN, Isuzu, Howo va boshqa texnikani monitoring qilish.",
					pageKey: "industries_trucking",
				},
				{
					title: "Qurilishdagi maxsus texnika",
					desc: "Fuqarolik va sanoat qurilishi obyektlarida ekskavator, kran, samosval va beton aralashtirgichlar.",
					pageKey: "industries_civil_construction",
				},
				{
					title: "Jamoat transporti",
					desc: "Avtobus va marshrut taksilar: jadval, harakat intervali va yo'lovchi oqimini nazorat qilish.",
					pageKey: "industries_public_transport",
				},
				{
					title: "Qishloq xo'jaligi texnikasi",
					desc: "Traktor, kombayn va agromashinalar uchun yoqilg'i va ishlangan maydonni nazorat qilish.",
					pageKey: "industries_agriculture",
				},
				{
					title: "Refrijeratorlar va sovuq zanjir",
					desc: "Oziq-ovqat va dori-darmonlarni tashishda haroratni nazorat qilish.",
					pageKey: "industries_cold_chain",
				},
			],
		},
		connection: {
			title: "Ulanish qanday amalga oshiriladi",
			desc: "Arizadan O'zbekistonda transport GPS-monitoringining to'liq ishlashigacha — bir necha kun ichida.",
			steps: [
				{
					title: "Ariza va hisob-kitob",
					desc: "Ariza qoldirasiz — biz parkingiz va vazifalaringizga mos uskunalar to'plamini hisoblaymiz.",
				},
				{
					title: "Chiqish va o'rnatish",
					desc: "Muhandis Toshkentda yoki O'zbekistonning istalgan hududida trekerlar va datchiklarni o'rnatadi.",
				},
				{
					title: "Platformani sozlash",
					desc: "Biznes jarayonlaringizga mos geozonalar, marshrutlar va hisobotlarni sozlaymiz.",
				},
				{
					title: "Kirish va o'qitish",
					desc: "Dispetcher va rahbarga onlayn platforma va mobil ilovaga kirishni beramiz, hisobotlar bilan ishlashga o'rgatamiz.",
				},
			],
		},
		platform: {
			title: "Aqlli Analitika <br /> Platformasi",
			desc: "Bizning tizimimiz har kuni ob'ektlardan millionlab xabarlarni qayta ishlaydi, ularni ko'rgazmali grafik va jadvallarga aylantiradi.",
			features: [
				"2500 dan ortiq qo'llab-quvvatlanadigan qurilmalar",
				"Ma'lumotlarni 1 yilgacha saqlash",
				"Android va iOS ilovalari",
			],
		},
		equipment: {
			title: "Uskunalar",
			desc: "Har qanday foydalanish sharoitlari uchun ishonchli terminallar.",
			more: "Tizim haqida batafsil",
			select: "Tanlash",
			products: {
				fmc920: {
					title: "Teltonika 920 Series",
					subtitle: "ENG KO'P SOTILADIGAN 2G/4G TREKER",
					price: "",
					badge: "ENG KO'P SOTILADIGAN 2G/4G TREKER",
					features: [
						"Yevropa ishonchliligi (Litva)",
						"Ixcham yashirin o'rnatish",
						"Dvigatelni masofadan bloklash",
						"O'rnatilgan zaxira batareyasi",
					],
					footerLabel: "QO'LLANILISHI",
					footerText: "Optimal tanlov",
				},
				fmb140: {
					title: "Teltonika FMB140 (CAN)",
					subtitle: "TREKER VA CAN-PROTSESSOR 2-DA-1",
					price: "",
					badge: "TREKER VA CAN-PROTSESSOR 2-DA-1",
					features: [
						"Bort kompyuteri ma'lumotlarini o'qish",
						"Kontaktsiz ulanish (Kafolat)",
						"Yoqilg'ini kesmasdan nazorat qilish",
						"Bluetooth 4.0 va Zaxira batareya",
					],
					footerLabel: "QO'LLANILISHI",
					footerText: "Yangi avtomobillar uchun",
				},
				fmc130: {
					title: "Teltonika FMC130 (Advanced 4G)",
					subtitle: "LTE VA MOSLASHUVCHAN KIRISHLI FLAGMAN",
					price: "",
					badge: "LTE VA MOSLASHUVCHAN KIRISHLI FLAGMAN",
					features: [
						"Tezkor 4G (LTE) modem",
						"CAN/J1939 ma'lumotlarini o'qish",
						"Yoqilg'i sarf-xarajatlarini hisobga olish",
						"Elektromobillar uchun yechim",
					],
					footerLabel: "QO'LLANILISHI",
					footerText: "Maxsus texnika va 4G uchun",
				},
				gv50: {
					title: "Queclink GV50 (Mini LTE)",
					subtitle: "YASHIRIN HIMOYA UCHUN MINI-TREKER",
					price: "",
					badge: "YASHIRIN HIMOYA UCHUN MINI-TREKER",
					features: [
						"LTE Cat M1/NB1 (4G) + 2G",
						"O'ta ixcham o'lcham",
						"Dvigatelni bloklash funksiyasi",
						"Shatakga olish va YTH datchigi",
					],
					footerLabel: "QO'LLANILISHI",
					footerText: "Lizing va Taksi uchun",
				},
			},
		},
		services: {
			label: "Qo'shimcha",
			title: "Xizmat va <br /> Qo'llab-quvvatlash",
			desc: "Biz monitoring tizimlarini joriy etishning to'liq siklini ta'minlaymiz: infratuzilmani loyihalashdan dispetcherlarni o'qitishgacha.",
			dept: "GPS24 Sifat Kafolati",
			items: {
				install: {
					title: "Yashirin o'rnatish",
					desc: "Avto kafolatini buzmang holda trekerlarni professional tarzda o'rnatish.",
				},
				fuel: {
					title: "Baklarni taroblash",
					desc: "Minimal xatolar uchun yoqilg'i datchiklarini aniq sozlash.",
				},
				can: {
					title: "CAN-shinani o'qish",
					desc: "Dvigatel ishlashi, aylanishlar va masofa haqida ma'lumot olish.",
				},
				mobile: {
					title: "Sayyor xizmat",
					desc: "Sizning hududingizda uskunalarga xizmat ko'rsatish va sozlash.",
				},
			},
		},
		faq: {
			title: "Ko'p beriladigan savollar",
			questions: [
				{
					q: "GPS-monitoring transport joylashuvini qanchalik aniq belgilaydi?",
					a: "Biz o'rnatadigan uskunalar (masalan, Queclink GV50) Toshkentning zich shahar qurilishida ham 2,5 metrgacha aniqlikda joylashuvni belgilaydi.",
				},
				{
					q: "Qaysi brendlarning uskunalarini qo'llab-quvvatlaysiz?",
					a: "Tizimimiz 2500 dan ortiq qurilma modellarini, jumladan Teltonika, Ruptela kabi yetakchilarni qo'llab-quvvatlaydi.",
				},
				{
					q: "Monitoring tizimi qanchalik tez o'zini oqlaydi?",
					a: "O'rtacha, o'zini oqlash muddati 2 oydan 4 oygacha davom etadi.",
				},
				{
					q: "Ma'lumotlarim qayerda va qancha vaqt saqlanadi?",
					a: "Barcha ma'lumotlar himoyalangan bulutli omborda saqlanadi, harakatlanish tarixi 365 kun.",
				},
				{
					q: "Ma'lumotlarni 1C yoki ERP bilan integratsiya qilsa bo'ladimi?",
					a: "Ha, bizning tizimimiz ochiq API (REST) imkoniyatiga ega.",
				},
				{
					q: "Hududlarda sayyor xizmat ko'rsatasizmi?",
					a: "Albatta. Bizning o'rnatish guruhlarimiz butun O'zbekiston bo'ylab ishlaydi.",
				},
				{
					q: "O'zbekistondan tashqarida ham monitoring ishlaydimi?",
					a: "Ha, xalqaro tashuvlar uchun maxsus rouming tariflarini taklif etamiz.",
				},
				{
					q: "Uskunaga qanday kafolat beriladi?",
					a: "Barcha trekerlar va datchiklarga rasmiy 12-36 oylik kafolat beriladi.",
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
			title: "GPS Fleet Monitoring in Uzbekistan Online",
			description:
				"GPS monitoring of transport in Uzbekistan: online tracking of location, fuel and routes for fleets in Tashkent and nationwide. Over 2500 supported device models.",
		},
		hero: {
			breadcrumb: "GPS Monitoring",
			title:
				'GPS Fleet <span class="text-brand-primary">Monitoring</span><br /> in Uzbekistan',
			desc: "An online platform for tracking vehicle location, fuel and safety across Tashkent and all of Uzbekistan. Process transparency and resource savings on a single platform.",
			btn: "Get Implementation Quote",
		},
		functionalModules: {
			title: "What the Client Sees Online",
			desc: "All GPS monitoring data is collected on a single platform and available online from a computer or smartphone.",
			online: {
				title: "Online Monitoring",
				desc: "Exact location, ignition status and real-time speed.",
			},
			history: {
				title: "History and Tracks",
				desc: "Storage of movement history up to 1 year with detailing of each stop.",
			},
			reports: {
				title: "Reports and Analytics",
				desc: "Over 250 types of tabular and graphical reports by any parameters.",
			},
			mobile: {
				title: "Mobile App",
				desc: "Full business control from a smartphone (iOS/Android) anywhere in the world.",
			},
			geozones: {
				title: "Geofences and Events",
				desc: "Instant notifications of entering and leaving control zones in Telegram.",
			},
		},
		solutions: {
			title: "Areas of Application",
			desc: "We combine advanced equipment and powerful software to solve specific business tasks.",
			prefix: "Solution",
			items: {
				fuel: {
					title: "Fuel Control",
					desc: "Eliminate theft and fraud with receipts. High-precision fuel level sensors (FLS) allow to control refills and drains with accuracy up to 1 liter.",
					cta: "Go to solution",
				},
				video: {
					title: "Video Telematics & MDVR",
					desc: "Extended visual control system. Remote online viewing from cabin and external cameras. Events recording during harsh braking or accidents.",
					cta: "Video monitoring",
				},
				temp: {
					title: "Refrigerated Transport",
					desc: 'Temperature and humidity sensors with Bluetooth data transmission. Control of the "cold chain" for transportation of food and medicine.',
					cta: "Temperature control",
				},
				international: {
					title: "International Transit",
					desc: "Continuous tracking crossing borders. Special roaming tariffs and API integration in custom systems.",
					cta: "International monitoring",
				},
			},
		},
		vehicleTypes: {
			title: "Which Vehicle Types GPS Monitoring Suits",
			desc: "We connect GPS monitoring of transport in Uzbekistan for any fleet — from passenger cars to heavy machinery.",
			items: [
				{
					title: "Passenger Cars & Taxi",
					desc: "Tracking of company Cobalt, Spark and other passenger cars, including taxi and rental fleets.",
					pageKey: "industries_taxi_rent",
				},
				{
					title: "Trucks",
					desc: "Monitoring of MAN, Isuzu, Howo and other vehicles for intercity and international freight.",
					pageKey: "industries_trucking",
				},
				{
					title: "Construction Machinery",
					desc: "Excavators, cranes, dump trucks and concrete mixers on civil and industrial construction sites.",
					pageKey: "industries_civil_construction",
				},
				{
					title: "Public Transport",
					desc: "Buses and minibuses: schedule, interval and passenger flow control.",
					pageKey: "industries_public_transport",
				},
				{
					title: "Agricultural Machinery",
					desc: "Tractors, combines and other farm equipment: fuel and worked area control.",
					pageKey: "industries_agriculture",
				},
				{
					title: "Refrigerated & Cold Chain",
					desc: "Temperature control for transporting food and medicine.",
					pageKey: "industries_cold_chain",
				},
			],
		},
		connection: {
			title: "How the Connection Works",
			desc: "From request to a fully working GPS monitoring system in Uzbekistan — in a few days.",
			steps: [
				{
					title: "Request & Quote",
					desc: "Leave a request — we calculate the equipment set for your fleet and tasks.",
				},
				{
					title: "Site Visit & Installation",
					desc: "An engineer installs trackers and sensors on site in Tashkent or any region of Uzbekistan.",
				},
				{
					title: "Platform Setup",
					desc: "We configure geofences, routes and reports for your business processes.",
				},
				{
					title: "Access & Training",
					desc: "We grant dispatchers and managers access to the online platform and mobile app, and train them on reports.",
				},
			],
		},
		platform: {
			title: "Smart Analytics <br /> Platform",
			desc: "Our system processes millions of messages from objects daily, turning them into visual charts and tables.",
			features: [
				"Over 2500 supported devices",
				"Data storage up to 1 year",
				"Android and iOS applications",
			],
		},
		equipment: {
			title: "Equipment",
			desc: "Reliable terminals for any operating conditions.",
			more: "Learn more about the system",
			select: "Select",
			products: {
				fmc920: {
					title: "Teltonika 920 Series",
					subtitle: "BESTSELLER 2G/4G TRACKER",
					price: "",
					badge: "BESTSELLER 2G/4G TRACKER",
					features: [
						"European reliability (Lithuania)",
						"Compact covert installation",
						"Remote engine cut-off",
						"Built-in backup battery",
					],
					footerLabel: "APPLICATION",
					footerText: "Optimal choice",
				},
				fmb140: {
					title: "Teltonika FMB140 (CAN)",
					subtitle: "TRACKER & CAN-PROCESSOR 2-IN-1",
					price: "",
					badge: "TRACKER & CAN-PROCESSOR 2-IN-1",
					features: [
						"Board computer data reading",
						"Contactless connection (Warranty)",
						"Fuel control without cutting",
						"Bluetooth 4.0 & Backup battery",
					],
					footerLabel: "APPLICATION",
					footerText: "For new cars",
				},
				fmc130: {
					title: "Teltonika FMC130 (Advanced 4G)",
					subtitle: "FLAGSHIP WITH LTE & FLEXIBLE INPUTS",
					price: "",
					badge: "FLAGSHIP WITH LTE & FLEXIBLE INPUTS",
					features: [
						"High-speed 4G (LTE) Modem",
						"CAN/J1939 data reading",
						"Fuel flow meter accounting",
						"Solution for electric vehicles",
					],
					footerLabel: "APPLICATION",
					footerText: "For special machinery & 4G",
				},
				gv50: {
					title: "Queclink GV50 (Mini LTE)",
					subtitle: "MINI TRACKER FOR COVERT PROTECTION",
					price: "",
					badge: "MINI TRACKER FOR COVERT PROTECTION",
					features: [
						"LTE Cat M1/NB1 (4G) + 2G",
						"Ultra-compact size",
						"Engine block function",
						"Towing & Crash sensor",
					],
					footerLabel: "APPLICATION",
					footerText: "For leasing & Taxi",
				},
			},
		},
		services: {
			label: "Additional",
			title: "Service & <br /> Support",
			desc: "We provide a full cycle of monitoring systems implementation: from infrastructure design to dispatcher training.",
			dept: "GPS24 Quality Guarantee",
			items: {
				install: {
					title: "Hidden Installation",
					desc: "Professional trackers installation without voiding car warranty.",
				},
				fuel: {
					title: "Tank Calibration",
					desc: "Precise setting of fuel sensors for minimum deviation.",
				},
				can: {
					title: "CAN-bus Reading",
					desc: "Obtaining engine performance data, RPMs and mileage.",
				},
				mobile: {
					title: "Field Service",
					desc: "Maintenance and equipment setup at your location.",
				},
			},
		},
		faq: {
			title: "Popular Questions",
			questions: [
				{
					q: "How accurate is GPS monitoring of vehicle location?",
					a: "The equipment we install (for example, Queclink GV50) delivers positioning accuracy of up to 2.5 meters even in Tashkent's dense urban areas.",
				},
				{
					q: "What brands of equipment do you support?",
					a: "Our platform supports over 2500 device models, including world leaders like Teltonika, Ruptela, Queclink, etc.",
				},
				{
					q: "How fast is the ROI for the system?",
					a: "On average, payback takes 2 to 4 months due to fuel theft prevention and optimization.",
				},
				{
					q: "Where are my data stored and how long?",
					a: "Data is kept in secure cloud storage. History up to 365 days is guaranteed.",
				},
				{
					q: "Can data be integrated with ERP systems?",
					a: "Yes, our system provides an open API (REST) to transfer data anywhere.",
				},
				{
					q: "Do you have field service teams in regions?",
					a: "Absolutely. Our installation teams operate all over Uzbekistan.",
				},
				{
					q: "Does tracking work out of Uzbekistan?",
					a: "Yes, there are special roaming plans for international freight.",
				},
				{
					q: "What is the warranty period?",
					a: "Equipment warranty is 12 to 36 months globally.",
				},
			],
		},
		cta: {
			label: "Ready to discuss a project?",
			title: "Get a customized <br /> offer today",
			desc: "Leave a request and we will provide a commercial proposal mapping your fleet specifics.",
			dept: "GPS24 Sales Dept",
		},
	},
} as Record<Locale, any>;
