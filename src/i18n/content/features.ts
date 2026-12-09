import type { Locale } from "../types";

export const featuresContent = {
	ru: {
		seo: {
			title: "Возможности системы мониторинга - GPS24.UZ",
			description:
				"Полный функционал системы GPS-мониторинга: от контроля топлива до видео-телематики и интеграции с ERP.",
		},
		header: {
			title: "Возможности системы GPS24",
			desc: "Комплексный набор инструментов для точного контроля, автоматизации и безопасности вашего бизнеса.",
		},
		cta: {
			title: "Готовы протестировать систему?",
			desc: "Получите бесплатный демонстрационный доступ к платформе и оцените все возможности мониторинга на своих объектах.",
			demoBtn: "Запросить демо",
			consultBtn: "Получить консультацию",
		},
		items: [
			{
				title: "Мониторинг и позиционирование",
				subtitle:
					"Полный контроль местоположения и маршрутов для <a href='/otrasli/gruzoperevozki/' class='text-[#008744] hover:underline'>грузоперевозчиков</a> в реальном времени.",
				points: [
					"Онлайн-отображение за счет <a href='/gps-monitoring/' class='text-[#008744] hover:underline'>спутникового слежения</a> 24/7",
					"История поездок и маршрутов — <a href='/uslugi/ustanovka-gps/' class='text-[#008744] hover:underline'>установка трекеров</a> за 1 час",
					"Поддержка GPS / ГЛОНАСС / Galileo / BeiDou",
					"LBS-позиционирование по вышкам сотовой связи",
					"Геозоны: вход, выход, контроль нахождения внутри",
					"Контроль отклонений от заданного маршрута",
					"Адресация с точностью до дома и отображение пробок",
				],
			},
			{
				title: "События и уведомления",
				subtitle:
					"Мгновенные оповещения для оперативного реагирования на <a href='/uslugi/predotvrashchenie-khishcheniy/' class='text-[#008744] hover:underline'>саботаж и мошенничество</a>.",
				points: [
					"Уведомления в реальном времени (Push / SMS / Telegram)",
					"Превышение скоростных режимов и опасное вождение",
					"Длительный простой с включенным двигателем",
					"Детекция глушения сигнала (Jamming detection)",
					"Аварийные события (SOS) и детекция удара",
					"Контроль <a href='/otrasli/infrastruktura-zhkkh/' class='text-[#008744] hover:underline'>инфраструктурных объектов</a>",
				],
			},
			{
				title: "Контроль топлива",
				subtitle:
					"Комплексный учёт расхода через <a href='/programmy/fuel-management/' class='text-[#008744] hover:underline'>Fuel & Gas Control</a> и предотвращение махинаций с ГСМ.",
				points: [
					"Высокоточные <a href='/uslugi/datchiki-topliva/' class='text-[#008744] hover:underline'>датчики уровня топлива (ДУТ)</a> (точность 99%)",
					"Прямой контроль потребления через <a href='/kontrol-topliva/' class='text-[#008744] hover:underline'>систему контроля топлива</a>",
					"Интеграция с CAN-шиной и бортовым компьютером",
					"Контроль всех заправок и фиксация сливов",
					"Анализ перерасхода (Норма vs Факт)",
					"Интеллектуальная фильтрация «болтанки» топлива",
				],
			},
			{
				title: "Видео-телематика и AI",
				subtitle:
					"Визуальный контроль дороги и кабины водителя с помощью <a href='/uslugi/videonablyudenie/' class='text-[#008744] hover:underline'>умных камер MDVR</a>.",
				points: [
					"Системы ADAS и DMS для <a href='/video-monitoring/' class='text-[#008744] hover:underline'>видеомониторинга</a> в облаке",
					"DMS: контроль усталости, сна и телефона водителя",
					"ADAS: контроль полосы и опасного сближения",
					"Онлайн-трансляция видео 24/7 и запись (MDVR)",
					"Автоматическая отправка видеофрагментов при ДТП",
				],
			},
			{
				title: "Безопасность грузов",
				subtitle:
					"Защита от краж через <a href='/uslugi/datchiki-dverey/' class='text-[#008744] hover:underline'>датчики открытия дверей</a> и электронные замки.",
				points: [
					"Дистанционное управление электронными замками (E-lock)",
					"Открытие по команде диспетчера или RFID-карте",
					"Скрытый мониторинг автономными закладками",
					"Фотофиксация при несанкционированном вскрытии",
					"Решения для <a href='/otrasli/logisticheskie-operatory/' class='text-[#008744] hover:underline'>логистических операторов</a>",
				],
			},
			{
				title: "Весовой контроль",
				subtitle:
					"Забудьте о штрафах за перегруз с <a href='/uslugi/osevaya-nagruzka/' class='text-[#008744] hover:underline'>датчиками нагрузки на ось</a>.",
				points: [
					"Онлайн-контроль нагрузки на ось тягача и прицепа",
					"Анализ эффективности загрузки транспорта",
					"Контроль работы пневматической и рессорной подвески",
					"Решения для <a href='/otrasli/dorozhnoe-stroitelstvo/' class='text-[#008744] hover:underline'>дорожного строительства</a>",
					"Контроль подвижного состава <a href='/otrasli/zheleznodorozhnyy-transport/' class='text-[#008744] hover:underline'>железных дорог</a>",
				],
			},
			{
				title: "Управление автопарком",
				subtitle:
					"Анализ эффективности и затрат на эксплуатацию через <a href='/programmy/fleetrun/' class='text-[#008744] hover:underline'>Fleetrun</a>.",
				points: [
					"Точный учет пробега и моточасов",
					"Контроль использования техники в нерабочее время",
					"Учет стоимости владения (TCO) и ТО",
					"Цифровой архив затрат на топливо и запчасти",
					"Управление <a href='/otrasli/aeroportovaya-tehnika/' class='text-[#008744] hover:underline'>наземной техникой аэропортов</a>",
				],
			},
			{
				title: "Техническое обслуживание",
				subtitle:
					"Планирование сервисных работ и <a href='/uslugi/vyezdnoe-obsluzhivanie/' class='text-[#008744] hover:underline'>выездное обслуживание</a> техники.",
				points: [
					"Автоматическое планирование ТО по пробегу/часам",
					"Цифровая сервисная книжка и история ремонтов",
					"Удаленная диагностика (коды ошибок DTC)",
					"Решения для <a href='/otrasli/servis-spetstehniki/' class='text-[#008744] hover:underline'>сервисных компаний</a>",
				],
			},
			{
				title: "Eco Drive и безопасность",
				subtitle:
					"Оценка качества вождения через модуль <a href='/programmy/eco-driving/' class='text-[#008744] hover:underline'>Eco-Driving</a> для снижения износа и аварийности.",
				points: [
					"Фиксация резких ускорений, торможений, поворотов",
					"Автоматический скоринг и рейтинг водителей",
					"Снижение износа шин и расхода топлива",
					"Голосовые уведомления водителю в кабине",
				],
			},
			{
				title: "Логистика и доставка",
				subtitle:
					"Оптимизация маршрутов через модуль <a href='/programmy/logistics/' class='text-[#008744] hover:underline'>Logistics</a> для служб доставки.",
				points: [
					"Автоматическое планирование маршрутов доставки",
					"Управление доставкой «последней мили»",
					"Мобильное приложение для курьера",
					"Ссылка «где мой груз?» для <a href='/otrasli/ecommerce-logistika/' class='text-[#008744] hover:underline'>e-commerce клиентов</a>",
				],
			},
			{
				title: "Пассажирские перевозки",
				subtitle:
					"Контроль расписаний через <a href='/programmy/nimbus/' class='text-[#008744] hover:underline'>Nimbus</a> для общественного транспорта и шаттлов.",
				points: [
					"Контроль движения по маршрутам и расписаниям",
					"Автоматический подсчет пассажиропотока",
					"Решения для <a href='/otrasli/obshchestvennyy-transport/' class='text-[#008744] hover:underline'>городских автопарков</a>",
					"Контроль <a href='/otrasli/obshchestvennyy-transport/' class='text-[#008744] hover:underline'>пассажирских перевозок</a> и шаттлов",
				],
			},
			{
				title: "Агро-контроль",
				subtitle:
					"Цифровой контроль полевых работ через <a href='/programmy/hecterra/' class='text-[#008744] hover:underline'>Hecterra</a> для точного земледелия.",
				points: [
					"Расчет обработанной площади (Гектары)",
					"Спутниковые снимки полей и карты культур",
					"Контроль расхода топлива на гектар",
					"Контроль <a href='/uslugi/datchiki-naklona/' class='text-[#008744] hover:underline'>механизмов</a> прицепного оборудования",
				],
			},
			{
				title: "Холодовая цепь",
				subtitle:
					"Мониторинг температурных режимов для <a href='/otrasli/kholodovaya-tsep/' class='text-[#008744] hover:underline'>перевозки скоропортящихся грузов</a>.",
				points: [
					"Контроль при помощи <a href='/uslugi/temperaturnyy-monitoring/' class='text-[#008744] hover:underline'>датчиков температуры</a> и влажности",
					"Беспроводные Bluetooth-датчики без сверления",
					"Уведомления о нарушении режима в реальном времени",
					"Формирование термо-чеков для GDP/FMCG",
				],
			},
			{
				title: "Мобильные сотрудники",
				subtitle:
					"Контроль выездного персонала для <a href='/otrasli/fmcg-distributsiya/' class='text-[#008744] hover:underline'>дистрибуции FMCG</a> через мобильное приложение.",
				points: [
					"GPS-трекинг по смартфону без оборудования",
					"Электронные чек-листы и фото-подтверждение",
					"Планирование заданий и контроль посещения точек",
					"Решения для <a href='/otrasli/sklady-i-indoor/' class='text-[#008744] hover:underline'>складского учёта</a>",
				],
			},
			{
				title: "Шеринг",
				subtitle:
					"Решения для <a href='/otrasli/taksi-i-arenda/' class='text-[#008744] hover:underline'>аренды и такси</a> с дистанционной блокировкой двигателя.",
				points: [
					"Дистанционная разблокировка и блокировка",
					"Ограничение зон поездок и парковок",
					"Контроль заряда батареи для <a href='/otrasli/elektrotransport/' class='text-[#008744] hover:underline'>электротранспорта</a>",
					"Звуковой поиск транспорта",
				],
			},
			{
				title: "Контейнеры и активы",
				subtitle:
					"Отслеживание прицепов и <a href='/otrasli/konteynernye-perevozki/' class='text-[#008744] hover:underline'>контейнеров</a> в международных перевозках.",
				points: [
					"Автономные трекеры (до 3-5 лет работы)",
					"Датчики света для контроля вскрытия",
					"Контроль нахождения на базе и BLE-метки",
					"Мониторинг в <a href='/uslugi/mezhdunarodnyy-monitoring/' class='text-[#008744] hover:underline'>международном роуминге</a>",
				],
			},
			{
				title: "Аналитика и отчётность",
				subtitle:
					"Глубокий анализ данных с учётом <a href='/uslugi/motochasy/' class='text-[#008744] hover:underline'>моточасов</a> для управленческих решений.",
				points: [
					"Гибкий конструктор отчётов (Excel/PDF)",
					"KPI-дашборды для руководителей",
					"Автоматическая рассылка статистики на email",
					"Отчёты для <a href='/otrasli/grazhdanskoe-stroitelstvo/' class='text-[#008744] hover:underline'>строительных компаний</a>",
				],
			},
			{
				title: "Интеграции и API",
				subtitle:
					"Бесшовная интеграция телематики с <a href='/uslugi/erp-integratsiya/' class='text-[#008744] hover:underline'>1С, ERP и CRM</a> вашего бизнеса.",
				points: [
					"Открытый REST API для разработчиков",
					"Готовые интеграции с 1С:УАТ и ERP",
					"Ретрансляция данных в логистические платформы",
					"Решения для <a href='/otrasli/promyshlennoe-stroitelstvo/' class='text-[#008744] hover:underline'>промышленных предприятий</a>",
				],
			},
		],
	},
	uz: {
		seo: {
			title: "GPS-monitoring imkoniyatlari: yoqilg'idan video kuzatuvgacha",
			description:
				"Transport monitoringi tizimida nima mavjud: geozonalar, yoqilg'i nazorati, video-telematika (ADAS/DMS), vazn nazorati va 1C/ERP bilan integratsiya — barcha modullar ro'yxati.",
		},
		header: {
			title: "GPS24 platformasining imkoniyatlari",
			desc: "Avtoparkni boshqarishda uchraydigan har bir vazifa uchun alohida modul: joylashuvni kuzatishdan tortib hisobotlarni avtomatlashtirishgacha. Quyida — ularning to'liq ro'yxati.",
		},
		cta: {
			title: "Tizimni o'z avtoparkingizda sinab ko'rmoqchimisiz?",
			desc: "Bepul demo-kirish orqali platformaning barcha modullarini o'z obyektlaringiz misolida baholang — majburiyatsiz.",
			demoBtn: "Demo so'rash",
			consultBtn: "Konsultatsiya olish",
		},
		items: [
			{
				title: "Monitoring va pozitsiyalash",
				subtitle:
					"Mashina qayerda ekanini emas, qanday harakatlanayotganini biling — <a href='/uz/sohalar/yuk-tashish/' class='text-[#008744] hover:underline'>yuk tashuvchilar</a> uchun ayniqsa muhim imkoniyat.",
				points: [
					"24/7 <a href='/uz/gps-monitoring/' class='text-[#008744] hover:underline'>sum'iy yo'ldosh kuzatuvi</a> orqali onlayn ko'rsatish",
					"Sayohat va marshrut tarixi — 1 soatda <a href='/uz/xizmatlar/gps-qurilma/' class='text-[#008744] hover:underline'>trekerlarni o'rnatish</a>",
					"GPS / GLONASS / Galileo / BeiDou qo'llab-quvvatlash",
					"Uyali aloqa minoralari bo'yicha LBS-pozitsiyalash",
					"Geozonalar: kirish, chiqish, ichkarida bo'lishni nazorat qilish",
					"Belgilangan marshrutdan chetlanishni nazorat qilish",
					"Uy darajasida manzilni aniqlash va tirbandliklarni ko'rsatish",
				],
			},
			{
				title: "Hodisalar va bildirishnomalar",
				subtitle:
					"Muammoni bilib olish uchun hisobotni kutib o'tirmang — tizim <a href='/uz/xizmatlar/firibgarlikka-qarshi/' class='text-[#008744] hover:underline'>sabotaj yoki firibgarlik</a> alomatini shu zahotiyoq xabar qiladi.",
				points: [
					"Real vaqtda bildirishnomalar (Push / SMS / Telegram)",
					"Tezlikni oshirish va xavfli haydash",
					"Dvigatel yoniq holda uzoq turish",
					"Signalni bo'g'ishni aniqlash (Jamming detection)",
					"Favqulodda hodisalar (SOS) va zarbani aniqlash",
					"<a href='/uz/sohalar/infratuzilma/' class='text-[#008744] hover:underline'>Infratuzilma ob'ektlarini</a> nazorat qilish",
				],
			},
			{
				title: "Yoqilg'i nazorati",
				subtitle:
					"Necha litr yonganini emas, qayerga sarflanganini biling — <a href='/uz/yoqilgi-nazorati/' class='text-[#008744] hover:underline'>yoqilg'i nazorati</a> va <a href='/uz/dasturlar/fuel-management/' class='text-[#008744] hover:underline'>Fuel & Gas Control</a> moduli orqali.",
				points: [
					"Yuqori aniqlikdagi <a href='/uz/xizmatlar/yoqilgi-datchiklari/' class='text-[#008744] hover:underline'>yoqilg'i darajasi datchiklari (DUT)</a> (aniqlik 99%)",
					"<a href='/uz/yoqilgi-nazorati/' class='text-[#008744] hover:underline'>Yoqilg'i nazorati tizimi</a> orqali iste'molni bevosita nazorat qilish",
					"CAN-shinasi va bort kompyuteri bilan integratsiya",
					"Barcha yoqilg'i quyish va o'g'riliklarni qayd etish",
					"Ortiqcha sarfni tahlil qilish (Me'yor vs Haqiqat)",
					'Yoqilg\'i "chayqalishi"ni aqlli filtrlash',
				],
			},
			{
				title: "Video-telematika va AI",
				subtitle:
					"Yo'lda nima bo'layotgani ma'lum bo'lsa-da, kabinada nima bo'layotgani ko'rinmasdan qoladi — <a href='/uz/video-monitoring/' class='text-[#008744] hover:underline'>aqlli MDVR kameralari</a> buni ham ko'rsatadi.",
				points: [
					"Bulutli <a href='/uz/video-monitoring/' class='text-[#008744] hover:underline'>videomonitoring</a> uchun ADAS va DMS tizimlari",
					"DMS: haydovchining charchoqligi, uyqusi va telefonidan foydalanishni nazorat qilish",
					"ADAS: qator va xavfli yaqinlashuvni nazorat qilish",
					"24/7 onlayn videotranslyatsiya va yozib olish (MDVR)",
					"YTH holatida video lavhalarni avtomatik jo'natish",
				],
			},
			{
				title: "Yuk xavfsizligi",
				subtitle:
					"Yuk yo'lda kim tomonidan, qachon ochilganini bilib turing — <a href='/uz/xizmatlar/eshik-datchiklari/' class='text-[#008744] hover:underline'>eshik ochilish datchiklari</a> va elektron qulflar yordamida.",
				points: [
					"Elektron qulflarni masofadan boshqarish (E-lock)",
					"Dispetcher buyrug'i yoki RFID-karta orqali ochish",
					"Avtonom mayoqlar bilan yashirin monitoring",
					"Ruxsatsiz ochishda suratga olish",
					"<a href='/uz/sohalar/logistika-operatorlari/' class='text-[#008744] hover:underline'>Logistika operatorlari</a> uchun yechimlar",
				],
			},
			{
				title: "Vazn nazorati",
				subtitle:
					"Yo'l tekshiruv postida kutilmagan jarimaga qolmang — <a href='/uz/xizmatlar/oq-yuklamasi/' class='text-[#008744] hover:underline'>o'qqa tushadigan yuk datchiklari</a> ortiqcha yuklanishni oldindan ko'rsatadi.",
				points: [
					"Tirkama va tortgich o'qiga yuklamani onlayn nazorat qilish",
					"Transportni yuklash samaradorligini tahlil qilish",
					"Pnevmatik va prujinali osmani ishlashini nazorat qilish",
					"<a href='/uz/sohalar/yol-qurilish/' class='text-[#008744] hover:underline'>Yo'l qurilishi</a> uchun yechimlar",
					"<a href='/uz/sohalar/temir-yol/' class='text-[#008744] hover:underline'>Temir yo'l</a> harakatlanuvchi tarkibini nazorat qilish",
				],
			},
			{
				title: "Avtopark boshqaruvi",
				subtitle:
					"Avtoparkka qancha xarajat ketayotganini bitta ekranda ko'ring — <a href='/uz/dasturlar/fleetrun/' class='text-[#008744] hover:underline'>Fleetrun</a> moduli yordamida.",
				points: [
					"Masofa va moto-soatlarni aniq hisobga olish",
					"Ishdan tashqari vaqtda texnikadan foydalanishni nazorat qilish",
					"Egalik qiymati (TCO) va TXni hisobga olish",
					"Yoqilg'i va ehtiyot qismlar xarajatlarining raqamli arxivi",
					"<a href='/uz/sohalar/aeroport-texnikasi/' class='text-[#008744] hover:underline'>Aeroportlarning yer usti texnikasini</a> boshqarish",
				],
			},
			{
				title: "Texnik xizmat ko'rsatish",
				subtitle:
					"TOni «unutib qo'yish» endi muammo emas — tizim eslatib turadi, kerak bo'lsa <a href='/uz/xizmatlar/chiqib-xizmat/' class='text-[#008744] hover:underline'>chiqib xizmat ko'rsatish</a> ham buyurtma qilinadi.",
				points: [
					"Masofa/soatlar bo'yicha TXni avtomatik rejalashtirish",
					"Raqamli servis kitobchasi va ta'mirlash tarixi",
					"Masofaviy diagnostika (DTC xatolik kodlari)",
					"<a href='/uz/sohalar/texnika-xizmati/' class='text-[#008744] hover:underline'>Servis kompaniyalari</a> uchun yechimlar",
				],
			},
			{
				title: "Eco Drive va xavfsizlik",
				subtitle:
					"Qaysi haydovchi mashinani «ayamayotganini» raqamlarda ko'ring — <a href='/uz/dasturlar/eco-driving/' class='text-[#008744] hover:underline'>Eco-Driving</a> moduli har bir keskin manyovrni baholaydi.",
				points: [
					"Keskin tezlashish, tormozlash, burilishlarni qayd etish",
					"Haydovchilar reytingi va avtomatik skoring",
					"Shinalar eskirishi va yoqilg'i sarfini kamaytirish",
					"Kabinadagi haydovchiga ovozli xabarnomalar",
				],
			},
			{
				title: "Logistika va yetkazib berish",
				subtitle:
					"Kuryer eng qisqa yo'ldan yuryaptimi? <a href='/uz/dasturlar/logistics/' class='text-[#008744] hover:underline'>Logistics</a> moduli marshrutni avtomatik hisoblab, vaqtni tejaydi.",
				points: [
					"Yetkazib berish marshrutlarini avtomatik rejalashtirish",
					'"So\'nggi mil" yetkazib berishni boshqarish',
					"Kuryer uchun mobil ilova",
					"<a href='/uz/sohalar/ecommerce-logistika/' class='text-[#008744] hover:underline'>E-commerce mijozlari</a> uchun \"yukim qayerda?\" havolasi",
				],
			},
			{
				title: "Yo'lovchi tashish",
				subtitle:
					"Avtobus jadvaldan chetlashganini yo'lovchidan oldin dispetcher bilsin — <a href='/uz/dasturlar/nimbus/' class='text-[#008744] hover:underline'>Nimbus</a> moduli yordamida.",
				points: [
					"Marshrut va jadvallar bo'yicha harakatni nazorat qilish",
					"Yo'lovchilar oqimini avtomatik hisoblash",
					"<a href='/uz/sohalar/jamoat-transporti/' class='text-[#008744] hover:underline'>Shahar avtoparklari</a> uchun echimlar",
					"<a href='/uz/sohalar/jamoat-transporti/' class='text-[#008744] hover:underline'>Yo'lovchi tashish</a> va shattllarni nazorat qilish",
				],
			},
			{
				title: "Agro-nazorat",
				subtitle:
					"Traktor dalada qancha ishladi va qancha yoqilg'i ketdi? <a href='/uz/dasturlar/hecterra/' class='text-[#008744] hover:underline'>Hecterra</a> aniq dehqonchilik uchun raqamli nazorat beradi.",
				points: [
					"Ishlov berilgan maydonni hisoblash (Gektarlar)",
					"Dalalarning sun'iy yo'ldosh suratlari va ekinlar xaritalari",
					"Gektariga yoqilg'i sarfini nazorat qilish",
					"Tirkama uskunalar <a href='/uz/xizmatlar/qiyalik-datchiklari/' class='text-[#008744] hover:underline'>mexanizmlarini</a> nazorat qilish",
				],
			},
			{
				title: "Sovuq zanjir",
				subtitle:
					"Sovutgich yo'lda o'chib qolganini yetib borgach emas, darhol biling — <a href='/uz/sohalar/sovuq-zanjir/' class='text-[#008744] hover:underline'>tez buziladigan yuklarni tashish</a>da harorat nazorati.",
				points: [
					"<a href='/uz/xizmatlar/harorat-monitoringi/' class='text-[#008744] hover:underline'>Harorat va namlik datchiklari</a> yordamida nazorat",
					"Teshilmasdan o'rnatiladigan Simsiz Bluetooth-datchiklar",
					"Rejim buzilgani haqida real vaqtda ogohlantirishlar",
					"GDP/FMCG uchun termo-cheklarni shakllantirish",
				],
			},
			{
				title: "Mobil xodimlar",
				subtitle:
					"Xizmat avtomobili biriktirilmagan xodimni ham nazoratda tuting — smartfondagi ilova orqali <a href='/uz/sohalar/fmcg-tarqatish/' class='text-[#008744] hover:underline'>sayyor savdo agentlari</a>ning marshrutini kuzating.",
				points: [
					"Uskunasiz smartfon bo'yicha GPS-treking",
					"Elektron chek-listlar va foto-tasdiqlash",
					"Vazifalarni rejalashtirish va nuqtalarga tashrifni nazorat qilish",
					"<a href='/uz/sohalar/omborxona/' class='text-[#008744] hover:underline'>Ombor hisobi</a> uchun yechimlar",
				],
			},
			{
				title: "Shering",
				subtitle:
					"Ijaraga berilgan mashina to'lovsiz ishga tushmasin — dvigatelni masofadan blokirovka qilish <a href='/uz/sohalar/taksi-va-ijara/' class='text-[#008744] hover:underline'>ijara va taksi</a> biznesini himoya qiladi.",
				points: [
					"Masofadan blokdan chiqarish va bloklash",
					"Sayohat va to'xtash zonalarini cheklash",
					"<a href='/uz/sohalar/elektr-transport/' class='text-[#008744] hover:underline'>Elektr transporti</a> uchun batareya zaryadini nazorat qilish",
					"Transportni ovozli izlash",
				],
			},
			{
				title: "Konteynerlar va aktivlar",
				subtitle:
					"Konteyner chegaradan chegaragacha necha kunda yetib borganini to'liq kuzating — xalqaro <a href='/uz/sohalar/konteyner-tashish/' class='text-[#008744] hover:underline'>konteyner tashish</a>da avtonom trekerlar yordamida.",
				points: [
					"Avtonom trekerlar (3-5 yilgacha ishlaydi)",
					"Ochilishni nazorat qilish uchun yorug'lik datchiklari",
					"Bazadagi mavjudlikni nazorat qilish va BLE-metkalar",
					"<a href='/uz/xizmatlar/xalqaro-monitoring/' class='text-[#008744] hover:underline'>Xalqaro roumingda</a> monitoring",
				],
			},
			{
				title: "Analitika va hisobot",
				subtitle:
					"Ma'lumot to'planib qolmasin, qarorga aylansin — <a href='/uz/xizmatlar/motor-soatlari/' class='text-[#008744] hover:underline'>motor-soatlar</a> va boshqa ko'rsatkichlar bo'yicha tayyor hisobotlar.",
				points: [
					"Moslashuvchan hisobot konstruktori (Excel/PDF)",
					"Rahbarlar uchun KPI-dashbordlar",
					"Statistikani elektron pochtaga avtomatik yuborish",
					"<a href='/uz/sohalar/fuqarolik-qurilish/' class='text-[#008744] hover:underline'>Qurilish kompaniyalari</a> uchun hisobotlar",
				],
			},
			{
				title: "Integratsiya va API",
				subtitle:
					"GPS ma'lumotini qo'lda ko'chirib yurishga hojat yo'q — telematika sizning <a href='/uz/xizmatlar/erp-integratsiya/' class='text-[#008744] hover:underline'>1C, ERP yoki CRM</a> tizimingiz bilan avtomatik sinxronlashadi.",
				points: [
					"Dasturchilar uchun ochiq REST API",
					"1C:UAT va ERP bilan tayyor integratsiyalar",
					"Ma'lumotlarni logistika platformalariga qayta uzatish",
					"<a href='/uz/sohalar/sanoat-qurilish/' class='text-[#008744] hover:underline'>Sanoat korxonalari</a> uchun yechimlar",
				],
			},
		],
	},
	en: {
		seo: {
			title: "Monitoring System Features - GPS24.UZ",
			description:
				"Full GPS monitoring system functionality: from fuel control to video telematics and ERP integration.",
		},
		header: {
			title: "GPS24 System Features",
			desc: "A comprehensive set of tools for accurate control, automation, and security of your business.",
		},
		cta: {
			title: "Ready to test the system?",
			desc: "Get free demo access to the platform and evaluate all monitoring capabilities on your objects.",
			demoBtn: "Request Demo",
			consultBtn: "Get Consultation",
		},
		items: [
			{
				title: "Monitoring & Positioning",
				subtitle:
					"Full real-time tracking of location and routes for <a href='/en/industries/trucking/' class='text-[#008744] hover:underline'>truckers</a>.",
				points: [
					"24/7 online displaying via <a href='/en/gps-monitoring/' class='text-[#008744] hover:underline'>satellite tracking</a>",
					"Trip and route history — <a href='/en/services/gps-installation/' class='text-[#008744] hover:underline'>tracker installation</a> in 1 hour",
					"GPS / GLONASS / Galileo / BeiDou support",
					"Cell tower LBS positioning",
					"Geofences: entrance, exit, control inside",
					"Control of route deviations",
					"Address to the building and traffic display",
				],
			},
			{
				title: "Events & Notifications",
				subtitle:
					"Instant alerts for quick response to <a href='/en/services/antifraud/' class='text-[#008744] hover:underline'>sabotage and fraud</a>.",
				points: [
					"Real-time notifications (Push / SMS / Telegram)",
					"Speed limits exceeding and reckless driving",
					"Long idle time with engine on",
					"Jamming detection",
					"SOS events and crash detection",
					"Monitoring of <a href='/en/industries/infrastructure-utilities/' class='text-[#008744] hover:underline'>infrastructure assets</a>",
				],
			},
			{
				title: "Fuel Control",
				subtitle:
					"Comprehensive consumption tracking via <a href='/en/software/fuel-management/' class='text-[#008744] hover:underline'>Fuel & Gas Control</a> and prevention of fuel fraud.",
				points: [
					"High-precision <a href='/en/services/fuel-sensors/' class='text-[#008744] hover:underline'>Fuel Level Sensors (FLS)</a> (99% accuracy)",
					"Direct consumption control via <a href='/en/fuel-control/' class='text-[#008744] hover:underline'>fuel tracking system</a>",
					"Integration with CAN bus and onboard computer",
					"Tracking of all refuels and drain detections",
					"Overconsumption analysis (Norm vs Actual)",
					"Smart filtering of fuel fluctuations",
				],
			},
			{
				title: "Video Telematics & AI",
				subtitle:
					"Visual control of the road and cabin using <a href='/en/services/video-surveillance/' class='text-[#008744] hover:underline'>smart MDVR cameras</a>.",
				points: [
					"ADAS and DMS systems for <a href='/en/video-monitoring/' class='text-[#008744] hover:underline'>cloud video monitoring</a>",
					"DMS: Driver fatigue, sleep, and phone usage monitoring",
					"ADAS: Lane departure and forward collision warnings",
					"24/7 online video broadcast and recording (MDVR)",
					"Automated sending of video clips in case of an accident",
				],
			},
			{
				title: "Cargo Security",
				subtitle:
					"Theft protection through <a href='/en/services/door-sensors/' class='text-[#008744] hover:underline'>door opening sensors</a> and electronic locks.",
				points: [
					"Remote control of electronic locks (E-lock)",
					"Opening upon dispatcher's command or via RFID",
					"Covert monitoring with autonomous beacons",
					"Photo capturing upon unauthorized opening",
					"Solutions for <a href='/en/industries/logistics-providers/' class='text-[#008744] hover:underline'>logistics operators</a>",
				],
			},
			{
				title: "Weight Control",
				subtitle:
					"Forget about overload fines with <a href='/en/services/axle-load/' class='text-[#008744] hover:underline'>axle load sensors</a>.",
				points: [
					"Online monitoring of tractor and trailer axle load",
					"Analysis of vehicle loading efficiency",
					"Control of pneumatic and leaf spring suspension work",
					"Solutions for <a href='/en/industries/road-construction/' class='text-[#008744] hover:underline'>road construction</a>",
					"Control of <a href='/en/industries/railway/' class='text-[#008744] hover:underline'>railway</a> rolling stock",
				],
			},
			{
				title: "Fleet Management",
				subtitle:
					"Analysis of operational efficiency and costs via <a href='/en/software/fleetrun/' class='text-[#008744] hover:underline'>Fleetrun</a>.",
				points: [
					"Accurate accounting of mileage and engine hours",
					"Control of equipment usage during off-hours",
					"Total Cost of Ownership (TCO) and maintenance tracking",
					"Digital archive of fuel and parts costs",
					"Management of <a href='/en/industries/airport-gse/' class='text-[#008744] hover:underline'>airport ground support equipment</a>",
				],
			},
			{
				title: "Maintenance",
				subtitle:
					"Scheduling service operations and <a href='/en/services/on-site-service/' class='text-[#008744] hover:underline'>on-site maintenance</a> for vehicles.",
				points: [
					"Automated maintenance planning by mileage/hours",
					"Digital service book and repair history",
					"Remote diagnostics (DTC trouble codes)",
					"Solutions for <a href='/en/industries/machinery-service/' class='text-[#008744] hover:underline'>service companies</a>",
				],
			},
			{
				title: "Eco Drive & Safety",
				subtitle:
					"Evaluating driving quality through the <a href='/en/software/eco-driving/' class='text-[#008744] hover:underline'>Eco-Driving</a> module to reduce wear and accidents.",
				points: [
					"Detection of harsh accelerations, braking, and cornering",
					"Automated scoring and driver rating",
					"Reducing tire wear and fuel consumption",
					"In-cabin voice notifications for drivers",
				],
			},
			{
				title: "Logistics & Delivery",
				subtitle:
					"Route optimization via the <a href='/en/software/logistics/' class='text-[#008744] hover:underline'>Logistics</a> module for delivery services.",
				points: [
					"Automated planning of delivery routes",
					"Last-mile delivery management",
					"Mobile app for couriers",
					"\"Where is my package?\" link for <a href='/en/industries/ecommerce-logistics/' class='text-[#008744] hover:underline'>e-commerce clients</a>",
				],
			},
			{
				title: "Passenger Transport",
				subtitle:
					"Schedule control via <a href='/en/software/nimbus/' class='text-[#008744] hover:underline'>Nimbus</a> for public transit and shuttles.",
				points: [
					"Tracking movement according to routes and schedules",
					"Automated counting of passenger flow",
					"Solutions for <a href='/en/industries/public-transport/' class='text-[#008744] hover:underline'>city fleets</a>",
					"Tracking of <a href='/en/industries/public-transport/' class='text-[#008744] hover:underline'>passenger transport</a> and shuttles",
				],
			},
			{
				title: "Agro Control",
				subtitle:
					"Digital control of field work via <a href='/en/software/hecterra/' class='text-[#008744] hover:underline'>Hecterra</a> for precision farming.",
				points: [
					"Calculation of treated area (Hectares)",
					"Satellite imagery of fields and crop maps",
					"Monitoring fuel consumption per hectare",
					"Controlling <a href='/en/services/tilt-sensors/' class='text-[#008744] hover:underline'>mechanisms</a> of trailed equipment",
				],
			},
			{
				title: "Cold Chain",
				subtitle:
					"Monitoring temperature conditions for <a href='/en/industries/cold-chain/' class='text-[#008744] hover:underline'>perishable goods transportation</a>.",
				points: [
					"Control with <a href='/en/services/temperature-monitoring/' class='text-[#008744] hover:underline'>temperature</a> and humidity sensors",
					"Wireless Bluetooth sensors without drilling",
					"Real-time alerts on regime violations",
					"Generating thermo-tickets for GDP/FMCG",
				],
			},
			{
				title: "Mobile Employees",
				subtitle:
					"Tracking field staff for <a href='/en/industries/fmcg-distribution/' class='text-[#008744] hover:underline'>FMCG distribution</a> via a mobile app.",
				points: [
					"GPS tracking via smartphone without hardware",
					"Digital checklists and photo confirmations",
					"Task planning and point visitation check",
					"Solutions for <a href='/en/industries/warehouse-indoor/' class='text-[#008744] hover:underline'>warehouse tracking</a>",
				],
			},
			{
				title: "Sharing",
				subtitle:
					"Solutions for <a href='/en/industries/taxi-rent/' class='text-[#008744] hover:underline'>rentals and taxis</a> with remote engine blocking.",
				points: [
					"Remote unlocking and locking",
					"Restricting travel and parking zones",
					"Battery charge monitoring for <a href='/en/industries/ev-fleet/' class='text-[#008744] hover:underline'>EVs</a>",
					"Sound search for vehicles",
				],
			},
			{
				title: "Containers & Assets",
				subtitle:
					"Tracking trailers and <a href='/en/industries/container-transport/' class='text-[#008744] hover:underline'>containers</a> in international transport.",
				points: [
					"Autonomous trackers (up to 3-5 years of battery life)",
					"Light sensors for opening detection",
					"Base presence control and BLE tags",
					"Monitoring in <a href='/en/services/international-monitoring/' class='text-[#008744] hover:underline'>international roaming</a>",
				],
			},
			{
				title: "Analytics & Reporting",
				subtitle:
					"Deep data analysis including <a href='/en/services/engine-hours/' class='text-[#008744] hover:underline'>engine hours</a> for management decisions.",
				points: [
					"Flexible report builder (Excel/PDF)",
					"KPI dashboards for executives",
					"Automated sending of statistics via email",
					"Reports for <a href='/en/industries/civil-construction/' class='text-[#008744] hover:underline'>construction companies</a>",
				],
			},
			{
				title: "Integrations & API",
				subtitle:
					"Seamless telematics integration with your business's <a href='/en/services/erp-integration/' class='text-[#008744] hover:underline'>1C, ERP, and CRM</a>.",
				points: [
					"Open REST API for developers",
					"Ready-made integrations with 1C:UAT and ERP",
					"Retranslation of data to logistics platforms",
					"Solutions for <a href='/en/industries/industrial-construction/' class='text-[#008744] hover:underline'>industrial enterprises</a>",
				],
			},
		],
	},
} as Record<Locale, any>;
