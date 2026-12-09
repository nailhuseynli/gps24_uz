export const softwareContent1 = {
	ru: {
		nimbus: {
			title: "Nimbus",
			heroTitle:
				"Пассажирские перевозки Узбекистана: От «гонок за планом» к точному расписанию",
			heroDesc:
				"Профессиональное решение на базе Wialon для контроля городских автопарков (TSHTX) и частных перевозчиков в регионах. Создание маршрутов, онлайн-мониторинг интервалов и контроль пассажиропотока для перехода на брутто-контракты и повышения качества сервиса.",
			problemsTitle: "Что мешает развитию транспорта в регионах?",
			problems: [
				{
					title: "«Гонки» за пассажиром",
					desc: "Опасное вождение и подрезания ради лишних 2000 сумов, создающие аварийные ситуации на дорогах.",
				},
				{
					title: "Пропуск остановок",
					desc: "Водители срезают маршрут или проезжают мимо остановки, если видят там мало людей (особенно актуально для Дамасов).",
				},
				{
					title: "«Левые» рейсы",
					desc: "Использование служебного автобуса для свадеб или развоза частных грузов после смены.",
				},
				{
					title: "Сокрытие выручки",
					desc: "Без подсчета пассажиров невозможно узнать реальный доход, даже при наличии валидаторов (есть наличная оплата).",
				},
			],
			toolsTitle: "Инструменты для диспетчера и АТП",
			tools: [
				{
					label: "Маршрутизация",
					title: "Геозоны и линии",
					desc: "Создание точных схем движения с контрольными точками. Вы можете нарисовать сложный маршрут по улицам Ташкента или междугороднюю линию. Система зафиксирует любое отклонение.",
				},
				{
					label: "Диспетчерская",
					title: "Онлайн-мониторинг",
					desc: "Единый экран для управления сотнями автобусов. Цветовая индикация статусов: зеленый — по графику, красный — опаздывает, серый — сошел с линии.",
				},
				{
					label: "Пассажиропоток",
					title: "Датчики подсчета",
					desc: "ИК-датчики или видеокамеры над дверями. Wialon считает входящих и выходящих, позволяя сравнить данные с транзакциями карт ATTO или наличной выручкой.",
				},
				{
					label: "Отчетность",
					title: "Данные для субсидий",
					desc: "Автоматическая генерация отчетов для Минтранса: пройденный километраж, регулярность рейсов. Это основа для выплат перевозчикам по новой модели.",
				},
			],
			advantagesTitle: "Преимущества решения",
			advantages: [
				{
					title: "Регулярность",
					desc: "Автобусы ходят ритмично, интервалы соблюдаются.",
				},
				{
					title: "Безопасность",
					desc: "Контроль скоростного режима и стиля вождения.",
				},
				{
					title: "Прозрачность",
					desc: "Точные данные для субсидирования перевозок.",
				},
				{
					title: "Информирование",
					desc: "Данные передаются на электронные табло остановок.",
				},
			],
			faqs: [
				{
					q: "Подходит ли решение для «Дамасов» и маршруток?",
					a: "Да. Для малого транспорта (Damas, Labo, Газель) достаточно установить компактный GPS-трекер. Вы сможете контролировать соблюдение ими маршрута и скоростной режим.",
				},
				{
					q: "Видят ли пассажиры, где едет автобус?",
					a: "Мы можем транслировать данные через API в приложения Yandex Maps, 2GIS, MyBus. Пассажир в телефоне видит, через сколько минут приедет нужный маршрут.",
				},
				{
					q: "Как контролировать «гонки» и резкое торможение?",
					a: "В Wialon встроен модуль Eco-Driving. Он фиксирует резкие разгоны и торможения. На основе этих данных можно поощрять или дисциплинировать водителей.",
				},
				{
					q: "Можно ли интегрировать систему с валидаторами ATTO?",
					a: "Да, возможна интеграция на уровне сервера. Это позволяет сопоставлять данные: где автобус ехал (GPS) и где были произведены оплаты (валидатор).",
				},
				{
					q: "Работает ли автообъявление остановок без интернета?",
					a: "Да. Координаты остановок и аудиофайлы загружаются в память устройства. Объявление срабатывает по геолокации GPS, даже если сеть временно недоступна.",
				},
				{
					q: "Подходит ли решение для междугородних рейсов (например, Ташкент-Бухара)?",
					a: "Абсолютно. Система контролирует прохождение контрольных точек на трассе, время в пути, стоянки на обед и соблюдение режима труда и отдыха водителем.",
				},
				{
					q: "Как быстро внедрить систему в автопарке?",
					a: "Установка оборудования на один автобус занимает около 1-2 часов. Настройка ПО и отрисовка маршрутов для города (например, Чирчик) занимает от 3 до 7 дней.",
				},
			],
			extraBlocks: [
				{
					title: "Конец хаоса на остановках",
					desc: "Для современного города (Ташкент, Самарканд) критически важно, чтобы транспорт ходил по часам. Решение Wialon позволяет видеть реальную картину: где находится каждый автобус (от электробуса до Isuzu), соблюдается ли интервал и сколько людей перевезено.",
				},
				{
					title: "Контроль графика: План / Факт",
					desc: "Главная болезнь транспорта — нарушение интервалов. Водители могут «тянуть резину» на остановках (Куйлюк, Чорсу) или устраивать гонки. Наша система онлайн показывает диспетчеру отклонения, исключая долгое ожидания пассажиров.",
				},
				{
					title: "Автоинформатор и связь с водителем",
					desc: "Wialon делает автобус «говорящим». Система автоматически объявляет остановки по GPS на узбекском, русском и английском языках. Также доступна двусторонняя голосовая связь диспетчера с водителем для оперативных сообщений.",
				},
			],
			ui: {
				requestDemo: "Запросить демо",
				tool: "Инструмент №",
				auto: "Полная автоматизация процесса",
				report: "Мгновенная отчетность",
				faqTitle: "Остались вопросы?",
			},
		},
		hecterra: {
			title: "Hecterra",
			heroTitle: "Hecterra: Цифровой контроль каждого гектара узбекской земли",
			heroDesc:
				"Специализированное решение в экосистеме Wialon для агрокластеров, фермерских хозяйств и МТП Узбекистана. Автоматический расчет обработанных площадей, контроль механизаторов и точный учет расхода топлива на гектар.",
			problemsTitle: "Где теряют деньги агрокластеры Узбекистана?",
			problems: [
				{
					title: "Приписки площадей",
					desc: "Механизатор заявляет 50 га вспашки, а по факту сделал 40 га. Разницу в топливе и зарплате предприятие теряет.",
				},
				{
					title: "«Левые» работы (Шабашки)",
					desc: "Техника уезжает на соседние поля частников. Вы платите за амортизацию и солярку, а прибыль получает водитель.",
				},
				{
					title: "Воровство ГСМ",
					desc: "Сливы топлива во время полевых работ или стоянок, замаскированные под «повышенный расход» из-за тяжелого грунта.",
				},
				{
					title: "Нарушение технологии",
					desc: "Превышение скорости при севе или опрыскивании. В итоге — неравномерные всходы хлопка или ожоги растений, что снижает урожайность.",
				},
			],
			toolsTitle: "Функционал Hecterra для агронома и руководителя",
			tools: [
				{
					label: "Поля и Культуры",
					title: "Электронный паспорт поля",
					desc: "Импорт карт полей из KML/SHP или создание вручную по спутнику. Настройка справочника культур под Узбекистан: хлопчатник (paxta), пшеница (bug'doy), рис (sholi), люцерна, сады. История севооборота сохраняется годами.",
				},
				{
					label: "Обработки",
					title: "Автоматическая фиксация",
					desc: "Система сама находит новые обработки за смену. Агроному не нужно высчитывать их вручную — достаточно проверить предложенные системой данные и нажать кнопку «Подтвердить». Данные мгновенно попадают в отчет.",
				},
				{
					label: "Техника и Агрегаты",
					title: "Учет ширины захвата",
					desc: "Создайте базу прицепного оборудования. Hecterra знает, что у плуга ширина 3 метра, а у опрыскивателя — 24 метра. Это обеспечивает хирургическую точность подсчета гектаров даже на полях сложной формы.",
				},
				{
					label: "Аналитика",
					title: "Отчеты в один клик",
					desc: "Детальная статистика по водителям, сменам, полям и культурам. Сравнивайте эффективность механизаторов: кто тратит меньше топлива на гектар, а кто работает быстрее, но менее качественно.",
				},
			],
			advantagesTitle: "Преимущества решения",
			advantages: [
				{
					title: "Экономия ресурсов",
					desc: "Оплата только за реальную работу, контроль ГСМ на гектар.",
				},
				{
					title: "Интеграция с 1С",
					desc: "Автоматическая выгрузка данных для начисления зарплат и списания материалов.",
				},
				{
					title: "Все регионы",
					desc: "Адаптировано для работы в любых условиях: от Ташкента до Сурхандарьи.",
				},
				{
					title: "Простота",
					desc: "Интуитивный интерфейс, не требующий долгого обучения сотрудников.",
				},
			],
			faqs: [
				{
					q: "Работает ли программа в удаленных районах без интернета?",
					a: "Да. Данные о работе техники накапливаются в памяти GPS-трекера («черный ящик»). Как только трактор возвращается на базу или попадает в зону покрытия GSM, вся история выгружается в Hecterra, и система автоматически рассчитывает обработки задним числом.",
				},
				{
					q: "Поможет ли система бороться с кражей топлива?",
					a: "Безусловно. Hecterra вместе с ДУТ меняет подход к контролю: вы видите расход не на 100 км пути, а литры на гектар обработанной площади.",
				},
				{
					q: "Можно ли связать Hecterra с бухгалтерией и 1C?",
					a: "Да. Агрокластеры часто используют наше решение для автоматизации начисления сдельной зарплаты. Через открытый API данные передаются автоматически.",
				},
				{
					q: "Подходит ли решение для садов и виноградников?",
					a: "Да. В отличие от простых систем, Hecterra отлично справляется не только с хлопковыми полями, но и с интенсивными садами.",
				},
				{
					q: "Откуда система берет границы моих полей?",
					a: "Вы можете импортировать готовые файлы (KML, SHP), нарисовать вручную по карте или создать границы по фактическому треку объезда поля.",
				},
				{
					q: "Нужны ли ставить датчики на прицепное оборудование?",
					a: "Это желательно, но не обязательно. Программа работает по скорости и геозонам, но для максимальной точности используются метки агрегатов.",
				},
				{
					q: "Как контролировать работу в две смены (день/ночь)?",
					a: "Hecterra поддерживает идентификацию водителей (через RFID или ключи iButton).",
				},
			],
			extraBlocks: [
				{
					title: "Прозрачность полей от Ферганской долины до Каракалпакстана",
					desc: "В сельском хозяйстве недостаточно просто видеть «точку на карте». Hecterra закрывает разрыв между агрономом в офисе и механизатором в поле. Учет выработки и севооборот - автоматизированы.",
				},
				{
					title: "Умный алгоритм распознавания обработок",
					desc: "Как отличить перегон техники по дороге от реальной вспашки? Hecterra автоматически анализирует скорость, параметры агрегата и нахождение в геозоне поля.",
				},
				{
					title: "Контроль качества: Пропуски и Перекрытия",
					desc: "Визуализация трека позволяет увидеть качество работы: перекрытия (перерасход) или пропуски (потеря урожая). Система подсвечивает эти зоны на карте.",
				},
			],
			ui: {
				requestDemo: "Запросить демо",
				tool: "Инструмент №",
				auto: "Полная автоматизация процесса",
				report: "Мгновенная отчетность",
				faqTitle: "Остались вопросы?",
			},
		},
		eco_driving: {
			title: "Eco-Driving",
			seoTitle: "Контроль качества вождения (Eco-Driving) | GPS24.UZ",
			seoDesc:
				"Система контроля качества и стиля вождения на базе Wialon: объективная оценка вождения водителей, снижение аварийности и расхода топлива в автопарках Узбекистана.",
			heroTitle:
				"Контроль качества вождения (Eco-Driving): безопасность и экономия топлива для автопарков Узбекистана",
			heroDesc:
				"Профессиональная система контроля качества и стиля вождения на базе Wialon (модуль Eco-Driving). Превратите хаотичную езду в системную экономию: снижение аварийности, сокращение расхода метана и дизеля, продление жизни ходовой части автомобилей.",
			problemsTitle: "Цена агрессивного вождения в Узбекистане",
			problems: [
				{
					title: "Перерасход топлива (Газ/Дизель)",
					desc: "Рваный ритм езды («газ в пол — тормоз») увеличивает потребление метана и бензина на 15–25%.",
				},
				{
					title: "Убитая ходовая часть",
					desc: "Водители не притормаживают перед ямами и «лежачими полицейскими», разбивая подвеску за полгода.",
				},
				{
					title: "Высокая аварийность",
					desc: "Частые ДТП в крупных городах из-за несоблюдения дистанции и резких перестроений.",
				},
				{
					title: "Порча груза",
					desc: "Резкие маневры приводят к бою товара в кузове (актуально для перевозчиков бытовой техники, продуктов питания).",
				},
			],
			toolsTitle: "Инструменты контроля стиля вождения",
			tools: [
				{
					label: "Рейтинг",
					title: "Объективная оценка",
					desc: "Система выставляет каждому водителю балл за выбранный период. Вы сразу видите: кто «Бережливый профи», а кто «Опасный гонщик».",
				},
				{
					label: "Детализация",
					title: "Разбор полетов",
					desc: "На карте отмечены все нарушения. Можно показать водителю: «Вот здесь на перекрестке Беруни ты резко затормозил, создав аварийную ситуацию».",
				},
				{
					label: "Профили",
					title: "Индивидуальный подход",
					desc: "Гибкая настройка под любой транспорт. Создайте строгий профиль для бензовозов и автобусов и более мягкий — для курьеров на легковых авто.",
				},
				{
					label: "Геймификация",
					title: "Мотивация",
					desc: "Используйте Eco-Driving для KPI. Лучшие 3 водителя месяца получают премию, худшие — проходят инструктаж. Это работает эффективнее штрафов.",
				},
			],
			advantagesTitle: "Преимущества решения",
			advantages: [
				{
					title: "Экономия ГСМ",
					desc: "Снижение расхода метана/пропана/дизеля до 15%.",
				},
				{
					title: "Ресурс авто",
					desc: "Колодки и амортизаторы служат в 2 раза дольше.",
				},
				{
					title: "Безопасность",
					desc: "Снижение риска попасть в ДТП по вине водителя.",
				},
				{
					title: "Имидж",
					desc: "Брендированные машины компании не нарушают ПДД.",
				},
			],
			faqs: [
				{
					q: "Нужны ли специальные датчики для оценки вождения?",
					a: "Базовый контроль возможен на любом терминале. Однако для точной фиксации ударов на ямах мы рекомендуем трекеры с качественным акселерометром.",
				},
				{
					q: "Поможет ли система, если мы ездим на метане (CNG)?",
					a: "Да, абсолютно. Стиль вождения влияет на расход газа так же сильно. Плавная езда позволит проезжать больше километров.",
				},
				{
					q: "Учитывает ли система плохие дороги?",
					a: "Да. Вы можете настроить чувствительность. Главная цель — научить водителя снижать скорость перед плохими участками.",
				},
				{
					q: "Как система понимает разницу между Damas и Фурой?",
					a: "В Wialon создаются разные критерии. Для тяжелого транспорта штрафы начисляются даже за небольшие резкие маневры.",
				},
				{
					q: "Можно ли выгрузить отчет для водителя в Telegram?",
					a: "Да. Отчеты можно настроить на автоматическую отправку в PDF. Руководитель может получать сводку.",
				},
				{
					q: "Является ли превышение скорости нарушением Eco-Driving?",
					a: "Да, это главный критерий. Можно настроить штрафы за превышение порога в городе или по конкретным участкам на карте.",
				},
				{
					q: "Как водители реагируют на внедрение системы?",
					a: "Если внедрить бонусы за отсутствие штрафных баллов, водители сами начинают соревноваться в мастерстве.",
				},
			],
			extraBlocks: [
				{
					title:
						"Мониторинг стиля вождения: конец эпохи «лихачества» на дорогах",
					desc: "В условиях плотного трафика Ташкента или сложных трасс, агрессивная езда увеличивает расходы на 30%. Система контроля качества вождения Wialon Eco-Driving анализирует маневры каждого водителя, формируя объективный рейтинг.",
				},
				{
					title: "Как алгоритм видит нарушения?",
					desc: "Система различает типы техники. Резкий разгон, допустимый для легкового авто, будет нарушением для груженой фуры. Фиксируются ускорения, торможения и повороты.",
				},
				{
					title: "Безопасность на горных перевалах",
					desc: "Горные дороги — зона повышенного риска. Контроль стиля вождения отслеживает скорость на спусках и серпантинах. Акселерометр фиксирует боковые перегрузки.",
				},
			],
			ui: {
				requestDemo: "Запросить демо",
				tool: "Инструмент №",
				auto: "Полная автоматизация процесса",
				report: "Мгновенная отчетность",
				faqTitle: "Остались вопросы?",
			},
		},
	},
	uz: {
		nimbus: {
			title: "Nimbus",
			heroTitle:
				"O'zbekistonda yo'lovchi tashish: \"Reja quvish\"dan aniq jadvalgacha",
			heroDesc:
				"Wialon bazasidagi shahar avtoparklari (TSHTX) va viloyatlardagi xususiy tashuvchilarni nazorat qilish uchun professional yechim. Brut-shartnomalarga o'tish va xizmat ko'rsatish sifatini oshirish uchun yo'nalishlar yaratish, oraliqlarni onlayn monitoring qilish va yo'lovchilar oqimini nazorat qilish.",
			problemsTitle:
				"Viloyatlarda transport rivojlanishiga nima to'sqinlik qilmoqda?",
			problems: [
				{
					title: 'Yo\'lovchi uchun "poygalar"',
					desc: "Yo'llarda avariya holatlarini keltirib chiqaradigan va qo'shimcha 2000 so'm uchun xavfli haydash.",
				},
				{
					title: "Bekatlarni o'tkazib yuborish",
					desc: "Haydovchilar marshrutni qisqartiradi yoki kam odamni ko'rsa, bekatdan o'tib ketadi (ayniqsa, Damaslar uchun dolzarb).",
				},
				{
					title: "Noqonuniy qatnovlar",
					desc: "Smenadan keyin xizmat avtobusidan to'ylar yoki xususiy yuklarni tashish uchun foydalanish.",
				},
				{
					title: "Daromadni yashirish",
					desc: "Yo'lovchilarni hisoblamasdan, hatto validatorlar mavjud bo'lganda ham haqiqiy daromadni bilib bo'lmaydi (naqd to'lov mavjud).",
				},
			],
			toolsTitle: "Dispetcher va avtokorxona uchun vositalar",
			tools: [
				{
					label: "Marshrutlashtirish",
					title: "Geozonalar va chiziqlar",
					desc: "Nazorat nuqtalari bilan harakatning aniq sxemalarini yaratish. Siz Toshkent ko'chalari yoki shaharlararo chiziq bo'ylab murakkab yo'nalish chizishingiz mumkin. Tizim har qanday og'ishni qayd etadi.",
				},
				{
					label: "Dispetcherlik",
					title: "Onlayn monitoring",
					desc: "Yuzlab avtobuslarni boshqarish uchun yagona ekran. Holatlarni rangli ko'rsatish: yashil - jadvalga muvofiq, qizil - kechikmoqda, kulrang - yo'nalishdan chiqib ketgan.",
				},
				{
					label: "Yo'lovchilar oqimi",
					title: "Hisoblash datchiklari",
					desc: "Eshiklar tepasida IQ-datchiklar yoki videokameralar. Wialon kiruvchi va chiquvchilarni hisoblab, ATTO kartalari yoki naqd pul tushumlari bilan solishtirish imkonini beradi.",
				},
				{
					label: "Hisobot",
					title: "Subsidiyalar uchun ma'lumotlar",
					desc: "Transport vazirligi uchun avtomatik hisobot yaratish: bosib o'tilgan masofa, qatnovlar muntazamligi. Bu yangi model bo'yicha tashuvchilarga to'lovlar uchun asosdir.",
				},
			],
			advantagesTitle: "Yechim afzalliklari",
			advantages: [
				{
					title: "Muntazamlik",
					desc: "Avtobuslar ritmik harakatlanadi, intervallarga rioya qilinadi.",
				},
				{
					title: "Xavfsizlik",
					desc: "Tezlikni va haydash uslubini nazorat qilish.",
				},
				{
					title: "Shaffoflik",
					desc: "Tashishlarni subsidiyalash uchun aniq ma'lumotlar.",
				},
				{
					title: "Xabardor qilish",
					desc: "Ma'lumotlar bekatlarning elektron tablolariga uzatiladi.",
				},
			],
			faqs: [
				{
					q: 'Yechim "Damas" va yo\'nalishli taksilar uchun mos keladimi?',
					a: "Ha. Kichik transport turlari uchun ixcham GPS-treker o'rnatish kifoya. Siz ularning marshrutga rioya qilishini va tezlikni nazorat qila olasiz.",
				},
				{
					q: "Yo'lovchilar avtobus qayerda ketayotganini ko'radimi?",
					a: "Biz ma'lumotlarni API orqali Yandex Maps, 2GIS, MyBus ilovalariga uzata olamiz. Yo'lovchi telefonida avtobus necha daqiqadan so'ng kelishini ko'radi.",
				},
				{
					q: '"Poygalar" va keskin tormozlanishni qanday nazorat qilish mumkin?',
					a: "Wialon-ga Eco-Driving moduli kiritilgan. U keskin tezlashish va tormozlanishni qayd etadi. Ushbu ma'lumotlar asosida haydovchilarni rag'batlantirish yoki intizomga chaqirish mumkin.",
				},
				{
					q: "Tizimni ATTO validatorlari bilan integratsiya qilish mumkinmi?",
					a: "Ha, server darajasida integratsiya qilish mumkin. Bu avtobus qayerda harakatlanganini (GPS) va to'lovlar qayerda amalga oshirilganini (validator) solishtirish imkonini beradi.",
				},
				{
					q: "Bekatlarni avtomatik e'lon qilish internetsiz ishlaydimi?",
					a: "Ha. Bekat koordinatalari va audio fayllar qurilma xotirasiga yuklanadi. E'lon tarmoq vaqtincha mavjud bo'lmasa ham, GPS geolokatsiyasi orqali ishlaydi.",
				},
				{
					q: "Yechim shaharlararo qatnovlar uchun (masalan, Toshkent-Buxoro) mos keladimi?",
					a: "Albatta. Tizim trasdagi nazorat nuqtalaridan o'tishni, yo'lda bo'lish vaqtini, tushlik uchun to'xtashlarni va mehnat hamda dam olish rejimiga rioya qilishni nazorat qiladi.",
				},
				{
					q: "Avtoparkda tizimni qanchalik tez joriy etish mumkin?",
					a: "Bitta avtobusga uskuna o'rnatish 1-2 soat vaqt oladi. Dasturni sozlash va marshrutlarni chizish 3-7 kun davom etadi.",
				},
			],
			extraBlocks: [
				{
					title: "Bekatlardagi tartibsizlikning oxiri",
					desc: "Zamonaviy shahar uchun transport soat kabi yurishi muhim. Wialon yechimi har bir avtobus qayerdaligini, interval qanday ekanini ko'rish imkonini beradi.",
				},
				{
					title: "Jadvalni nazorat qilish: Reja / Fakt",
					desc: "Transportning asosiy kasalligi - intervallarning buzilishi. Haydovchilar bekatlarda vaqtni cho'zishi yoki poyga uyushtirishi mumkin. Tizim, yo'lovchilar uzoq kutishining oldini oladi.",
				},
				{
					title: "Avtoinformator va haydovchi bilan aloqa",
					desc: "Wialon avtobusni \"so'zlovchi\" qiladi. Tizim avtomatik ravishda bekatlarni e'lon qiladi. Shuningdek, operativ xabarlar uchun ikki tomonlama ovozli aloqa mavjud.",
				},
			],
			ui: {
				requestDemo: "Demo so'rash",
				tool: "№-vositasi",
				auto: "Jarayonlarni to'liq avtomatlashtirish",
				report: "Tezkor hisobot",
				faqTitle: "Savollar bormi?",
			},
		},
		hecterra: {
			title: "Hecterra",
			heroTitle:
				"Hecterra: O'zbekistonning har bir gektar yerini raqamli nazorat qilish",
			heroDesc:
				"Agroklasterlar, fermer xo'jaliklari va O'zbekistonning MTP uchun Wialon ekotizimidagi ixtisoslashtirilgan yechimi. Ishlangan maydonlarni avtomatik hisoblash, mexanizatorlarni va <strong>yoqilg'i sarfini nazorat qilish</strong>.",
			problemsTitle: "Agroklasterlar qayerda pul yo'qotmoqda?",
			problems: [
				{
					title: "Maydonlarni qo'shib yozish",
					desc: "Mexanizator 50 gektar shudgor haqida hisobot beradi, amalda esa 40 gektar bajargan. Korxona yoqilg'i va maoshdagi farqni yo'qotadi.",
				},
				{
					title: "Noqonuniy ishlar (Shabashka)",
					desc: "Texnika xususiy shaxslarning yerlariga ketadi. Siz amortizatsiya va yonilg'i uchun to'laysiz, foydani esa haydovchi oladi.",
				},
				{
					title: "Yoqilg'i o'g'irlash",
					desc: "Daladagi ishlar yoki bekatlar vaqtida yonilg'i to'kilishi tuproqning og'irligi tufayli \"kattalashgan iste'mol\" sifatida ko'rsatiladi.",
				},
				{
					title: "Texnologiyani buzish",
					desc: "Ekish yoki purkash paytida tezlikni oshirish, natijada o'simlikning kuyishi va hosilning kamayishiga yordam beradi.",
				},
			],
			toolsTitle: "Agronom va rahbar uchun Hecterra funksionalligi",
			tools: [
				{
					label: "Dalalar va Ekinlar",
					title: "Dalalarning elektron pasporti",
					desc: "Dalalar xaritalarini import qilish yoki qo'lda yaratish imkoniyati. Ekinlarning tarixi yillar davomida saqlanadi.",
				},
				{
					label: "Ishlov berish",
					title: "Avtomatik qayd etish",
					desc: "Tizim o'zi o'zgarishlarni tekshiradi. Agronomga faqat \"Tasdiqlash\" tugmasini bosish kifoya, va hisobotlar avtomatik bo'ladi.",
				},
				{
					label: "Texnika va Agregatlar",
					title: "Kenglikni hisobga olish",
					desc: "Texnikalarning bazasini yaratish. Tizim qamrov uzunligini bilib har bir soha uchun yerni hisoblab beradi.",
				},
				{
					label: "Analitika",
					title: "Bir marta bosish orqali hisobotlar",
					desc: "Haydovchilar, smenalar, dalalar bo'yicha batafsil statistika, va yoqilg'i analizi qilingan holatni ekranda namoyish bo'lishi.",
				},
			],
			advantagesTitle: "Yechimning afzalliklari",
			advantages: [
				{
					title: "Resurslarni tejash",
					desc: "Faqat haqiqiy ish va yoqilg'i sarfi uchun pul to'lash.",
				},
				{
					title: "1C bilan integratsiya",
					desc: "Moliyaviy axborotning osongina yengilligi va avtomatik uzatish.",
				},
				{
					title: "Barcha mintaqalar",
					desc: "O'zbekistonda uzoq bo'lmagan ekstremal holatda har qanday vaziyatga tayyor.",
				},
				{
					title: "Oddiylik",
					desc: "Oson o'qiladigan va tezkor foydalanilish vositasi.",
				},
			],
			faqs: [
				{
					q: "Dastur uzoq hududlarda internetsiz ishlaydimi?",
					a: "Ha! Barcha ma'lumotlar saqlab qoladi va GSM to'sig'dan o'tgan moment avtomatik ravishda onlaynga sinxronizatsiya bo'lib yoziladi.",
				},
				{
					q: "Tizim yonilg'i o'g'irlash bilan kurashadimi?",
					a: "Yo'q demasangiz ishonchli nazoratga ega, bu sizning yoqilg'i miqdori yo'kolishingiz uchun eng muhim vosita hisoblanadi.",
				},
				{
					q: "Hecterra buxgalteriya bilan ulanishi mumkinmi?",
					a: "Ha, yechimi hamma imkoniyatli ERP bilan ishlashga, shuningdek hisoblash bilan tizimlariga ishlashga mo'ljallangan holda ochiq API yordam beradi.",
				},
				{
					q: "Yechim bog'lar va uzumzorlar uchun mos keladimi?",
					a: "Meni hayqiriqni aytganda nafasini sochar darajada gektarlarning ko'rinishi bering - barchasida murakkab jarayonlar e'tibor qilinadi.",
				},
				{
					q: "Dala chegaralari qayerdan boshlanib hisoblaydi?",
					a: "Hamma xarita formatlarida chizishingiz va to'ydirilishingiz mumkin - siz imzo berasiz o'zi hisoblanadi.",
				},
				{
					q: "Tirkama ustiga uskuna o'rnatish lozimmi?",
					a: "Shart emas deb tavsiya qilaman. GPS bilan ishlaydi lekin maksimal sifatda datchik kerak deb bo'lishim mumkin.",
				},
				{
					q: "Ikki smenalik kun rejasiga muvofiqliyormi?",
					a: "Sizning RFIDingiz yoki iButton identifikatsiyasiz ishlaydigan holda boshlaydi.",
				},
			],
			extraBlocks: [
				{
					title: "Ekspertlar ko'zida shaffof dalalar",
					desc: "Agronom va mexanizatorlar o'rtasida bo'lib jaryonlar yopiladi, tizim biz uchun ishonchli.",
				},
				{
					title: "Aqliy algoritm o'qish",
					desc: "Qanday tez yursada asboblarni tekshiradigan moslamaga ishlaydi va uning faoliyatiga nisbatan sezgir yordam bo'ladi.",
				},
				{
					title: "Sifat nazorati: O'ldirilgan joylar",
					desc: "Dala hududiga muvaffaqiyat etishini chiroyli holda monitor bo'ladiki barchasi qog'ozsiz.",
				},
			],
			ui: {
				requestDemo: "Demo so'rash",
				tool: "№-vositasi",
				auto: "Jarayonlarni to'liq avtomatlashtirish",
				report: "Tezkor hisobot",
				faqTitle: "Savollar bormi?",
			},
		},
		eco_driving: {
			title: "Eco-Driving",
			seoTitle: "Haydash uslubini nazorat qilish (Eco-Driving) | GPS24.UZ",
			seoDesc:
				"Wialon asosida haydash sifati va uslubini nazorat qilish tizimi: haydovchilarni obyektiv baholash, baxtsiz hodisalar va yoqilg'i sarfini kamaytirish O'zbekiston avtoparklari uchun.",
			heroTitle:
				"Haydash uslubini nazorat qilish (Eco-Driving): O'zbekiston avtoparklari uchun xavfsizlik va yoqilg'i tejash",
			heroDesc:
				"Haydash sifati va uslubini nazorat qilish uchun professional modul (Eco-Driving). Tartibsiz haydashni tizimli tejamkorlikka aylantiring: baxtsiz hodisalar sonini kamaytirish, metan va dizel sarfini qisqartirish, transport vositalari yurish qismi umrini uzaytirish.",
			problemsTitle: "Tajovuzkor haydashning O'zbekistondagi narxi",
			problems: [
				{
					title: "Xarajatning o'sish sabablari",
					desc: "Og'ir va qo'rquv bo'lish hisoblanadi, mashinaning narxi yuqori oshganini aniqlab isbotlaymiz",
				},
				{
					title: "O'zgartirilishi mumkinligi",
					desc: "Xarakati keskin bu sababini hal eting va barcha avvaligi muddatga tozalab ishlating.",
				},
				{
					title: "Yo'l xavfsizlish",
					desc: "Turli tomonda o'yin ko'rsatish mumkin holatlar turoqqa.",
				},
				{
					title: "Yuk buzilishi",
					desc: "Xatolikga ega bo'lib maxsulot xizmatiga putur tarqatadi.",
				},
			],
			toolsTitle: "Haydash uslubini nazorat qilish vositalari",
			tools: [
				{
					label: "Reyting",
					title: "O'zini o'zi baholash",
					desc: "Tizim aniq ravishda barchaga mos hisoblashda ishtirob bo'lib yaxshi xulosalar.",
				},
				{
					label: "Detallashuvchi",
					title: "Avtotuman bahsli nuqtalari",
					desc: "Tormoz haqida shikoyatlar topganiga aniq ma'lumot qoldiring.",
				},
				{
					label: "Profillar",
					title: "Xususiy tanlash",
					desc: "Tizimning tezkor rejalari mos ko'tarilgan bo'lsa darhol ishlatsangiz bo'ladi.",
				},
				{
					label: "Motivatsiya",
					title: "Mukofot tizimi",
					desc: "Zo'r haydovchilarni topshirishda foydasi keng!",
				},
			],
			advantagesTitle: "Yechim afzalliklari",
			advantages: [
				{
					title: "GCM tejaladi",
					desc: "Yaxshi yonilg'i pastlanish tezkor hisob xududiga 15% gacha yoqiladi",
				},
				{
					title: "Xizmat uzayishi",
					desc: "Zaxira asboblar xizmati yana 2 marta uzoq tortilur.",
				},
				{
					title: "Xavfsizlik",
					desc: "Omon bo'lgan o'yindan o'tib, kelajak yaxshilashda bo'lmaydi",
				},
				{
					title: "Nufuzi",
					desc: "Kompaniyangiz yashin sifatiga yaxshi muvaffaqiyat.",
				},
			],
			faqs: [
				{
					q: "Xavfsizlik qanday bo'lgan xolda o'rinida datchik qo'shilmasligi",
					a: "Zarurat bo'limi yoq, eng kerakli va uning kuchiga mo'llashni tekshirish ham tavsiya qilingan.",
				},
				{
					q: "Gaz bor vaqtida tizim to'gri o'qishi",
					a: "Ha bular gaz borligini avval biladi lekin avvaldan foydasini yodini qaytaradi.",
				},
				{
					q: "Zahmatli yo'llardanchi?",
					a: "Datchiklar faqat teshish borini xulosalab uning barchasi sifatiga yuzalanadi.",
				},
				{
					q: "Tugmalash Damas va Fura bilib harakat",
					a: "Har ikkisi har xil parametrda, chunki og'ir mashina yodiga olishi avval bor!",
				},
				{
					q: "Telegram bilan aloqa kelishuvi",
					a: "To'gri natijalarni bir daqiqada hisobotga o'zgartiring va shunchalar boshqa soatlardan keladi.",
				},
				{
					q: "Tezlik oshishi bo'yicha",
					a: "Yaxshi javob bu - to'xtash shartligi deb bilishni o'zi bu yechim bo'ladi.",
				},
				{
					q: "O'zi bu holatlarni haydovchilar nimaga munosib ko'radi?",
					a: "Eng asosiysi o'zini yaxshi tomonga yo'llantirish raqobatlash bozoriga qatnashishi sifatida baholansa!",
				},
			],
			extraBlocks: [
				{
					title: "Xavfli avtosiga alvido",
					desc: "Eng zo'r yo'l yoqa toshkentda transport poygasida bir o'rinni egallab kuchi yetganlar tez yursin va to'xtatildi.",
				},
				{
					title: "Algoritm nima nufuzini belgilaydi",
					desc: "Shikast bo'lish va tormoz teshishi, og'irligida yopiladi.",
				},
				{
					title: "Xavfsiz tom uchun xizmat - Kamchik tepaligi",
					desc: "Harakatlanish pastlangani bo'lsada ekotizim qiyin erlarda bo'lib qoladi.",
				},
			],
			ui: {
				requestDemo: "Demo so'rash",
				tool: "№-vositasi",
				auto: "Jarayonlarni to'liq avtomatlashtirish",
				report: "Tezkor hisobot",
				faqTitle: "Savollar bormi?",
			},
		},
	},
	en: {
		nimbus: {
			title: "Nimbus",
			heroTitle:
				"Passenger Transport in Uzbekistan: From 'racing for plan' to precise scheduling",
			heroDesc:
				"Professional solution based on Wialon for controlling city fleets (TSHTX) and private carriers in the regions. Route creation, online interval monitoring, and passenger flow control to transition to gross contracts and improve service quality.",
			problemsTitle:
				"What hinders the development of transport in the regions?",
			problems: [
				{
					title: "Racing for passengers",
					desc: "Dangerous driving and cutting off for an extra 2000 sums, creating emergency situations on the roads.",
				},
				{
					title: "Skipping stops",
					desc: "Drivers cut the route or pass by a stop if they see few people there (especially relevant for Damas).",
				},
				{
					title: "Off-book trips",
					desc: "Using a service bus for weddings or private cargo delivery after a shift.",
				},
				{
					title: "Hiding revenue",
					desc: "Without passenger counting, it is impossible to know the real income, even with validators.",
				},
			],
			toolsTitle: "Tools for Dispatchers and Fleets",
			tools: [
				{
					label: "Routing",
					title: "Geofences and Lines",
					desc: "Create accurate movement schemes with control points. You can draw a complex route through the streets of Tashkent. The system records any deviation.",
				},
				{
					label: "Dispatcher",
					title: "Online Monitoring",
					desc: "A single screen to manage hundreds of buses. Color coding of statuses: green - on schedule, red - late, grey - off line.",
				},
				{
					label: "Passenger Flow",
					title: "Counting Sensors",
					desc: "IR sensors or video cameras above doors. Wialon counts entering and exiting, allowing comparison with ATTO card transactions.",
				},
				{
					label: "Reporting",
					title: "Data for Subsidies",
					desc: "Automatic generation of reports for the Ministry of Transport: mileage, trip regularity. This is the basis for payments to carriers.",
				},
			],
			advantagesTitle: "Solution Advantages",
			advantages: [
				{
					title: "Regularity",
					desc: "Buses run rhythmically, intervals are met.",
				},
				{ title: "Safety", desc: "Speed limits and driving style control." },
				{
					title: "Transparency",
					desc: "Accurate data for subsidizing transport.",
				},
				{
					title: "Informing",
					desc: "Data is transmitted to electronic bus stop displays.",
				},
			],
			faqs: [
				{
					q: "Is the solution suitable for Damas and minibuses?",
					a: "Yes. For small transport, it is enough to install a compact GPS tracker. You can monitor route compliance and speed.",
				},
				{
					q: "Do passengers see where the bus is going?",
					a: "We can broadcast data via API to Yandex Maps, 2GIS, MyBus apps. A passenger can see in how many minutes the bus will arrive.",
				},
				{
					q: "How to control 'racing' and hard braking?",
					a: "Wialon has a built-in Eco-Driving module. It records sharp accelerations and braking. Based on these data, you can encourage or discipline drivers.",
				},
				{
					q: "Can the system be integrated with ATTO validators?",
					a: "Yes, server-level integration is possible. This allows comparing data: where the bus drove (GPS) and where payments were made (validator).",
				},
				{
					q: "Does the auto-announcer work without the Internet?",
					a: "Yes. Stop coordinates and audio files are loaded into the device memory via GPS geolocation.",
				},
				{
					q: "Is it suitable for intercity routes?",
					a: "Absolutely. The system controls passing control points on the highway, travel time, and driver's work/rest schedule.",
				},
				{
					q: "How fast is the implementation?",
					a: "Equipment installation takes 1-2 hours per bus. Software setup and route drawing takes 3 to 7 days.",
				},
			],
			extraBlocks: [
				{
					title: "End of Chaos at Stops",
					desc: "For modern cities, it is critically important that transport runs strictly according to schedule. Wialon shows the real picture.",
				},
				{
					title: "Schedule Control: Plan vs Fact",
					desc: "The main disease of transport is interval violations. Drivers may stretch time or organize races. The system shows deviations online.",
				},
				{
					title: "Auto-announcer and Driver Communication",
					desc: "Wialon makes the bus 'talking'. The system automatically announces stops in Uzbek, Russian, and English.",
				},
			],
			ui: {
				requestDemo: "Request Demo",
				tool: "Tool №",
				auto: "Full Process Automation",
				report: "Instant Reporting",
				faqTitle: "Any Questions?",
			},
		},
		hecterra: {
			title: "Hecterra",
			heroTitle: "Hecterra: Digital control of every hectare in Uzbekistan",
			heroDesc:
				"A specialized solution in the Wialon ecosystem for agro-clusters, farms, and machine-tractor parks. Automatic calculation of cultivated areas, mechanizer control, and fuel consumption accounting per hectare.",
			problemsTitle: "Where do agro-clusters lose money?",
			problems: [
				{
					title: "Area Overstatements",
					desc: "A mechanizer claims 50 ha of plowing, but actually did 40 ha. The company loses the difference in fuel and salary.",
				},
				{
					title: "Side Jobs",
					desc: "Machinery goes to neighboring private fields. You pay for depreciation and diesel, and the driver gets the profit.",
				},
				{
					title: "Fuel Theft",
					desc: "Fuel drains during fieldwork or stops, masked as 'increased consumption' due to heavy soil.",
				},
				{
					title: "Technology Violations",
					desc: "Speeding during sowing or spraying. As a result - uneven cotton emergence or plant burns, which reduces yield.",
				},
			],
			toolsTitle: "Hecterra functionality for Agronomists",
			tools: [
				{
					label: "Fields & Crops",
					title: "Electronic Field Passport",
					desc: "Import field maps from KML/SHP or create manually by satellite. Setup crop directory for Uzbekistan. Crop rotation history is preserved.",
				},
				{
					label: "Cultivations",
					title: "Automatic Fixing",
					desc: "The system itself finds new cultivations per shift. The agronomist just needs to check the proposed data and click 'Confirm'.",
				},
				{
					label: "Machinery",
					title: "Implement Width Accounting",
					desc: "Create a database of trailed equipment. Hecterra knows the working width to ensure surgical precision of hectare calculation.",
				},
				{
					label: "Analytics",
					title: "One-Click Reports",
					desc: "Detailed statistics on drivers, shifts, fields, and crops. Compare the efficiency of mechanizers.",
				},
			],
			advantagesTitle: "Solution Advantages",
			advantages: [
				{
					title: "Resource Savings",
					desc: "Payment only for actual work, fuel control per hectare.",
				},
				{
					title: "1C Integration",
					desc: "Automatic data export for payroll calculation and material write-offs.",
				},
				{
					title: "All Regions",
					desc: "Adapted to work in any conditions from Tashkent to Surkhandarya.",
				},
				{
					title: "Simplicity",
					desc: "Intuitive interface that does not require long employee training.",
				},
			],
			faqs: [
				{
					q: "Does the program work without the internet?",
					a: "Yes. Data is accumulated in the GPS tracker's memory. As soon as there's a GSM signal, history uploads.",
				},
				{
					q: "Will the system help fight fuel theft?",
					a: "Absolutely. You see consumption not per 100km, but liters per hectare of cultivated area.",
				},
				{
					q: "Can Hecterra be integrated with accounting and ERP?",
					a: "Yes. Agro-clusters often use our open API for automated payrolls.",
				},
				{
					q: "Is the solution suitable for orchards?",
					a: "Yes. Hecterra perfectly handles not only large cotton fields but also intensive orchards.",
				},
				{
					q: "Where does the system get field boundaries?",
					a: "Import KML/SHP, draw manually via satellite map, or track actual boundary driving.",
				},
				{
					q: "Do we need sensors for trailed equipment?",
					a: "It's optional but recommended. Hecterra can use GPS and speed, but sensors provide max accuracy.",
				},
				{
					q: "How to control two-shift work?",
					a: "Hecterra supports driver identification via RFID or iButton keys for precise tracking.",
				},
			],
			extraBlocks: [
				{
					title: "Transparent Fields",
					desc: "Hecterra closes the gap between the agronomist in the office and the mechanizer in the field.",
				},
				{
					title: "Smart Recognition Algorithm",
					desc: "Hecterra automatically distinguishes a tractor driving on the road from actual plowing based on speed and implement usage.",
				},
				{
					title: "Quality Control: Skips and Overlaps",
					desc: "Tractor track visualization shows overlaps (overspending) and skips (yield loss). The system highlights these zones.",
				},
			],
			ui: {
				requestDemo: "Request Demo",
				tool: "Tool №",
				auto: "Full Process Automation",
				report: "Instant Reporting",
				faqTitle: "Any Questions?",
			},
		},
		eco_driving: {
			title: "Eco-Driving",
			seoTitle: "Driver Behaviour Monitoring (Eco-Driving) | GPS24.UZ",
			seoDesc:
				"Driver behaviour monitoring and driving quality control system on Wialon: objective driver scoring, lower accident rates and fuel savings for fleets in Uzbekistan.",
			heroTitle:
				"Driver Behaviour Monitoring (Eco-Driving): Safety and Fuel Savings for Fleets in Uzbekistan",
			heroDesc:
				"A professional driver behaviour monitoring and driving quality control module (Eco-Driving). Turn chaotic driving into systemic savings based on telemetry data: fewer accidents, lower fuel consumption, longer vehicle lifespan.",
			problemsTitle: "The Price of Aggressive Driving in Uzbekistan",
			problems: [
				{
					title: "Fuel Overconsumption",
					desc: "Erratic driving increases methane and gasoline consumption by 15-25%.",
				},
				{
					title: "Damaged Suspension",
					desc: "Drivers don't slow down before potholes, destroying suspension in six months.",
				},
				{
					title: "High Accident Rate",
					desc: "Frequent accidents due to lack of distance and sudden lane changes.",
				},
				{
					title: "Cargo Damage",
					desc: "Sharp maneuvers lead to damaged goods in the truck.",
				},
			],
			toolsTitle: "Driver Behaviour Monitoring Tools",
			tools: [
				{
					label: "Rating",
					title: "Objective Assessment",
					desc: "The system assigns each driver a score for a selected period. You can easily spot the 'pro' and the 'reckless'.",
				},
				{
					label: "Details",
					title: "Flight Debriefing",
					desc: "All violations are marked on the map. Show the driver exactly where they made a dangerous maneuver.",
				},
				{
					label: "Profiles",
					title: "Individual Approach",
					desc: "Flexible settings for any transport. Strict profile for fuel trucks, softer for couriers.",
				},
				{
					label: "Gamification",
					title: "Motivation",
					desc: "Use Eco-Driving for KPIs. The top 3 drivers get a bonus, the worst get training.",
				},
			],
			advantagesTitle: "Solution Advantages",
			advantages: [
				{
					title: "Fuel Saving",
					desc: "Reduce methane/diesel consumption up to 15%.",
				},
				{
					title: "Vehicle Life",
					desc: "Brake pads and shock absorbers last 2 times longer.",
				},
				{
					title: "Safety",
					desc: "Reduce the risk of getting into a preventable accident.",
				},
				{
					title: "Image",
					desc: "Branded company cars do not violate traffic rules.",
				},
			],
			faqs: [
				{
					q: "Do we need special sensors for eco-driving?",
					a: "Basic control is possible on any tracker. For pothole detection, acceleration sensors are recommended.",
				},
				{
					q: "Does the system help if we run on methane (CNG)?",
					a: "Yes, driving style affects gas consumption just as much. Smooth driving gives 30-50 km more per refill.",
				},
				{
					q: "Does the system consider bad roads?",
					a: "Yes, you can adjust the sensitivity. The goal is to teach the driver to slow down before bad sections.",
				},
				{
					q: "How does the system distinguish a minivan from a heavy truck?",
					a: "In Wialon, different criteria are created based on vehicle inertia and weight limits.",
				},
				{
					q: "Can we export reports to Telegram?",
					a: "Yes. Reports can be automated to send PDFs containing top violations directly.",
				},
				{
					q: "Is speeding an Eco-Driving violation?",
					a: "Yes, it's a main criterion based on specific threshold limits.",
				},
				{
					q: "How do drivers react?",
					a: "If you introduce bonuses for no penalty points, drivers compete in mastery.",
				},
			],
			extraBlocks: [
				{
					title: "End of the Reckless Era",
					desc: "Aggressive driving increases costs by 30%. Eco-Driving analyzes braking and cornering, forming an objective rating.",
				},
				{
					title: "How Does the Algorithm Work?",
					desc: "It differentiates vehicle types. A sharp acceleration allowed for a car is a violation for a heavy truck.",
				},
				{
					title: "Safety on Mountain Passes",
					desc: "Mountain roads are high-risk zones. Eco-Driving controls descent speeds and lateral acceleration.",
				},
			],
			ui: {
				requestDemo: "Request Demo",
				tool: "Tool №",
				auto: "Full Process Automation",
				report: "Instant Reporting",
				faqTitle: "Any Questions?",
			},
		},
	},
} as any;
