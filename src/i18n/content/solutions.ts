// Тексты страниц решений: GPS-мониторинг, контроль топлива, видеонаблюдение.
// Написаны для GPS24 заново. Цифр о компании (объекты, клиенты, годы)
// здесь нет намеренно: добавляйте только подтверждённые.
import type { LandingContent, Localized } from "./landing-types";

const ctaRu = {
	tag: "Расчёт стоимости",
	title: "Посчитаем подключение вашего автопарка",
	desc: "Оставьте заявку: уточним задачи, подберём оборудование и пришлём предложение со стоимостью.",
};
const ctaUz = {
	tag: "Narxni hisoblash",
	title: "Avtoparkingizni ulash narxini hisoblab beramiz",
	desc: "Ariza qoldiring: vazifalarni aniqlaymiz, uskunani tanlaymiz va narxi ko'rsatilgan taklifni yuboramiz.",
};

export const gpsMonitoringContent: Localized<LandingContent> = {
	ru: {
		meta: {
			title: "GPS-мониторинг транспорта в Узбекистане | GPS24.UZ",
			description:
				"Онлайн-контроль автопарка: местоположение, маршруты, пробег, стоянки и стиль вождения. Установка трекеров, настройка отчётов и уведомлений.",
		},
		hero: {
			eyebrow: "GPS-мониторинг",
			title: "Каждая машина — на карте, каждый рейс — в отчёте",
			lead: "Видно, где транспорт сейчас, куда он ехал и сколько стоял. Система сама замечает отклонения и присылает уведомления, поэтому диспетчеру не нужно весь день смотреть в экран.",
			points: [
				"Координаты в реальном времени",
				"История поездок за любой период",
				"Уведомления о нарушениях",
			],
			cta: "Рассчитать стоимость",
			secondary: { label: "Оборудование", page: "equipment_hub" },
		},
		blocks: [
			{
				type: "cards",
				eyebrow: "Возможности",
				title: "Что вы видите в системе",
				items: [
					{
						icon: "map",
						title: "Положение на карте",
						text: "Место, скорость и направление каждой машины. Сразу видно, включено ли зажигание и когда трекер последний раз выходил на связь.",
					},
					{
						icon: "route",
						title: "История маршрутов",
						text: "Трек за день, неделю или месяц: где ехал, где останавливался и сколько стоял с работающим двигателем.",
					},
					{
						icon: "geofence",
						title: "Геозоны",
						text: "Отметьте склады, объекты и адреса клиентов. Система запишет въезд, выезд и время, проведённое внутри.",
					},
					{
						icon: "gauge",
						title: "Стиль вождения",
						text: "Превышения скорости, резкие разгоны и торможения. По рейтингу водителей видно, кто бережёт машину, а кто нет.",
					},
					{
						icon: "bell",
						title: "Уведомления",
						text: "Съезд с маршрута, стоянка дольше нормы, поездка в нерабочее время — сообщение приходит в момент события.",
					},
					{
						icon: "report",
						title: "Отчёты",
						text: "Пробег, моточасы, поездки и стоянки в Excel и PDF. Нужные отчёты можно получать на почту по расписанию.",
					},
				],
			},
			{
				type: "split",
				tone: "gray",
				eyebrow: "Доступ",
				title: "С компьютера и со смартфона",
				text: [
					"Руководитель видит сводку по всему парку, диспетчер — подробности по каждой машине. Работать можно в браузере или в мобильном приложении.",
					"Права настраиваются по сотрудникам: бухгалтерия получает отчёты, механик — моточасы и пробег, а водители видят только свою машину.",
				],
				bullets: [
					"Права доступа по сотрудникам и группам",
					"Ссылка на машину для клиента на время доставки",
					"Выгрузка данных в учётные системы",
				],
				visual: "dashboard",
			},
			{
				type: "steps",
				eyebrow: "Подключение",
				title: "Как мы подключаем автопарк",
				items: [
					{
						title: "Разбираем задачи",
						text: "Узнаём, что нужно контролировать, считаем технику по типам и подбираем трекеры и датчики.",
					},
					{
						title: "Устанавливаем",
						text: "Монтируем оборудование и проверяем, что трекер передаёт данные корректно.",
					},
					{
						title: "Настраиваем",
						text: "Заводим машины, водителей, геозоны и уведомления. Собираем отчёты под вашу структуру.",
					},
					{
						title: "Обучаем",
						text: "Показываем сотрудникам, как работать с системой, и остаёмся на связи после запуска.",
					},
				],
			},
		],
		faq: {
			items: [
				{
					question: "Можно ли поставить трекер скрытно?",
					answer: "Да. Трекер устанавливается за панелью, и водитель его не видит. Если питание трекера отключат, система это зафиксирует и пришлёт уведомление.",
				},
				{
					question: "Как часто обновляются координаты?",
					answer: "Интервал задаётся в настройках трекера. В движении обычно это от нескольких секунд до минуты, на стоянке реже — так меньше расходуется трафик.",
				},
				{
					question: "Что будет, если пропадёт мобильная связь?",
					answer: "Трекер сохранит точки в памяти и передаст их, когда связь восстановится. Пробелов в истории поездки не будет.",
				},
				{
					question: "Нужна ли трекеру своя SIM-карта?",
					answer: "Да, трекер передаёт данные через мобильную сеть. Подходящий тариф подскажем при подключении.",
				},
			],
		},
		cta: ctaRu,
	},
	uz: {
		meta: {
			title: "O'zbekistonda transport GPS-monitoringi | GPS24.UZ",
			description:
				"Avtoparkni onlayn nazorat qilish: joylashuv, marshrutlar, yurgan masofa, to'xtashlar va haydash uslubi. Treker o'rnatish, hisobot va bildirishnomalarni sozlash.",
		},
		hero: {
			eyebrow: "GPS-monitoring",
			title: "Har bir mashina — xaritada, har bir reys — hisobotda",
			lead: "Transport hozir qayerdaligi, qayerga borgani va qancha turgani ko'rinib turadi. Tizim og'ishlarni o'zi sezadi va xabar yuboradi, shuning uchun dispetcher kun bo'yi ekranga qarab o'tirishi shart emas.",
			points: [
				"Real vaqtda koordinatalar",
				"Istalgan davr uchun safarlar tarixi",
				"Qoidabuzarliklar haqida xabarlar",
			],
			cta: "Narxni hisoblash",
			secondary: { label: "Uskunalar", page: "equipment_hub" },
		},
		blocks: [
			{
				type: "cards",
				eyebrow: "Imkoniyatlar",
				title: "Tizimda nimani ko'rasiz",
				items: [
					{
						icon: "map",
						title: "Xaritadagi joylashuv",
						text: "Har bir mashinaning joyi, tezligi va yo'nalishi. O't oldirish yoqilganmi va treker oxirgi marta qachon aloqaga chiqqani darhol ko'rinadi.",
					},
					{
						icon: "route",
						title: "Marshrutlar tarixi",
						text: "Kun, hafta yoki oy uchun trek: qayerdan yurgan, qayerda to'xtagan va dvigatel ishlab turgan holda qancha turgan.",
					},
					{
						icon: "geofence",
						title: "Geozonalar",
						text: "Omborlar, obyektlar va mijozlar manzillarini belgilang. Tizim kirish, chiqish va ichkarida o'tkazilgan vaqtni yozib boradi.",
					},
					{
						icon: "gauge",
						title: "Haydash uslubi",
						text: "Tezlikni oshirish, keskin tezlanish va tormozlash. Haydovchilar reytingidan kim mashinani asrayotgani ko'rinadi.",
					},
					{
						icon: "bell",
						title: "Bildirishnomalar",
						text: "Marshrutdan chiqish, me'yordan uzoq to'xtash, ish vaqtidan tashqari safar — xabar voqea sodir bo'lgan zahoti keladi.",
					},
					{
						icon: "report",
						title: "Hisobotlar",
						text: "Yurgan masofa, motosoatlar, safarlar va to'xtashlar Excel va PDF formatida. Kerakli hisobotlarni jadval bo'yicha pochtaga olish mumkin.",
					},
				],
			},
			{
				type: "split",
				tone: "gray",
				eyebrow: "Kirish",
				title: "Kompyuterdan ham, smartfondan ham",
				text: [
					"Rahbar butun avtopark bo'yicha umumiy ko'rinishni, dispetcher esa har bir mashina tafsilotlarini ko'radi. Brauzerda yoki mobil ilovada ishlash mumkin.",
					"Huquqlar xodimlar bo'yicha sozlanadi: buxgalteriya hisobotlarni, mexanik motosoat va yurgan masofani oladi, haydovchilar esa faqat o'z mashinasini ko'radi.",
				],
				bullets: [
					"Xodimlar va guruhlar bo'yicha kirish huquqlari",
					"Yetkazib berish vaqtida mijoz uchun mashinaga havola",
					"Ma'lumotlarni hisob tizimlariga eksport qilish",
				],
				visual: "dashboard",
			},
			{
				type: "steps",
				eyebrow: "Ulanish",
				title: "Avtoparkni qanday ulaymiz",
				items: [
					{
						title: "Vazifalarni aniqlaymiz",
						text: "Nimani nazorat qilish kerakligini bilib olamiz, texnikani turlari bo'yicha hisoblaymiz va treker hamda datchiklarni tanlaymiz.",
					},
					{
						title: "O'rnatamiz",
						text: "Uskunani montaj qilamiz va treker ma'lumotlarni to'g'ri uzatayotganini tekshiramiz.",
					},
					{
						title: "Sozlaymiz",
						text: "Mashinalar, haydovchilar, geozonalar va bildirishnomalarni kiritamiz. Hisobotlarni tuzilmangizga moslaymiz.",
					},
					{
						title: "O'rgatamiz",
						text: "Xodimlarga tizimda ishlashni ko'rsatamiz va ishga tushirilgandan keyin ham aloqada qolamiz.",
					},
				],
			},
		],
		faq: {
			items: [
				{
					question: "Trekerni yashirin o'rnatish mumkinmi?",
					answer: "Ha. Treker panel ortiga o'rnatiladi va haydovchi uni ko'rmaydi. Agar treker quvvati uzilsa, tizim buni qayd etadi va xabar yuboradi.",
				},
				{
					question: "Koordinatalar qanchalik tez-tez yangilanadi?",
					answer: "Interval treker sozlamalarida belgilanadi. Harakat paytida odatda bir necha soniyadan bir daqiqagacha, to'xtab turganda esa kamroq — shunda trafik kam sarflanadi.",
				},
				{
					question: "Mobil aloqa yo'qolsa nima bo'ladi?",
					answer: "Treker nuqtalarni xotirasida saqlaydi va aloqa tiklanganda uzatadi. Safar tarixida bo'shliqlar qolmaydi.",
				},
				{
					question: "Trekerga alohida SIM-karta kerakmi?",
					answer: "Ha, treker ma'lumotlarni mobil tarmoq orqali uzatadi. Mos tarifni ulash paytida maslahat beramiz.",
				},
			],
		},
		cta: ctaUz,
	},
};

