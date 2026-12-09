import type { Locale } from "../types";

export const fuelControlContent = {
	ru: {
		seo: {
			title:
				"Контроль топлива на транспорте: мониторинг расхода ГСМ | GPS24.UZ",
			description:
				"Система мониторинга топлива: датчики уровня в баке, контроль заправок и сливов, интеграция с топливными картами и 1С. Снижение расходов на ГСМ до 40%.",
		},
		hero: {
			breadcrumbs: "Контроль топлива",
			title: "Тотальный контроль топлива: Дизель, Бензин и Метан",
			description:
				"Комплексная экосистема для снижения затрат на ГСМ до 40%. От высокоточных датчиков в баке до интеграции с топливными картами и 1С. Исключите сливы, недоливы на АЗС и махинации с чеками в вашем автопарке.",
			ctaBtn: "Запросить аудит",
		},
		intro: {
			title: "Превращаем «Черную дыру» в прозрачную бухгалтерию",
			desc: "В структуре расходов транспортной компании Узбекистана топливо занимает первое место. Но знаете ли вы, сколько литров реально сгорело в двигателе, а сколько «ушло налево»? Мы предлагаем не просто установку датчиков, а многоуровневую систему защиты:",
			items: [
				"<strong>Физический уровень:</strong> Умные датчики (ДУТ, Расходомеры, Датчики давления газа).",
				"<strong>Цифровой уровень:</strong> Аналитика Wialon, отсеивающая ложные сливы из-за колебаний на плохих дорогах.",
				"<strong>Финансовый уровень:</strong> Сверка с чеками АЗС и топливными картами (UNG, Lukoil).",
			],
		},
		tech: {
			title: "Технологии против хищений: ДУТ vs CAN vs Расходомеры",
			desc: "Нет универсального решения для всех. Мы подбираем оборудование под тип техники:",
			items: [
				"<strong>Емкостные ДУТ (L.L.S.):</strong> «Золотой стандарт» для грузовиков и спецтехники. Погрешность <1%. Видят заправку, слив и расход.",
				"<strong>Расходомеры (Direct/Diff):</strong> Врезаются в топливную магистраль. Считают каждый грамм, прошедший через форсунки. Идеально для карьерной техники и дизель-генераторов, где бак имеет сложную форму или сливают через «обратку».",
				"<strong>Бесконтактные считыватели (CAN):</strong> Для гарантийных и легковых авто (Chevrolet), где нельзя сверлить бак. Данные берутся из бортового компьютера.",
			],
		},
		problems: {
			title: "Анатомия топливного мошенничества",
			desc: "Водители придумывают новые способы обмана каждый год. Наша система выявляет даже самые изощренные схемы:",
			items: [
				{
					title: "Слив через «обратку»",
					desc: "Топливо отводится тонкой струйкой во время движения. ДУТ фиксирует аномально высокий расход, а расходомер показывает разницу между подачей и возвратом.",
				},
				{
					title: "«Левые» чеки (Обналичка)",
					desc: "Водитель покупает чек на 200 литров, а заливает 150. Система покажет: по чеку +200, по датчику +150. Разницу оплачивает водитель.",
				},
				{
					title: "Недолив Метана",
					desc: "На АГНКС закачивают газ с низким давлением или «горячий» газ. Датчики давления покажут реальную массу топлива.",
				},
				{
					title: "Подкрутка моточасов",
					desc: "Работа на холостых оборотах для списания топлива по норме.",
				},
			],
		},
		tabsSection: {
			title: "Решения под каждый вид топлива",
			tabs: [
				{
					id: "diesel",
					label: "Дизель",
					title: "Емкостные датчики уровня",
					desc: "Высокоточные зонды из авиационного алюминия. Встроенная термокомпенсация (актуально для жары +50°C). Антивандальная защита и пломбировка исключают вмешательство.",
				},
				{
					id: "metan",
					label: "Метан",
					title: "Контроль давления газа",
					desc: "Уникальное решение для Узбекистана. Цифровой манометр передает данные о давлении в баллонах. Вы видите заправки, расход и остаток газа, что позволяет планировать рейсы без остановок.",
				},
				{
					id: "benzin",
					label: "Бензин",
					title: "Данные бортового компьютера",
					desc: "Для таксопарков и торговых представителей на Cobalt/Gentra. Считывание штатного датчика уровня и расхода форсунок через OBDII или CAN-шину. Безопасно и без потери гарантии.",
				},
				{
					id: "stationary",
					label: "Стационарные емкости",
					title: "Ведомственные АЗС",
					desc: "Контроль топливохранилищ и цистерн на базе. Автоматизация выдачи топлива по картам RFID. Вы точно знаете, кто, когда и сколько залил в свой бензовоз.",
				},
			],
			variantLabel: "Вариант #",
			readyLabel: "Готово к установке",
		},
		integration: {
			title: "Интеграция с бухгалтерией и картами",
			desc: "Данные мониторинга не должны оставаться только на карте. Мы замыкаем контур управления.",
			items: [
				"<strong>Интеграция с 1С:</strong> Пробег и фактический расход топлива автоматически попадают в путевые листы 1С:Бухгалтерия.",
				"<strong>Топливные карты:</strong> Загрузка транзакций от операторов (UNG Petro, Saneg). Система автоматически подсвечивает подозрительные транзакции: например, карта использована в Ташкенте, а машина находится в Самарканде.",
			],
		},
		benefits: {
			title: "Почему выбирают нас",
			items: [
				{
					title: "Окупаемость 2 месяца",
					desc: "Возврат инвестиций за счет исключения воровства.",
				},
				{
					title: "Дисциплина",
					desc: "Водители перестают сливать, зная о тотальном контроле.",
				},
				{
					title: "Технический аудит",
					desc: "Выявление неисправных двигателей с повышенным расходом.",
				},
				{
					title: "Экология",
					desc: "Снижение выбросов за счет сокращения холостого хода и оптимизации маршрутов.",
				},
			],
		},
		steps: {
			title: "Как мы работаем",
			items: [
				{
					title: "Анализ парка",
					desc: "Подбираем решение под ваш тип топлива и техники.",
				},
				{
					title: "Монтаж и тарировка",
					desc: "Устанавливаем датчики и калибруем баки с точностью 99%.",
				},
				{
					title: "Запуск контроля",
					desc: "Настраиваем отчеты в Wialon и 1С для онлайн-мониторинга.",
				},
			],
		},
		faq: {
			title: "Вопросы о контроле топлива",
			items: [
				{
					question: "Можно ли обмануть датчик топлива магнитом?",
					answer:
						"Нет. Современные цифровые датчики не реагируют на магнитное поле. Попытка воздействия электрошокером приведет к выходу из строя предохранителя, но память датчика сохранит событие «Скачок напряжения».",
				},
				{
					question:
						"Как контролировать расход на спецтехнике, которая работает под наклоном?",
					answer:
						"Для тракторов и бульдозеров мы устанавливаем два датчика в бак или используем алгоритмы сглаживания, которые учитывают угол наклона (инклинометр), чтобы исключить ложные сливы/заправки.",
				},
				{
					question: "Нужно ли сверлить бак? Это безопасно?",
					answer:
						"Для установки ДУТ в дизельный бак делается технологическое отверстие. Это абсолютно безопасно, так как дизель не взрывоопасен. Место установки герметизируется маслостойкими прокладками и пломбируется.",
				},
				{
					question: "Как быть с пластиковыми баками?",
					answer:
						"Мы имеем большой опыт работы с пластиковыми баками (Shacman, MAN). Технология установки отличается (усиление места крепления), но точность остается такой же высокой.",
				},
				{
					question: "В чем разница между ДУТ и Расходомером?",
					answer:
						"ДУТ показывает уровень (остаток) и факт заправки/слива. Расходомер показывает только то, сколько топлива прошло через двигатель. Для полной картины на сложной технике мы рекомендуем ставить и то, и другое.",
				},
				{
					question: "Влияет ли узбекская жара на точность?",
					answer:
						"Дизельное топливо расширяется при нагреве. Если залить полный бак утром (+20°C) и оставить на солнце (+50°C), уровень вырастет. Наши датчики и ПО Wialon имеют алгоритмы термокомпенсации, которые нивелируют эту физику.",
				},
				{
					question: "Можно ли контролировать Пропан?",
					answer:
						"Для пропана (LPG) используются ультразвуковые датчики уровня, которые крепятся ко дну баллона снаружи, не нарушая герметичность.",
				},
			],
		},
		ctaFinal: {
			subtitle: "Готовы обсудить проект?",
			title: "Получите персональное <br /> предложение сегодня",
			desc: "Оставьте заявку, и мы подготовим коммерческое предложение с учетом масштаба вашего парка и особенностей эксплуатации транспорта и техники.",
			department: "Отдел продаж GPS24",
		},
	},
	uz: {
		seo: {
			title:
				"Yoqilg'i nazorati tizimi — DUT o'rnatish va YOM sarfini kamaytirish",
			description:
				"Avtoparkda yoqilg'i o'g'irligini qanday to'xtatish mumkin: DUT (daraja datchigi), sarf o'lchagich va CAN-shina orqali nazorat. Dizel, benzin va metan uchun yechimlar, Wialon va 1C bilan integratsiya.",
		},
		hero: {
			breadcrumbs: "Yoqilg'i nazorati",
			title:
				"Yoqilg'i qayerga ketayotganini aniq biling: Dizel, Benzin va Metan",
			description:
				"Avtoparkda eng ko'p xarajat — yoqilg'i, va aynan shu joyda eng ko'p yo'qotish sodir bo'ladi. Biz datchiklardan tortib buxgalteriya hisobotigacha bo'lgan to'liq zanjirni quramiz: DUT va sarf o'lchagichlardan olingan ma'lumot Wialon orqali tekshiriladi, so'ng yoqilg'i kartalari va 1C bilan solishtiriladi. Natijada har bir litr qayerga sarflanganini aniq bilib olasiz.",
			ctaBtn: "Audit so'rash",
		},
		intro: {
			title: "Nazoratsiz yoqilg'i xarajati qanday «qora tuynuk»ga aylanadi",
			desc: "O'zbekistonda transport kompaniyasining eng katta xarajat moddasi — yoqilg'i. Muammo shundaki, ko'pchilik rahbar dvigatelda haqiqatda qancha litr yonganini emas, balki hisobotda yozilgan raqamni ko'radi. Bu ikkisi orasidagi farqni yopish uchun bitta datchik yetarli emas — uch bosqichli tizim kerak bo'ladi:",
			items: [
				"<strong>Jismoniy bosqich:</strong> to'g'ridan-to'g'ri o'lchaydigan datchiklar — DUT (daraja datchigi), sarf o'lchagichlar, gaz bosimi datchiklari.",
				"<strong>Raqamli bosqich:</strong> Wialon tahlili, notekis yo'ldagi tebranishdan kelib chiqadigan soxta \"quyish/to'kish\" signallarini ajratib tashlaydi.",
				"<strong>Moliyaviy bosqich:</strong> AYoQSh (avtomobillarga yoqilg'i quyish shoxobchasi) cheklari va yoqilg'i kartalari (UNG, Lukoil) ma'lumotlari bilan solishtirish.",
			],
		},
		tech: {
			title: "DUT, CAN yoki sarf o'lchagich: qaysi biri sizga kerak?",
			desc: "Yagona to'g'ri javob yo'q — tanlov texnika turiga bog'liq. Quyida uchta asosiy yondashuv:",
			items: [
				"<strong>Sig'imli DUT (L.L.S.):</strong> yuk mashinalari va maxsus texnika uchun eng ko'p qo'llaniladigan variant. Xatolik darajasi 1% dan past bo'lib, quyish, to'kish va umumiy sarfni ko'rsatadi.",
				"<strong>Sarf o'lchagichlar (Direct/Diff):</strong> yoqilg'i magistraliga to'g'ridan-to'g'ri ulanadi va forsunkalardan o'tgan har bir grammni sanaydi. Bak murakkab shaklga ega bo'lgan yoki yoqilg'i \"obratka\" (qaytish quvuri) orqali to'kiladigan karer texnikasi va dizel generatorlari uchun ayniqsa foydali.",
				"<strong>Kontaktsiz CAN-o'quvchilar:</strong> bakni teshib bo'lmaydigan kafolatdagi yoki yengil avtomobillar (Chevrolet) uchun mos. Ma'lumot bevosita bort kompyuteridan olinadi, fizik aralashuv talab qilinmaydi.",
			],
		},
		problems: {
			title: "Haydovchilar yoqilg'ini qanday «o'g'irlashadi»",
			desc: "Har yili yangi aldash usullari paydo bo'ladi, lekin ularning aksariyati bir necha asosiy sxemaga to'g'ri keladi — tizim ularni quyidagicha aniqlaydi:",
			items: [
				{
					title: "«Obratka» (qaytish quvuri) orqali to'kish",
					desc: "Harakat paytida yoqilg'i ingichka oqim bilan chiqarib olinadi. DUT g'ayritabiiy yuqori sarfni qayd etadi, sarf o'lchagich esa berilgan va qaytgan yoqilg'i o'rtasidagi farqni ko'rsatadi.",
				},
				{
					title: "Soxta cheklar orqali naqd pul olish",
					desc: "Haydovchi 200 litrlik chek ko'rsatadi, aslida 150 litr quyiladi. Tizimda farq darhol ko'rinadi: chek bo'yicha +200, datchik bo'yicha +150 — qolgan qismini haydovchi qoplaydi.",
				},
				{
					title: "Metanni to'liq quymaslik",
					desc: "Ba'zi AGQSh (avtomobillarga gaz quyish shoxobchasi)larda past bosimli yoki \"issiq\" gaz beriladi, ya'ni hajmi bir xil bo'lsa-da massasi kam bo'ladi. Bosim datchigi haqiqiy miqdorni ko'rsatadi.",
				},
				{
					title: "Motor-soatlarni sun'iy oshirish",
					desc: "Dvigatelni bo'sh holatda (xolostoy) ushlab turish orqali normadan ortiq yoqilg'ini hisobdan chiqarish usuli.",
				},
			],
		},
		tabsSection: {
			title: "Yoqilg'i turiga qarab tanlanadigan yechim",
			tabs: [
				{
					id: "diesel",
					label: "Dizel",
					title: "Sig'imli daraja datchiklari",
					desc: "Aviatsiya alyuminiyidan yasalgan yuqori aniqlikdagi zondlar. O'rnatilgan termokompensatsiya funksiyasi O'zbekiston yozidagi +50°C haroratda ham to'g'ri o'lchov beradi. Antivandal himoya va plombalash aralashuv izini darhol ko'rsatadi.",
				},
				{
					id: "metan",
					label: "Metan",
					title: "Gaz bosimini nazorat qilish",
					desc: "Metanga o'tkazilgan transport uchun mo'ljallangan yechim: raqamli manometr ballondagi bosim haqida ma'lumot beradi. Quyish, sarf va qolgan gaz miqdori ko'rinib turgani reyslarni to'xtovsiz rejalashtirishga yordam beradi.",
				},
				{
					id: "benzin",
					label: "Benzin",
					title: "Bort kompyuteri ma'lumotlari",
					desc: "Cobalt yoki Gentra'dagi taksoparklar va savdo vakillari uchun qulay: shtat daraja datchigi va forsunkalar sarfi OBDII yoki CAN-shina orqali o'qiladi. Kafolatni yo'qotmasdan, bakka tegmasdan ishlaydi.",
				},
				{
					id: "stationary",
					label: "Statsionar idishlar",
					title: "Korxona ichidagi AYoQSh",
					desc: "Bazadagi yoqilg'i omborlari va sisternalarni nazorat qilish. RFID-karta orqali yoqilg'i berish avtomatlashtiriladi — kim, qachon va qancha quyganini har doim tekshirish mumkin bo'ladi.",
				},
			],
			variantLabel: "Variant #",
			readyLabel: "O'rnatishga tayyor",
		},
		integration: {
			title: "Buxgalteriya va yoqilg'i kartalari bilan bog'lash",
			desc: "Datchikdan kelayotgan ma'lumot faqat xaritada qolib ketmasligi kerak — u aniq boshqaruv qaroriga aylanishi lozim. Shu maqsadda quyidagi ikkita integratsiyani taklif qilamiz:",
			items: [
				"<strong>1C bilan integratsiya:</strong> bosib o'tilgan masofa va haqiqiy yoqilg'i sarfi avtomatik ravishda 1C:Buxgalteriya yo'l varaqalariga tushadi — qo'lda kiritishga hojat qolmaydi.",
				"<strong>Yoqilg'i kartalari:</strong> UNG Petro, Saneg kabi operatorlardan tranzaksiyalar yuklab olinadi. Tizim shubhali holatlarni o'zi belgilaydi — masalan, karta Toshkentda ishlatilgan bo'lsa-yu, mashinaning o'zi Samarqandda bo'lsa.",
			],
		},
		benefits: {
			title: "Natijada nima o'zgaradi",
			items: [
				{
					title: "Investitsiya taxminan 2 oyda qoplanadi",
					desc: "O'g'rilikning oldi olingach, tejalgan mablag' uskuna narxini tez qoplaydi.",
				},
				{
					title: "Haydovchilar intizomi oshadi",
					desc: "To'liq nazorat borligini bilgan haydovchi yoqilg'ini «to'kishga» urinmay qo'yadi.",
				},
				{
					title: "Texnik holat ham ko'rinadi",
					desc: "Sarfi ortib ketgan dvigatelni aniqlash orqali nosozlikni oldindan bilib olish mumkin.",
				},
				{
					title: "Ekologik foyda",
					desc: "Bo'sh yurish (xolostoy)ni kamaytirish va marshrutlarni optimallashtirish chiqindilarni ham qisqartiradi.",
				},
			],
		},
		steps: {
			title: "Ish qanday tashkil etiladi",
			items: [
				{
					title: "1. Avtopark tahlili",
					desc: "Texnika turi va yoqilg'i turiga qarab mos datchik va sxema tanlanadi.",
				},
				{
					title: "2. O'rnatish va tarirovka",
					desc: "Datchiklar o'rnatiladi, baklar 99% aniqlik bilan kalibrlanadi.",
				},
				{
					title: "3. Nazoratni ishga tushirish",
					desc: "Wialon va 1C'da hisobotlar sozlanadi, jamoa onlayn monitoringdan foydalanishni o'rganadi.",
				},
			],
		},
		faq: {
			title: "Yoqilg'i nazorati bo'yicha savollar",
			items: [
				{
					question: "Yoqilg'i datchigini magnit bilan aldash mumkinmi?",
					answer:
						"Yo'q. Zamonaviy raqamli datchiklar magnit maydoniga umuman reaksiya bermaydi. Elektroshoker bilan ta'sir qilishga urinish faqat saqlagichning kuyishiga olib keladi, lekin datchik xotirasida «Kuchlanish sakrashi» hodisasi saqlanib qoladi va bu haqda ma'lumot beriladi.",
				},
				{
					question:
						"Qiyalikda ishlaydigan texnikada sarfni qanday to'g'ri nazorat qilish mumkin?",
					answer:
						"Traktor va buldozerlar uchun bakka ikkita datchik o'rnatiladi yoki qiyalik burchagini hisobga oluvchi (inklinometr yordamida) silliqlash algoritmi qo'llaniladi — bu soxta to'kish yoki quyish signallarining oldini oladi.",
				},
				{
					question: "Bakni teshish shart bo'ladimi? Bu xavfsizmi?",
					answer:
						"Dizel bakiga DUT o'rnatish uchun texnologik teshik ochiladi. Dizel yoqilg'isi portlovchi bo'lmagani sababli bu jarayon xavfsiz hisoblanadi. O'rnatish joyi yog'ga chidamli qistirma bilan zichlanadi va plombalanadi.",
				},
				{
					question: "Plastik baklarga o'rnatish mumkinmi?",
					answer:
						"Ha, Shacman va MAN kabi plastik bakli mashinalar bilan ishlash tajribasi bor. O'rnatish usuli biroz farq qiladi (mahkamlash joyi kuchaytiriladi), biroq o'lchov aniqligi pasaymaydi.",
				},
				{
					question:
						"DUT (daraja datchigi) va sarf o'lchagich o'rtasida qanday farq bor?",
					answer:
						"DUT bakdagi qoldiq darajani hamda quyish/to'kish faktini ko'rsatadi. Sarf o'lchagich esa faqat dvigateldan qancha yoqilg'i o'tganini hisoblaydi. Murakkab texnikada to'liq nazorat uchun ikkalasini birga o'rnatish tavsiya etiladi.",
				},
				{
					question: "O'zbekiston issiqligi o'lchov aniqligiga ta'sir qiladimi?",
					answer:
						"Ha, fizik jihatdan dizel yoqilg'isi qizdirilganda kengayadi. Agar bak ertalab (+20°C) to'ldirilib, kun davomida quyoshda (+50°C) qolsa, daraja ko'tariladi. Buni bartaraf etish uchun datchiklar va Wialon dasturida termokompensatsiya algoritmi ishlatiladi.",
				},
				{
					question: "Propan (LPG) ham nazorat qilinadimi?",
					answer:
						"Ha, propan uchun ultratovushli daraja datchiklari qo'llaniladi — ular ballonning tashqi tomoniga biriktiriladi va germetiklikni buzmaydi.",
				},
				{
					question: "Yoqilg'i nazorati necha kunda o'rnatiladi?",
					answer:
						"Bitta avtomobilga o'rtacha bir necha soat ketadi, lekin aniq muddat texnika soni va datchik turiga (DUT, sarf o'lchagich yoki CAN-adapter) bog'liq — buni audit bosqichida aniq kelishib olamiz.",
				},
			],
		},
		ctaFinal: {
			subtitle: "Loyihani muhokama qilishga tayyormisiz?",
			title: "Bugun shaxsiy <br /> taklifingizni oling",
			desc: "So'rov qoldiring, va biz sizning avtoparkingiz ko'lami hamda transport va texnikadan foydalanish xususiyatlarini hisobga olgan holda tijorat taklifini tayyorlaymiz.",
			department: "GPS24 Savdo bo'limi",
		},
	},
	en: {
		seo: {
			title: "Fleet Fuel Monitoring: Consumption Control System | GPS24.UZ",
			description:
				"Fuel monitoring system: in-tank level sensors, refueling and drain control, fuel-card and ERP integration. Cut fuel costs by up to 40%.",
		},
		hero: {
			breadcrumbs: "Fuel Control",
			title: "Total Fuel Control: Diesel, Petrol, and Methane",
			description:
				"A comprehensive ecosystem to reduce fuel costs by up to 40%. From high-precision sensors to integration with fuel cards and ERP. Eliminate drains, underfills, and receipt fraud.",
			ctaBtn: "Request Audit",
		},
		intro: {
			title: "Turning a «Black Hole» into Transparent Accounting",
			desc: "Fuel is the number one expense for transport companies in Uzbekistan. But do you know how many liters actually burned in the engine and how many «went left»? We offer not just sensor installation, but a multi-level protection system:",
			items: [
				"<strong>Physical level:</strong> Smart sensors (FLS, Flow meters, Gas pressure sensors).",
				"<strong>Digital level:</strong> Wialon analytics that filters out false drains caused by rough road fluctuations.",
				"<strong>Financial level:</strong> Reconciliation with gas station receipts and fuel cards (UNG, Lukoil).",
			],
		},
		tech: {
			title: "Anti-fraud Technologies: FLS vs CAN vs Flow Meters",
			desc: "There is no one-size-fits-all solution. We select equipment based on your vehicle type:",
			items: [
				"<strong>Capacitive FLS (L.L.S.):</strong> The «Gold Standard» for trucks and special equipment. Error margin <1%. Sees refills, drains, and actual consumption.",
				"<strong>Flow meters (Direct/Diff):</strong> Plumbed into the fuel line. They count every gram passing through the injectors. Ideal for mining equipment and diesel generators with complex tank shapes or «return line» theft.",
				"<strong>Contactless readers (CAN):</strong> For vehicles under warranty or passenger cars (Chevrolet) where drilling the tank is prohibited. Data is taken from the onboard computer.",
			],
		},
		problems: {
			title: "The Anatomy of Fuel Fraud",
			desc: "Drivers invent new cheating methods every year. Our system detects even the most sophisticated schemes:",
			items: [
				{
					title: "Draining via «return line»",
					desc: "Fuel is slowly siphoned off while driving. The FLS detects abnormally high consumption, while the flow meter shows the discrepancy between supply and return.",
				},
				{
					title: "«Fake» receipts (Cashing out)",
					desc: "A driver buys a receipt for 200 liters but fills only 150. The system will show: receipt +200, sensor +150. The driver pays the difference.",
				},
				{
					title: "Methane Underfill",
					desc: "CNG stations sometimes pump low-pressure or «hot» gas. Pressure sensors show the actual mass of the fuel.",
				},
				{
					title: "Tampering with engine hours",
					desc: "Idling for long periods to write off fuel according to «norms».",
				},
			],
		},
		tabsSection: {
			title: "Solutions for Every Fuel Type",
			tabs: [
				{
					id: "diesel",
					label: "Diesel",
					title: "Capacitive Level Sensors",
					desc: "High-precision probes made of aviation aluminum. Built-in thermal compensation (crucial for +50°C heat). Anti-vandal protection and sealing prevent tampering.",
				},
				{
					id: "metan",
					label: "Methane",
					title: "Gas Pressure Control",
					desc: "A unique solution for Uzbekistan. A digital manometer transmits cylinder pressure data. You see refills, consumption, and remaining gas, allowing you to plan non-stop trips.",
				},
				{
					id: "benzin",
					label: "Petrol",
					title: "Onboard Computer Data",
					desc: "For taxi fleets and sales reps on Cobalt/Gentra. Reading the stock level sensor and injector consumption via OBDII or CAN bus. Safe and doesn't void the warranty.",
				},
				{
					id: "stationary",
					label: "Stationary Tanks",
					title: "Corporate Fuel Stations",
					desc: "Control of fuel storage and tanks at the base. Automation of fuel dispensing via RFID cards. You know exactly who, when, and how much was pumped into their truck.",
				},
			],
			variantLabel: "Variant #",
			readyLabel: "Ready for Installation",
		},
		integration: {
			title: "Integration with Accounting and Cards",
			desc: "Monitoring data shouldn't remain just on the map. We close the management loop.",
			items: [
				"<strong>Integration with ERP (1C):</strong> Mileage and actual fuel consumption automatically flow into 1C waybills.",
				"<strong>Fuel cards:</strong> Import of transactions from operators (UNG Petro, Saneg). The system automatically flags suspicious transactions: e.g., a card used in Tashkent while the vehicle is in Samarkand.",
			],
		},
		benefits: {
			title: "Why Choose Us",
			items: [
				{
					title: "2-Month ROI",
					desc: "Return on investment achieved by eliminating theft.",
				},
				{
					title: "Discipline",
					desc: "Drivers stop siphoning fuel knowing they are under total control.",
				},
				{
					title: "Technical Audit",
					desc: "Identifying faulty engines with excessive fuel consumption.",
				},
				{
					title: "Ecology",
					desc: "Reducing emissions by cutting idle times and optimizing routes.",
				},
			],
		},
		steps: {
			title: "How We Work",
			items: [
				{
					title: "Fleet Analysis",
					desc: "We select the right solution for your fuel and vehicle types.",
				},
				{
					title: "Installation & Calibration",
					desc: "We install sensors and calibrate tanks with 99% precision.",
				},
				{
					title: "Control Launch",
					desc: "We configure Wialon and ERP reports for online monitoring.",
				},
			],
		},
		faq: {
			title: "Fuel Control FAQ",
			items: [
				{
					question: "Can the fuel sensor be tricked with a magnet?",
					answer:
						"No. Modern digital sensors do not react to magnetic fields. An attempt to shock it with a taser will blow the fuse, but the sensor's memory will record a 'Voltage Surge' event.",
				},
				{
					question:
						"How to track consumption on heavy machinery operating on slopes?",
					answer:
						"For tractors and bulldozers, we install two sensors in the tank or use smoothing algorithms containing inclinometer data to exclude false drains/refills.",
				},
				{
					question: "Do you have to drill the tank? Is it safe?",
					answer:
						"To install an FLS in a diesel tank, a technological hole is made. It is absolutely safe because diesel is not explosive. The installation point is sealed with oil-resistant gaskets and then sealed.",
				},
				{
					question: "What about plastic tanks?",
					answer:
						"We have extensive experience with plastic tanks (Shacman, MAN). The installation technique is slightly different (reinforcing the mounting point), but the accuracy remains just as high.",
				},
				{
					question: "What is the difference between an FLS and a Flow Meter?",
					answer:
						"An FLS shows the level (remaining amount) and refill/drain events. A flow meter only shows how much fuel passed through the engine. For a complete picture on complex machinery, we recommend installing both.",
				},
				{
					question: "Does the summer heat in Uzbekistan affect accuracy?",
					answer:
						"Diesel fuel expands when heated. If you fill a tank in the morning (+20°C) and leave it in the sun (+50°C), the level will rise. Our sensors and the Wialon platform use thermal compensation algorithms to negate this physics.",
				},
				{
					question: "Can Propane be monitored?",
					answer:
						"For propane (LPG), ultrasonic level sensors are used, which are attached to the bottom of the cylinder externally, preserving its integrity.",
				},
			],
		},
		ctaFinal: {
			subtitle: "Ready to discuss your project?",
			title: "Get a Personalized <br /> Offer Today",
			desc: "Leave a request, and we will prepare a commercial proposal tailored to the scale of your fleet and specifically designed for your transport and machinery.",
			department: "GPS24 Sales Department",
		},
	},
} as Record<Locale, any>;