export const fuelControlContent: Localized<LandingContent> = {
	ru: {
		meta: {
			title: "Контроль топлива на транспорте и спецтехнике | GPS24.UZ",
			description:
				"Датчики уровня топлива и данные CAN-шины: заправки, сливы и фактический расход по каждой машине. Тарировка баков и отчёты по нормам.",
		},
		hero: {
			eyebrow: "Контроль топлива",
			title: "Сколько залили, сколько сожгли и куда делось остальное",
			lead: "Датчик в баке или данные бортового компьютера показывают реальный расход. Каждая заправка и каждый слив отмечаются на графике с местом и временем.",
			points: [
				"График уровня топлива",
				"Заправки и сливы на карте",
				"Расход против нормы",
			],
			cta: "Рассчитать стоимость",
			secondary: { label: "Установка датчиков", page: "services_hub" },
		},
		blocks: [
			{
				type: "cards",
				eyebrow: "Возможности",
				title: "Что показывает система",
				items: [
					{
						icon: "fuel",
						title: "Уровень в баке",
						text: "Датчик измеряет уровень постоянно. По графику видно, как менялось топливо за поездку, смену или месяц.",
					},
					{
						icon: "droplet",
						title: "Заправки",
						text: "Объём, время и место каждой заправки. Видно, сколько на самом деле попало в бак.",
					},
					{
						icon: "alert",
						title: "Сливы",
						text: "Резкое падение уровня на стоянке система отмечает как слив и сразу присылает уведомление.",
					},
					{
						icon: "chart",
						title: "Нормы расхода",
						text: "Фактический расход на 100 км или на моточас сравнивается с нормой отдельно по каждой машине.",
					},
					{
						icon: "card",
						title: "Топливные карты",
						text: "Заправки по картам сверяются с данными датчика. Расхождения попадают в отчёт.",
					},
					{
						icon: "cpu",
						title: "CAN-шина",
						text: "У современных машин уровень и расход можно читать из бортового компьютера, без вмешательства в бак.",
					},
				],
			},
			{
				type: "split",
				tone: "gray",
				eyebrow: "Выбор способа",
				title: "Датчик в баке или CAN-шина",
				text: [
					"CAN-шина подходит, если у машины есть заводской датчик уровня и она на гарантии: сверлить и врезаться никуда не нужно.",
					"Погружной датчик точнее. Его тарируют под конкретный бак, и он замечает небольшие сливы. Для грузовиков, спецтехники и генераторов обычно выбирают его.",
				],
				bullets: [
					"Тарировка бака при установке",
					"Пломбы на датчике и разъёмах",
					"Дизель и бензин, баки любой формы",
				],
				visual: "fuel",
			},
			{
				type: "steps",
				eyebrow: "Запуск",
				title: "Как запускаем контроль топлива",
				items: [
					{
						title: "Подбор",
						text: "Смотрим технику и баки, решаем, где ставить датчик, а где хватит данных CAN.",
					},
					{
						title: "Монтаж и тарировка",
						text: "Устанавливаем датчик, заливаем бак порциями и строим таблицу объёма под его форму.",
					},
					{
						title: "Нормы",
						text: "Задаём нормы расхода и пороги для уведомлений о сливах и подозрительных заправках.",
					},
					{
						title: "Отчёты",
						text: "Настраиваем отчёты по расходу, заправкам и сливам и рассылку ответственным.",
					},
				],
			},
		],
		faq: {
			items: [
				{
					question: "Насколько точно датчик измеряет топливо?",
					answer: "Точность зависит от формы бака и качества тарировки. Тарировку проводим при установке, поэтому на графике видны и небольшие сливы.",
				},
				{
					question: "Подходит ли это для генераторов и ёмкостей?",
					answer: "Да. Датчик ставится в любую ёмкость, а расход считается по моточасам.",
				},
				{
					question: "Нужно ли сверлить бак?",
					answer: "Для погружного датчика — да. Отверстие делается аккуратно и герметизируется. Если хватает данных CAN, бак не трогаем.",
				},
				{
					question: "А если машина на газу?",
					answer: "Для газовых баллонов используют датчики давления. Подберём вариант под вашу технику.",
				},
			],
		},
		cta: ctaRu,
	},
	uz: {
		meta: {
			title: "Transport va maxsus texnikada yoqilg'i nazorati | GPS24.UZ",
			description:
				"Yoqilg'i darajasi datchiklari va CAN-shina ma'lumotlari: har bir mashina bo'yicha quyish, to'kish va haqiqiy sarf. Baklarni tarirovka qilish va me'yorlar bo'yicha hisobotlar.",
		},
		hero: {
			eyebrow: "Yoqilg'i nazorati",
			title: "Qancha quyildi, qancha yondi va qolgani qayerga ketdi",
			lead: "Bakdagi datchik yoki bort kompyuteri ma'lumotlari haqiqiy sarfni ko'rsatadi. Har bir quyish va to'kish joyi va vaqti bilan grafikda belgilanadi.",
			points: [
				"Yoqilg'i darajasi grafigi",
				"Xaritada quyish va to'kishlar",
				"Me'yorga nisbatan sarf",
			],
			cta: "Narxni hisoblash",
			secondary: { label: "Datchik o'rnatish", page: "services_hub" },
		},
		blocks: [
			{
				type: "cards",
				eyebrow: "Imkoniyatlar",
				title: "Tizim nimani ko'rsatadi",
				items: [
					{
						icon: "fuel",
						title: "Bakdagi daraja",
						text: "Datchik darajani doimiy o'lchaydi. Grafikda safar, smena yoki oy davomida yoqilg'i qanday o'zgargani ko'rinadi.",
					},
					{
						icon: "droplet",
						title: "Quyishlar",
						text: "Har bir quyishning hajmi, vaqti va joyi. Bakka aslida qancha tushgani ko'rinadi.",
					},
					{
						icon: "alert",
						title: "To'kishlar",
						text: "To'xtash joyida darajaning keskin pasayishini tizim to'kish deb belgilaydi va darhol xabar yuboradi.",
					},
					{
						icon: "chart",
						title: "Sarf me'yorlari",
						text: "100 km yoki bir motosoatga haqiqiy sarf har bir mashina bo'yicha alohida me'yor bilan solishtiriladi.",
					},
					{
						icon: "card",
						title: "Yoqilg'i kartalari",
						text: "Kartalar orqali quyishlar datchik ma'lumotlari bilan solishtiriladi. Farqlar hisobotga tushadi.",
					},
					{
						icon: "cpu",
						title: "CAN-shina",
						text: "Zamonaviy mashinalarda daraja va sarfni bakka aralashmasdan bort kompyuteridan o'qish mumkin.",
					},
				],
			},
			{
				type: "split",
				tone: "gray",
				eyebrow: "Usulni tanlash",
				title: "Bakdagi datchikmi yoki CAN-shinami",
				text: [
					"Agar mashinada zavod datchigi bo'lsa va u kafolatda bo'lsa, CAN-shina mos keladi: hech narsani teshish shart emas.",
					"Botiriladigan datchik aniqroq. U aniq bir bakka moslab tarirovka qilinadi va kichik to'kishlarni ham sezadi. Yuk mashinalari, maxsus texnika va generatorlar uchun odatda shuni tanlashadi.",
				],
				bullets: [
					"O'rnatishda bakni tarirovka qilish",
					"Datchik va ulagichlarga plomba",
					"Dizel va benzin, istalgan shakldagi baklar",
				],
				visual: "fuel",
			},
			{
				type: "steps",
				eyebrow: "Ishga tushirish",
				title: "Yoqilg'i nazoratini qanday yo'lga qo'yamiz",
				items: [
					{
						title: "Tanlash",
						text: "Texnika va baklarni ko'rib chiqamiz, qayerga datchik qo'yish, qayerda CAN ma'lumotlari yetarli ekanini hal qilamiz.",
					},
					{
						title: "Montaj va tarirovka",
						text: "Datchikni o'rnatamiz, bakni qismlab to'ldiramiz va uning shakliga mos hajm jadvalini tuzamiz.",
					},
					{
						title: "Me'yorlar",
						text: "Sarf me'yorlarini va to'kish hamda shubhali quyishlar haqidagi xabarlar chegarasini belgilaymiz.",
					},
					{
						title: "Hisobotlar",
						text: "Sarf, quyish va to'kishlar bo'yicha hisobotlarni hamda mas'ullarga yuborishni sozlaymiz.",
					},
				],
			},
		],
		faq: {
			items: [
				{
					question: "Datchik yoqilg'ini qanchalik aniq o'lchaydi?",
					answer: "Aniqlik bak shakliga va tarirovka sifatiga bog'liq. Tarirovkani o'rnatish paytida o'tkazamiz, shuning uchun grafikda kichik to'kishlar ham ko'rinadi.",
				},
				{
					question: "Bu generatorlar va idishlar uchun mos keladimi?",
					answer: "Ha. Datchik istalgan idishga o'rnatiladi, sarf esa motosoatlar bo'yicha hisoblanadi.",
				},
				{
					question: "Bakni teshish kerakmi?",
					answer: "Botiriladigan datchik uchun — ha. Teshik ehtiyotkorlik bilan ochiladi va germetiklanadi. Agar CAN ma'lumotlari yetarli bo'lsa, bakka tegmaymiz.",
				},
				{
					question: "Mashina gazda yursa-chi?",
					answer: "Gaz ballonlari uchun bosim datchiklari ishlatiladi. Texnikangizga mos variantni tanlab beramiz.",
				},
			],
		},
		cta: ctaUz,
	},
};

export const videoMonitoringContent: Localized<LandingContent> = {
	ru: {
		meta: {
			title: "Видеонаблюдение на транспорте | GPS24.UZ",
			description:
				"Камеры и видеорегистраторы для грузовиков, автобусов и спецтехники: онлайн-просмотр, архив с привязкой к маршруту, разбор ДТП и контроль груза.",
		},
		hero: {
			eyebrow: "Видеонаблюдение",
			title: "Видно дорогу, кабину и груз — вживую и в записи",
			lead: "Регистратор пишет видео с нескольких камер. Онлайн-просмотр и архив открываются там же, где GPS-трек, поэтому нужный момент находится за минуту.",
			points: [
				"Онлайн-просмотр с камер",
				"Архив с привязкой к треку",
				"Запись опасных событий",
			],
			cta: "Рассчитать стоимость",
			secondary: { label: "GPS-мониторинг", page: "gps_monitoring" },
		},
		blocks: [
			{
				type: "cards",
				eyebrow: "Возможности",
				title: "Для чего ставят камеры",
				items: [
					{
						icon: "video",
						title: "Онлайн-просмотр",
						text: "Подключитесь к камере любой машины, когда нужно проверить ситуацию прямо сейчас.",
					},
					{
						icon: "archive",
						title: "Архив записей",
						text: "Записи хранятся на регистраторе. Фрагмент можно найти по времени или по точке на треке.",
					},
					{
						icon: "eye",
						title: "Контроль водителя",
						text: "Камера в кабине помогает разбирать спорные ситуации, телефон за рулём и усталость.",
					},
					{
						icon: "shield",
						title: "Разбор ДТП",
						text: "Запись дороги — объективное доказательство при разборе аварий и претензий.",
					},
					{
						icon: "package",
						title: "Сохранность груза",
						text: "Камера в кузове показывает погрузку, выгрузку и открытие дверей в пути.",
					},
					{
						icon: "bus",
						title: "Пассажирский транспорт",
						text: "Камеры в салоне автобуса — для безопасности пассажиров и спокойствия водителя.",
					},
				],
			},
			{
				type: "split",
				tone: "gray",
				eyebrow: "Вместе с GPS",
				title: "Видео и трек в одном окне",
				text: [
					"Камеры работают в связке с GPS-мониторингом. Если на треке есть событие — резкое торможение, превышение скорости или открытие двери, — запись этого момента открывается в один клик.",
					"Начать можно с одной камеры на дорогу, а потом добавить камеры в кабину, салон или кузов.",
				],
				bullets: [
					"Несколько камер на одну машину",
					"Запись днём и ночью",
					"Архив на карте памяти или диске регистратора",
				],
				visual: "video",
				link: { label: "Подробнее о GPS-мониторинге", page: "gps_monitoring" },
			},
		],
		faq: {
			items: [
				{
					question: "Сколько хранится архив?",
					answer: "Зависит от объёма карты памяти или диска и от числа камер. Регистратор хранит записи за несколько дней и перезаписывает самые старые.",
				},
				{
					question: "Нужен ли постоянный интернет?",
					answer: "Для онлайн-просмотра — да, через мобильную сеть. Запись на регистратор идёт и без связи.",
				},
				{
					question: "Можно ли начать с одной камеры?",
					answer: "Да. Обычно начинают с камеры на дорогу и добавляют остальные, когда становится понятно, где они нужнее.",
				},
			],
		},
		cta: ctaRu,
	},
	uz: {
		meta: {
			title: "Transportda videokuzatuv | GPS24.UZ",
			description:
				"Yuk mashinalari, avtobuslar va maxsus texnika uchun kameralar va videoregistratorlar: onlayn ko'rish, marshrutga bog'langan arxiv, YTH tahlili va yuk nazorati.",
		},
		hero: {
			eyebrow: "Videokuzatuv",
			title: "Yo'l, kabina va yuk ko'rinib turadi — jonli va yozuvda",
			lead: "Registrator bir nechta kameradan video yozadi. Onlayn ko'rish va arxiv GPS-trek bilan bir joyda ochiladi, shuning uchun kerakli lahza bir daqiqada topiladi.",
			points: [
				"Kameralardan onlayn ko'rish",
				"Trekka bog'langan arxiv",
				"Xavfli hodisalarni yozib olish",
			],
			cta: "Narxni hisoblash",
			secondary: { label: "GPS-monitoring", page: "gps_monitoring" },
		},
		blocks: [
			{
				type: "cards",
				eyebrow: "Imkoniyatlar",
				title: "Kameralar nima uchun o'rnatiladi",
				items: [
					{
						icon: "video",
						title: "Onlayn ko'rish",
						text: "Vaziyatni hoziroq tekshirish kerak bo'lganda istalgan mashinaning kamerasiga ulaning.",
					},
					{
						icon: "archive",
						title: "Yozuvlar arxivi",
						text: "Yozuvlar registratorda saqlanadi. Kerakli parchani vaqt yoki trekdagi nuqta bo'yicha topish mumkin.",
					},
					{
						icon: "eye",
						title: "Haydovchi nazorati",
						text: "Kabinadagi kamera bahsli vaziyatlarni, rul ortida telefon va charchoqni tahlil qilishga yordam beradi.",
					},
					{
						icon: "shield",
						title: "YTH tahlili",
						text: "Yo'l yozuvi avariyalar va da'volarni ko'rib chiqishda xolis dalil bo'ladi.",
					},
					{
						icon: "package",
						title: "Yuk xavfsizligi",
						text: "Kuzovdagi kamera yuklash, tushirish va yo'lda eshiklar ochilishini ko'rsatadi.",
					},
					{
						icon: "bus",
						title: "Yo'lovchi transporti",
						text: "Avtobus salonidagi kameralar — yo'lovchilar xavfsizligi va haydovchi xotirjamligi uchun.",
					},
				],
			},
			{
				type: "split",
				tone: "gray",
				eyebrow: "GPS bilan birga",
				title: "Video va trek bitta oynada",
				text: [
					"Kameralar GPS-monitoring bilan birga ishlaydi. Agar trekda hodisa bo'lsa — keskin tormozlash, tezlikni oshirish yoki eshik ochilishi — o'sha lahza yozuvi bir bosishda ochiladi.",
					"Yo'lga qaratilgan bitta kameradan boshlab, keyin kabina, salon yoki kuzov kameralarini qo'shish mumkin.",
				],
				bullets: [
					"Bitta mashinaga bir nechta kamera",
					"Kunduzi va kechasi yozish",
					"Arxiv registratorning xotira kartasi yoki diskida",
				],
				visual: "video",
				link: { label: "GPS-monitoring haqida batafsil", page: "gps_monitoring" },
			},
		],
		faq: {
			items: [
				{
					question: "Arxiv qancha saqlanadi?",
					answer: "Xotira kartasi yoki disk hajmiga va kameralar soniga bog'liq. Registrator bir necha kunlik yozuvlarni saqlaydi va eng eskilarini ustidan yozadi.",
				},
				{
					question: "Doimiy internet kerakmi?",
					answer: "Onlayn ko'rish uchun — ha, mobil tarmoq orqali. Registratorga yozish aloqasiz ham davom etadi.",
				},
				{
					question: "Bitta kameradan boshlash mumkinmi?",
					answer: "Ha. Odatda yo'l kamerasidan boshlanadi, qolganlari esa qayerda ko'proq kerakligi aniq bo'lganda qo'shiladi.",
				},
			],
		},
		cta: ctaUz,
	},
};
