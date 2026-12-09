export const softwareContent2 = {
	ru: {
		fleetrun: {
			title: "Fleetrun",
			heroTitle:
				"Fleetrun: Экономия на ремонте автопарка от Ташкента до Нукуса",
			heroDesc:
				"Специализированное веб-приложение для планирования, контроля и учета расходов на техобслуживание. Рекомендуем профессиональную установку трекеров для автоматического сбора данных. Продлите жизнь двигателей и сэкономьте миллионы сумов.",
			problemsTitle: "Черная дыра в бюджете автопарка",
			problems: [
				{
					title: "Внезапные поломки",
					desc: "Фура встает на перевале Камчик с грузом из-за порванного ремня, который забыли поменять. Эвакуация стоит огромных денег.",
				},
				{
					title: "Махинации на СТО",
					desc: "Водители в сговоре с мастерами («уста») завышают стоимость работ, устанавливают дешевые аналоги или вообще не меняют фильтры.",
				},
				{
					title: "Потеря гарантии",
					desc: "Пропуск обязательного ТО у дилера (особенно для новых грузовиков) ведет к аннулированию гарантии.",
				},
				{
					title: "Цена продажи",
					desc: "Автомобиль без прозрачной истории обслуживания сложнее продать по хорошей цене.",
				},
			],
			toolsTitle: "Функционал Fleetrun для механика",
			tools: [
				{
					label: "Интервалы",
					title: "Гибкая настройка",
					desc: "Создавайте шаблоны: замена масла, фильтров, проверка ГБО. Система напомнит, когда придет время для каждой машины.",
				},
				{
					label: "TCO",
					title: "Учет каждой копейки",
					desc: "Фиксируйте стоимость запчастей и работ. Вы увидите реальную стоимость 1 км пробега и поймете, какая машина приносит прибыль.",
				},
				{
					label: "История",
					title: "Электронный архив",
					desc: "Данные о ремонтах хранятся вечно. Вы всегда можете проверить: меняли ли сцепление год назад, или водитель пытается вас обмануть.",
				},
				{
					label: "Документы",
					title: "Страховки и Лицензии",
					desc: "Контроль страховок, лицензионных карточек и сертификатов на баллоны. Никаких штрафов от ГСБДД за просроченные документы.",
				},
			],
			advantagesTitle: "Преимущества решения",
			advantages: [
				{
					title: "Меньше простоев",
					desc: "Машины не ломаются внезапно на трассе.",
				},
				{
					title: "Прозрачный склад",
					desc: "Контроль закупки и списания запчастей.",
				},
				{
					title: "Дисциплина",
					desc: "Водители знают, что каждый ремонт учтен.",
				},
				{
					title: "Долговечность",
					desc: "Техника служит на 20% дольше благодаря своевременному ТО.",
				},
			],
			faqs: [
				{
					q: "Нужно ли водителю вводить пробег вручную?",
					a: "Нет. Fleetrun интегрирован с Wialon. Пробег и моточасы подтягиваются с трекеров автоматически.",
				},
				{
					q: "Можно ли загрузить старую историю из Excel?",
					a: "Да. Если вы раньше вели учет в таблицах, мы поможем импортировать базу данных через CSV-файл для быстрого старта.",
				},
				{
					q: "Как я узнаю, что пора менять масло?",
					a: "Система отправит уведомление в Telegram или на E-mail. Можно настроить напоминание заранее: например, за 500 км или за 5 дней.",
				},
				{
					q: "Учитывает ли программа моточасы для спецтехники?",
					a: "Да. Для экскаваторов и тракторов Fleetrun считает время работы двигателя и напоминает о ТО строго по отработанным часам.",
				},
				{
					q: "Поможет ли это контролировать сроки страховки?",
					a: "Да. Вы создаете интервал «по времени». Система предупредит, что заканчивается срок полиса ОСАГО.",
				},
				{
					q: "Можно ли вести учет запчастей на складе?",
					a: "В Fleetrun есть базовый учет: вы видите, какие запчасти были куплены и на какие машины установлены.",
				},
				{
					q: "Увижу ли я стоимость содержания одной машины в год?",
					a: "Конечно. Отчет «Стоимость владения» покажет общую сумму затрат на запчасти и работы по каждому автомобилю.",
				},
			],
			extraBlocks: [
				{
					title: "Планирование по реальной наработке",
					desc: "Учет замены масла в бумажных журналах ведет к ошибкам. В жару +45°C пропуск ТО даже на 1000 км может стоить капремонта. Fleetrun берет данные с GPS, автоматически прогнозируя дату сервиса.",
				},
				{
					title: "Контроль газобаллонного оборудования (ГБО)",
					desc: "Специфика Узбекистана — метан. Fleetrun позволяет создать регламент для ГБО: опрессовка баллонов, замена фильтров, проверка утечек. Система не даст выпустить авто с просроченным сертификатом безопасности.",
				},
			],
		},
		fuel_management: {
			title: "Fuel & Gas Control",
			heroTitle:
				"Тотальный контроль дизеля и метана: Сократите расходы автопарка на 30%",
			heroDesc:
				"Комплексное решение для мониторинга баков и газовых баллонов. Исключите сливы, «обналичку» топливных карт и махинации с чеками. Окупаемость оборудования в Узбекистане — от 2 до 4 месяцев.",
			problemsTitle: "Популярные схемы воровства в Узбекистане",
			problems: [
				{
					title: "Слив через «обратку»",
					desc: "Незаметное хищение топлива во время движения через врезку в топливную магистраль.",
				},
				{
					title: "«Обналичка» карт",
					desc: "Водитель заправляет чужую машину по своей карте за полцены, забирая наличные у оператора АЗС.",
				},
				{
					title: "Накрутка одометра",
					desc: "Искусственное увеличение пробега с помощью «крутилок», чтобы списать топливо по норме.",
				},
				{
					title: "Недолив газа",
					desc: "На метановых заправках (AGNK) часто закачивают газ под низким давлением.",
				},
			],
			toolsTitle: "Инструменты аналитики Wialon",
			tools: [
				{
					label: "Графики",
					title: "Визуализация хищений",
					desc: "Наглядный график расхода. Резкое падение линии означает слив.",
				},
				{
					label: "Уведомления",
					title: "Мгновенная реакция",
					desc: "Получайте тревожные сообщения в Telegram сразу же, как только система зафиксировала подозрительное падение уровня топлива.",
				},
				{
					label: "Рейтинг",
					title: "Экономичность",
					desc: "Сравнивайте водителей на одинаковых машинах. Почему Али тратит 30 литров, а Вали — 38? Wialon покажет, кто ворует.",
				},
				{
					label: "АЗС",
					title: "Сверка карт",
					desc: "Автоматическая загрузка транзакций. Система сверит: где была машина и когда сработала карта.",
				},
			],
			advantagesTitle: "Преимущества решения",
			advantages: [
				{
					title: "Экономия до 30%",
					desc: "Реальное <strong>снижение затрат</strong> на ГСМ в первый же месяц.",
				},
				{
					title: "Дисциплина",
					desc: "Водители перестают сливать, зная, что их видят.",
				},
				{
					title: "Техконтроль",
					desc: "Выявление «жрущих» двигателей и проблем с давлением.",
				},
				{
					title: "Окупаемость",
					desc: "Оборудование окупается за 2-3 месяца активной работы.",
				},
			],
			faqs: [
				{
					q: "Можно ли обмануть датчик топлива?",
					a: "Это очень сложно. Мы пломбируем все соединения. Любое вмешательство фиксируется системой.",
				},
				{
					q: "Как контролировать бензиновые легковые авто (Chevrolet)?",
					a: "Мы считываем данные о расходе напрямую с бортового компьютера автомобиля через CAN-шину.",
				},
				{
					q: "Влияет ли узбекская жара на показания?",
					a: "Да, дизель расширяется при +45°C. Наши датчики имеют термокомпенсацию.",
				},
				{
					q: "Как работает система на баках сложной формы?",
					a: "При установке мы проводим тарировку: заливаем топливо порциями и составляем таблицу.",
				},
				{
					q: "Контролирует ли система качество топлива?",
					a: "Косвенно да. Если после заправки расход резко вырос при той же нагрузке, это сигнал.",
				},
				{
					q: "Можно ли увидеть слив «через обратку»?",
					a: "Да. Датчик уровня видит, что расход во время движения стал аномально высоким.",
				},
				{
					q: "Что делать, если водитель сливает на ходу?",
					a: "Мы рекомендуем устанавливать расходомеры в разрыв магистрали.",
				},
			],
			extraBlocks: [
				{
					title: "Высокоточные датчики уровня (ДУТ)",
					desc: "Штатная стрелка на панели имеет погрешность до 15% и «молчит» при сливе. Мы ставим цифровые ДУТ с точностью до 1-2 литров. Алгоритмы фильтруют «болтанку», выдавая чистый график.",
				},
				{
					title: "Контроль Метана (CNG) и Пропана",
					desc: "Узбекистан — лидер по газу. Мы предлагаем датчики давления или ультразвук. Wialon преобразует давление в объем, позволяя видеть реальную заправку и расход.",
				},
			],
		},
		logistics: {
			title: "Logistics",
			heroTitle:
				"Logistics: Умная доставка от Ташкента до самых отдаленных кишлаков",
			heroDesc:
				"Специализированное решение в экосистеме Wialon для автоматизации служб доставки, интернет-магазинов и дистрибьюторов FMCG.",
			problemsTitle: "Хаос ручного управления логистикой",
			problems: [
				{
					title: "«Ориентиры» вместо адресов",
					desc: "Курьер тратит время, кружа по махалле и спрашивая дорогу, потому что на карте нет точного адреса.",
				},
				{
					title: "Бесконечные звонки",
					desc: "Диспетчер тратит 80% времени на телефон: «Ака, вы где?». Процесс неуправляем.",
				},
				{
					title: "Срыв сроков",
					desc: "Курьер застрял на базаре или поехал по своим делам.",
				},
				{
					title: "Потеря документов",
					desc: "Бумажные накладные теряются или заполняются с ошибками, что создает проблемы для бухгалтерии.",
				},
			],
			toolsTitle: "Функционал Wialon Logistics",
			tools: [
				{
					label: "Планирование",
					title: "Загрузка и Распределение",
					desc: "Быстрая загрузка заказов из 1C. Логист видит заявки на карте и распределяет их перетаскиванием.",
				},
				{
					label: "Приложение",
					title: "Офис в смартфоне",
					desc: "Водитель видит список заказов и строит маршруты в Яндекс или 2GIS прямо из приложения.",
				},
				{
					label: "Контроль",
					title: "Онлайн-мониторинг",
					desc: "Как только курьер меняет статус, диспетчер видит это мгновенно.",
				},
				{
					label: "Аналитика",
					title: "Кто работает лучше?",
					desc: "Рейтинг курьеров: кто чаще опаздывает, кто быстрее разгружается. База для KPI.",
				},
			],
			advantagesTitle: "Преимущества решения",
			advantages: [
				{
					title: "Оптимизация затрат",
					desc: "Меньше пробега и расхода метана/бензина.",
				},
				{
					title: "Рост сервиса",
					desc: "Точное соблюдение интервалов доставки.",
				},
				{
					title: "Без бумаг",
					desc: "Полный цифровой документооборот и фотоотчеты.",
				},
				{
					title: "Прозрачность",
					desc: "Визуализация всех курьеров на карте города.",
				},
			],
			faqs: [
				{
					q: "Нужно ли покупать GPS-трекеры для курьеров?",
					a: "Не обязательно. Для пеших курьеров достаточно смартфона с приложением. Для контроля автомобилей — трекеры рекомендуются.",
				},
				{
					q: "Можно ли интегрировать систему с моим интернет-магазином?",
					a: "Да, Logistics имеет открытый API. Заказы могут попадать в систему автоматически.",
				},
				{
					q: "Что если у водителя пропадет интернет?",
					a: "Приложение работает в офлайн-режиме. Данные синхронизируются с сервером, как только появится сеть.",
				},
				{
					q: "Уведомляет ли система клиентов о приезде курьера?",
					a: "Да, можно настроить отправку SMS через Eskiz.uz с ссылкой на трекинг.",
				},
				{
					q: "Помогает ли система при оплате наличными?",
					a: "Да, курьер отмечает сумму и метод оплаты (Наличные, Click, Payme).",
				},
				{
					q: "Как быть с адресами без улиц (ориентиры)?",
					a: "Диспетчер может поставить точку на карте вручную, и курьер приедет точно по координатам.",
				},
				{
					q: "Подходит ли программа для дистрибьюторов?",
					a: "Идеально. Контроль времени посещения торговых точек и факта отгрузки товара.",
				},
			],
			extraBlocks: [
				{
					title: "Умная маршрутизация: Победа над пробками",
					desc: "Алгоритмы системы автоматически распределяют заявки по машинам, учитывая окна доставки и грузоподъемность. Это снижает холостой пробег.",
				},
				{
					title: "Электронное подтверждение (Proof of Delivery)",
					desc: "Функция POD защищает бизнес: курьер делает фото посылки и получает цифровую подпись клиента на экране.",
				},
			],
		},
		wiatag: {
			title: "WiaTag",
			heroTitle: "WiaTag: Превратите смартфон в GPS-трекер",
			heroDesc:
				"Эффективный контроль мобильного персонала без затрат на покупку оборудования. Идеальное решение для курьеров, торговых представителей и строителей.",
			problemsTitle: "Риски работы с выездными сотрудниками",
			problems: [
				{
					title: "Фиктивные визиты",
					desc: "Торговый агент отчитывается о посещении магазина, используя программы подмены координат.",
				},
				{
					title: "Потеря времени",
					desc: "Курьеры решают личные вопросы в рабочее время.",
				},
				{
					title: "Безопасность",
					desc: "Отсутствие связи с сотрудниками на удаленных объектах.",
				},
				{
					title: "Бумажная волокита",
					desc: "Долгая передача фотоотчетов через мессенджеры.",
				},
			],
			toolsTitle: "Инструменты мобильного сотрудника",
			tools: [
				{
					label: "Локация",
					title: "Точный трек",
					desc: "Система строит маршрут: где шел пешком, где ехал. Вы видите время нахождения в каждой точке.",
				},
				{
					label: "Данные",
					title: "Фото и Чат",
					desc: "Чат с диспетчером, отправка фото (чек, товар) и координат. Данные попадают в Wialon.",
				},
				{
					label: "SOS",
					title: "Тревожная кнопка",
					desc: "В случае опасности сотрудник нажимает кнопку SOS. Диспетчер получает точные координаты.",
				},
				{
					label: "Дисциплина",
					title: "NFC и QR-коды",
					desc: "Подтверждение визита через сканирование QR или NFC-меток на объекте.",
				},
			],
			advantagesTitle: "Преимущества WiaTag",
			advantages: [
				{
					title: "Быстрый старт",
					desc: "Регистрация сотрудника по QR-коду за 1 минуту.",
				},
				{
					title: "Экономия",
					desc: "Не нужно покупать трекеры, используйте смартфоны.",
				},
				{
					title: "Универсальность",
					desc: "Работает на Android и iOS устройствах.",
				},
				{
					title: "Удаленная настройка",
					desc: "Диспетчер может менять режимы удаленно.",
				},
			],
			faqs: [
				{
					q: "Работает ли приложение без интернета?",
					a: "Да. В «черном ящике» сохраняется все в памяти. При появлении сети данные выгрузятся на сервер.",
				},
				{
					q: "Могу ли я следить за сотрудником в нерабочее время?",
					a: "После смены сотрудник отключает мониторинг.",
				},
				{
					q: "Сильно ли расходуется интернет?",
					a: "Нет. Нужно минимум трафика для передачи координат.",
				},
				{
					q: "Могу ли я поставить на личный телефон?",
					a: "Да. Вы можете отозвать доступ при завершении работы.",
				},
				{
					q: "Как быстро разряжается батарея?",
					a: "Расход 5-15% день (Lite).",
				},
				{ q: "Видит ли сотрудник слежку?", a: "Да, иконка WiaTag видна." },
				{
					q: "Как управлять заявками?",
					a: "WiaTag отлично работает в связке с Logistics.",
				},
			],
			extraBlocks: [
				{
					title: "Мониторинг там, где не справится «железо»",
					desc: "Контролируйте пешего курьера на базаре без дополнительного оборудования.",
				},
				{
					title: "Умное энергосбережение: Работает всю смену",
					desc: "LBS-навигация внутри зданий: экономит энергию. Встроенный акселерометр отключает GPS, если телефон не движется.",
				},
				{
					title: "Защита от обмана",
					desc: "Защита программ подмены координат (Fake GPS). Вы всегда видите статус связи и статус аккумулятора.",
				},
			],
		},
	},
	uz: {
		fleetrun: {
			title: "Fleetrun",
			heroTitle: "Fleetrun: Texnik xizmatni ochiq nazorat qilish va tejash",
			heroDesc:
				"Texnik xizmat xarajatlarini rejalashtirish, nazorat qilish uchun veb-ilova. Dvigatellar hayotini uzaytiring.",
			problemsTitle: "Avtoparkning byudjet teshigi",
			problems: [
				{
					title: "Kutilmagan buzilishlar",
					desc: "Mashina trassada qolib ketadi - almashtirilmagan tasma tufayli. Evakuator katta pul.",
				},
				{
					title: "Buzilgan narxlar",
					desc: "STO (usta)dagi noqonuniy kelishuvlar, past sifat ehtiyot qismlar yoki asossiz xizmat haqi.",
				},
				{
					title: "Kafolat yo'qotish",
					desc: "Vaqtida texnik xizmat qilinmasa avto kafolatsiz qoladi, bu ayniqsa yutong, kia kabi yangi mashinalar uchun.",
				},
				{
					title: "Sotuv narxi",
					desc: "Tarixga ega bo'lmagan avtomashinani bozor narxida sotish qiyin.",
				},
			],
			toolsTitle: "Mexanik uchun asboblar",
			tools: [
				{
					label: "Intervallar",
					title: "Moslashuvchan sozlama",
					desc: "Neft, filtrlar yoki Gaz-balon almashtirish uchun ogohlantiruv tuzing.",
				},
				{
					label: "TCO",
					title: "To'liq xarajat hisoboti",
					desc: "Har bir chaqani nazorat qiling, kilometr necha sumdan to'g'ri kelyapti.",
				},
				{
					label: "Tarix",
					title: "Elektron arxiv",
					desc: "Barcha texnik xarajatlaringiz ro'yhati arxivda mangu saqlanadi.",
				},
				{
					label: "Hujjatlar",
					title: "Litsenziyalar auditi",
					desc: "Sug'urta tugashi yoki ruxsatnomaning muddati o'tishini eslatish tizmi.",
				},
			],
			advantagesTitle: "Fleetrun afzalliklari",
			advantages: [
				{
					title: "Kamroq to'xtalish",
					desc: "Mashina uzoq trassada pand bermaydi.",
				},
				{
					title: "Ochiq omborxona",
					desc: "Zaxira qismlari xaridlarini nazorat qilish.",
				},
				{
					title: "Intizom",
					desc: "Haydovchilarda hammasi ro'yxatga oliniyotganini idrok etish.",
				},
				{
					title: "Bardoshlilik",
					desc: "Avtomobilingiz xizmati 20% uzunroq muddat xizmatda bo'ladi.",
				},
			],
			faqs: [
				{
					q: "Hodim avvalgisini qo'lda kiritishi kerakmi?",
					a: "Yo'q. Avtomatik ravishda Wialon tortib oladi.",
				},
				{ q: "Exceldan import bormi?", a: "Ha. Import funksiyasi mavjud." },
				{
					q: "Moy almashtirish vaqti aniqligi?",
					a: "Telegram orqali bildirishnoma kafolatlanadi.",
				},
				{
					q: "Traktor va maxsus texnikalar?",
					a: "Mashina-soatlari ham qo'llab quvvatlanadi.",
				},
				{ q: "Sug'urta yordam", a: "Vaqtlarni intervalini ham ochish mumkin." },
				{
					q: "Omborda zaxira",
					a: "Fleetrundagi ba'zaviy ehtiyot qismlar bo'limisiz.",
				},
				{
					q: "To'liq byudjetni ro'yxati",
					a: "Ha oylik, va yillik xarajatlar tahlili ko'rinib turadi.",
				},
			],
			extraBlocks: [
				{
					title: "Haqiqiy holat bo'yicha rejalashtirish",
					desc: "Jazirama issiq va loy-qum yo'llar asosida texnik xizmatni qanday tezlashtirish va ishonchli rejalashtirish.",
				},
				{
					title: "Gaz uskunasi(GBO) holati nazorati",
					desc: "Gibrid yondashuv O'zbekistonning muhim vazifasi - GBO sistemasi test muddati haqida ma'lumot qoldiradi.",
				},
			],
		},
		fuel_management: {
			title: "Yoqilg'i & Gaz",
			heroTitle:
				"Dizel va metanni qattiq nazoratlash: 30% xarakatlarni qisqartirish",
			heroDesc:
				"Barcha bak va balonlar monitorini to'g'irlang, yonilg'i taloni yoki nakrutkalar, usta shartiga mos ravish ishlang.",
			problemsTitle: "Siz qayerda yonilg'i ishlatasiz va o'g'irlatasiz",
			problems: [
				{
					title: "Obratka (O'g'rilik)",
					desc: "Yonilg'ini tezlik va oqim chiziqlari bilan chiqarish.",
				},
				{
					title: "Karta pullari",
					desc: "Kuponlar, shofyorlar kelishuvi, pullarni boshqa maqsadlarga yo'llanishida xabardor qilmaydi.",
				},
				{
					title: "Odometrgacha",
					desc: "Spidometr asbobiga qistirma moslab - masofani suniy ochish.",
				},
				{
					title: "Gaz balonda kami",
					desc: "Davlat miqdoridagidan past hajmda sotish xususiyatiga to'siq bo'ling.",
				},
			],
			toolsTitle: "Wialon yechimlari tahlili",
			tools: [
				{
					label: "Grafika",
					title: "Kamayish chiziqlari",
					desc: "Tasvir asosida pastka qulaganida zudlik bilan dalil bor ekanini his qilish.",
				},
				{
					label: "Habarnomalar",
					title: "O'z vaqtda reaksiya",
					desc: "Voqeaga nisbatan darhol qizil alarma yoki bildirishnoma ulgurib oling.",
				},
				{
					label: "Reyting",
					title: "Iqtisodiy kuch",
					desc: "Barcha xolatda yonilg'ini eng optimal saqlab yuruvchi eng zo'r ishtirokchi aniqlash.",
				},
				{
					label: "AZS",
					title: "Yoqilg'i quyish markazlari",
					desc: "Harakat aniqlashuv va to'lov tahlili haqiqiy shart bilan mutasaddi o'lchovdir.",
				},
			],
			advantagesTitle: "Yoqilg'i menejment afzalligi",
			advantages: [
				{
					title: "30% tejash",
					desc: "Uzoq massofalarga moslab eng kam yopilish byurtmalari.",
				},
				{
					title: "Tartib",
					desc: "Yonilg'ini noqonuniy o'zlashtirish extimoli bo'g'iladi.",
				},
				{
					title: "TexNazorat",
					desc: "Tizim dvigatel bosim o'lchash kabi vazifalar xal qiluvchisi.",
				},
				{ title: "Daromadga", desc: "To'lov o'z xizmatiga 2-3 oyda oqlanadi." },
			],
			faqs: [
				{
					q: "Yoqilg'i sensorini aldatishmi?",
					a: "Yo'q barcha uskunalarimiz yopik - ochilishi bo'ldimi - tizim xabar beradi.",
				},
				{
					q: "Yengil benzinda (Chevrolet)",
					a: "CAN yordamida tez ravshida 1-1 holatini isbot qiladi.",
				},
				{
					q: "Jazirama ham ta'sir qiladimi?",
					a: "Uskuna o'zini termo va temperaturada chidash - qoplanishi ega.",
				},
				{
					q: "G'alati bak bilan nima bo'ladi?",
					a: "Tariblov testlashdan otgandan kiyngina ro'yhatda ma'nolik natija yoziladi.",
				},
				{
					q: "Unda xar xil sifati yonilg'i quysa?",
					a: "Farqlikni o'sha avtolar tizimida yonig'i holati tezkor isrof bilan farqlashingiz mimkun.",
				},
				{
					q: "Obratka ham seziladimi haqiqatdan",
					a: "Faqat malakali o'rnatish tizim asosida seziladi, isrof chizig'iga muvofiq ogohlantiradi.",
				},
				{
					q: "O'sha harakatda to'kib tashlash",
					a: "Buning eng aniq yechimi oqim yonilg'isini aniq joyini qutulishiga ushlash",
				},
			],
			extraBlocks: [
				{
					title: "Yuqori darajadagi yoqilg'i datchiklar",
					desc: "Hisoblashning odatiy strelkasi doimo sizni chalg'itadi yordam o'rniga adashirasiz - Datchiklar 1-2 litr oralig'ida eng zo'r chizib o'tish.",
				},
				{
					title: "Metan (CNG) tahlillashi va tekshiruvi",
					desc: "To'la va optimal bosim o'zgarishi, Wialon orqali ushlanadi, tizimsiz har bir qadah ko'rinmas ob-havoga chidar.",
				},
			],
		},
		logistics: {
			title: "Logistics",
			heroTitle:
				"Logistics: Toshkentdan cheka qishloqlargacha aniq yetkazib berish",
			heroDesc:
				"Kuryerlar yetkazib berishlar logistika ekotizim, yo'l plan asosida onlayn savdo ish ishtiyoqlarni oshirish.",
			problemsTitle: "Logistikada qiyinchilik siri qanday",
			problems: [
				{
					title: "Yo'q nom bilan mo'ljal",
					desc: "Haritada aniq xolat kiritilmagan sabab, xizmat ko'rsatish mudati asossiz tortishadi.",
				},
				{
					title: "Tinimsiz aloqa qo'ng'iroqlari",
					desc: "Dispetcher doimo so'rash jarayoni tufayli asosiy yordamlarni tashiydi.",
				},
				{
					title: "Buyurtmalar kechikishi",
					desc: "O'z vaqtida o'rtasidagi tafovvutlar ko'p kuryer qiyinchiliklarga tegishli.",
				},
				{
					title: "Qog'ozlar hujjatini xato",
					desc: "Buxgalter uchun noto'gri ma'lumot jo'natilgani uni yana takroriy ishtirok etish.",
				},
			],
			toolsTitle: "Wialon Logistics ning qulayliklari",
			tools: [
				{
					label: "Rejalashtirish",
					title: "Joylashuv xabari",
					desc: "Yuklarni bir maromida tartib topish uchun oson va xaritani uzatgichdan iborat.",
				},
				{
					label: "Mobil ilova",
					title: "Tugmalida ish",
					desc: "Smartfon ishiga yetkazib berish va oson haritadan yo'l olish imkoniyati kirtilgan.",
				},
				{
					label: "Nazorat",
					title: "Onlayn holat",
					desc: "Mijozni qabullab bo'lishi xom holat tizim markazida ma'lum etildi",
				},
				{
					label: "Analitika",
					title: "Sifat o'lchash markazi",
					desc: "Xodimlarning bir kunlik shaffofligi hamda mijoz xursandligi ro'yxati chiqadi.",
				},
			],
			advantagesTitle: "Amaliy foyda afzalligi",
			advantages: [
				{
					title: "Ishni optimallashtirish",
					desc: "Marshurt yo'nalish uzoq bo'lmay qisqaradi va foyda.",
				},
				{
					title: "Sifatning balandlashi",
					desc: "Yetkazib keladigan holati eng qisqa narx - o'z interval mudat.",
				},
				{
					title: "Xujjasiz tizimlar",
					desc: "Digital raqamda qolib shartnoma kuitiladi va vaqting",
				},
				{
					title: "Tiniq jarayonlar",
					desc: "Vizuallashtiriligan ko'cha yoki manzilda onlayn faoliyati",
				},
			],
			faqs: [
				{
					q: "Ushbu xodimlar uchun GPS uskunalar sotib olishi masalasi?",
					a: "Keragi yoq, kurer oddiy telefoni bilan yura oladi.",
				},
				{
					q: "Internet dokonim uchun integratsiya osonmi?",
					a: "ApI doimiy hizmat uchun tizamga avto qidirilishi",
				},
				{
					q: "Agar aloqa tarmoqdan ketsa",
					a: "Foydasi doim ochiq Offline xolat ishlatib qaytari ishlayti",
				},
				{
					q: "Xaridorga qachon yelkazib ketish xabar bo'ladi",
					a: "Siz xabarnomasi kabi jo'natmani xaridor olib, vaqti bilishi iloji ko'p.",
				},
				{
					q: "Naqd (Naqd) o'zing ishlashi qanday",
					a: "Kuryer narx belgilaydi har xil, misol - Naqd Click, Payme - tekshirilgan ish",
				},
				{
					q: "Hech ko'chalik belgisi yo'q joylarchi?",
					a: "Buning ehtimoli uchun biz markaz orqali qo'ymishmiz har doim manzilda jo'nadi.",
				},
				{
					q: "Distributorga shu reja yaraydimi",
					a: "Judayam qulay, maxsulot ishlari tartibi har daqiqa borsa ulgurgan hisobi bor",
				},
			],
			extraBlocks: [
				{
					title: "Tirbanliklar qiyinchilik - yo'nalish qutqaruv",
					desc: "Aqili algoritm buzg'unchi bo'lmagan yo'ldan optimal bo'lingan xolatlarsiz ularga xizmat bor",
				},
				{
					title: "POD xaridor rasmlari isbotlov jarayonlar",
					desc: "Xodim shartida imzolanish, rasmlantish uni keyinchalik aldadirmasligiga muvofiq isbotdir.",
				},
			],
		},
		wiatag: {
			title: "WiaTag",
			heroTitle: "WiaTag: Smartfonni to'laqonli trekerga aylantiring",
			heroDesc:
				"Texnika va resurs sarflanmay ishchilarni shaffof ko'z nazoratida saqlashning eng aqilli va zo'r GPS qarori - barcha biznesga.",
			problemsTitle: "Joyiga borishdagi harakatdagi zararlar",
			problems: [
				{
					title: "Soxta tashrif",
					desc: "Agent o'zi o'z bo'limidan manzil oladi lekin aslida do'konga kirmay ham ketadi - FakeGPS yordamida",
				},
				{
					title: "Vaqt qirilishi",
					desc: "Shaxsiy xisoblari uchu yoki qahvaxonalarda o'tkazishadi.",
				},
				{
					title: "Aloqada bo'lmagan xovfsizlik",
					desc: "Ayniqsa tog' yonida hech nima eshitilmasligi, kutilmagan favqulodalar xatar ishtiroqi",
				},
				{
					title: "Chalkash hujjat almashuv",
					desc: "Shartnoma rasm bo'yicha Telegramda yuborsada, fayllar qidiruvi noqulay usullardagi qiyin",
				},
			],
			toolsTitle: "Mobil yechim dastur - WiaTag",
			tools: [
				{
					label: "Xarita lokatsiyasi",
					title: "Joy joylashuv ishlashuvi",
					desc: "Mashina boshida avto qilib marshrut tasdiqlanadi va necha soat bo'lganigacha aytadi",
				},
				{
					label: "Surat va matn",
					title: "Chat va surat ulashish",
					desc: "Yangi ma'lumot markaz ishonch bilan fotosuratda kirtiladiki yengi haridor uchun esda bo'lar.",
				},
				{
					label: "Tahlika tugmasi",
					title: "Favquloda (SOS)",
					desc: "Hodisa yuz berdi, tugma bossada tezlik bilan qutqaruv o'rnashadilar.",
				},
				{
					label: "Skaner",
					title: "NFC belgilar - Qr kodni o'qilishi",
					desc: "Maxsus tamg'a izi olinmasa ko'rolmaydi uni o'zi kelishi lozimdir.",
				},
			],
			advantagesTitle: "WiaTag qo'llanish afzalligi",
			advantages: [
				{
					title: "Tez ulanish",
					desc: "Foydali tizib darhol ularga hisobot bering, QR yordam.",
				},
				{
					title: "Yengil xarajat",
					desc: "Tracker almashtirmassiz o'z shaxsiga ega mo'ljallanadi",
				},
				{
					title: "Universal",
					desc: "Har ikkisi IOS/Android qurilmali imkoniyat",
				},
				{
					title: "Avtomatik uzoqlashish",
					desc: "Ofis markazidan ishda bo'limda usuli yo'riqnoma parametr chizishi",
				},
			],
			faqs: [
				{
					q: "Ofllinedan ma'lumoti chiqishi mumkinmi",
					a: 'Ha! Bu maxsus "qutida" harakati bilan barcha offline suratlari bir bo\'lgandan ulashishiga xarakati bilan',
				},
				{
					q: "Ish vaqtini ortidan bilintirsa u",
					a: "Jadval tugamasdan foydalanuvchiligini tasdiqlagan vaqt o'zi tugadi yozuv beriladi.",
				},
				{
					q: "Megabayt ko'payish oqimi",
					a: "Arzon - o'ta kam bo'lib va matndan faqat hisob xarakatdir",
				},
				{
					q: "Faqat bir o'z mobilidami ruxsat bor",
					a: "Ko'pinchasi yollanma ishchilar shartnomga qarab tezkor olib qo'yilsa, ishonch uzish mumkin.",
				},
				{
					q: "Quvvati kamaysa - telefoni tez",
					a: "Sozlash tizimi hisobi lite yoki eng minimal energiya chizishiga tushsa zaryad yetadiki ko'pga",
				},
				{
					q: "O'zini bu ko'tarayotgan haqiga sezishi imkoniyatdir",
					a: "Bu mutlaqo yashirin bo'ymasdan bar qoida ishlatilinadi.",
				},
				{
					q: "Bu bilan topshiriqlari qola",
					a: "Wiatag faqat treking Logistics qo'shib yukla uni imkoniyatni oching",
				},
			],
			extraBlocks: [
				{
					title: "Temir apparatidan ziyoda kuzatuv",
					desc: "Xodim o'zi markaz qidiruvda joy topish imkonida unga o'zi harakat ko'rsatiladi qolib ishla yo'q.",
				},
				{
					title: "Energetik quvvatga extiyot (Buxgalteriya tejashi)",
					desc: "Tez tushib nol bo'lib o'chishi bahonasining oldi olinadi, kutish yengi bilan energiya xaridsiz qolmasligi mumkin ",
				},
				{
					title: "Aldov tizm qanday qutuldiradi",
					desc: "Mintaqalardagi sohta GPS koordinatalarni uzish maxfiy Fake xolati o'chirilib qoida beriladi.",
				},
			],
		},
	},
	en: {
		fleetrun: {
			title: "Fleetrun",
			heroTitle: "Fleetrun: Save on Fleet Maintenance",
			heroDesc:
				"A dedicated web app for planning, controlling, and accounting for maintenance costs. Prolong your engines' life and save money.",
			problemsTitle: "The Black Hole of Fleet Budget",
			problems: [
				{
					title: "Sudden Breakdowns",
					desc: "A loaded truck halts due to a torn belt that nobody changed. Evacuation costs a fortune.",
				},
				{
					title: "Service Frauds",
					desc: "Drivers colluding with mechanics to inflate prices or install cheap alternatives while reporting originals.",
				},
				{
					title: "Warranty Loss",
					desc: "Missing mandatory dealer services leads to immediate warranty void.",
				},
				{
					title: "Resale Value",
					desc: "A car without a transparent maintenance history is harder to sell at market price.",
				},
			],
			toolsTitle: "Capabilities for Fleet Mechanics",
			tools: [
				{
					label: "Intervals",
					title: "Flexible Setup",
					desc: "Create schedules for oil, filters, and inspections. The system notifies you right on time.",
				},
				{
					label: "TCO",
					title: "Accounting for Every Penny",
					desc: "Record the cost of parts and labor. Calculate the real cost per 1 km of mileage.",
				},
				{
					label: "History",
					title: "Electronic Archive",
					desc: "Maintenance data is stored indefinitely to verify prior repairs and avoid redundant expenses.",
				},
				{
					label: "Documents",
					title: "Insurances & Licenses",
					desc: "Track expiration dates for insurance policies and CNG certificates to avoid heavy fines.",
				},
			],
			advantagesTitle: "Solution Benefits",
			advantages: [
				{
					title: "Less Downtime",
					desc: "Vehicles don't break down unexpectedly on the road.",
				},
				{
					title: "Transparent Warehouse",
					desc: "Control inventory, purchasing, and the write-off of parts.",
				},
				{
					title: "Discipline",
					desc: "Drivers understand that every repair is properly accounted for.",
				},
				{
					title: "Longevity",
					desc: "Equipment services its full lifespan thanks to timely maintenance.",
				},
			],
			faqs: [
				{
					q: "Does the driver have to enter mileage manually?",
					a: "No. Fleetrun pulls telemetry data automatically via GPS integration.",
				},
				{
					q: "Can we import old history from Excel?",
					a: "Yes. CSV imports allow you to migrate existing spreadsheets quickly.",
				},
				{
					q: "How do I know it's time to change the oil?",
					a: "The system triggers push, email, or Telegram notifications prior to the milestone.",
				},
				{
					q: "Does it work for special machinery operating on engine hours?",
					a: "Yes, engine hours calculation is fully supported.",
				},
				{
					q: "Can it remind us of insurance expiration?",
					a: "Yes, you can configure intervals solely based on elapsed time.",
				},
				{
					q: "Is basic inventory management possible?",
					a: "Yes, parts tracking is included natively within Fleetrun.",
				},
				{
					q: "Will I find the yearly maintenance cost per vehicle?",
					a: "Certainly. The Total Cost of Ownership report delivers exactly that.",
				},
			],
			extraBlocks: [
				{
					title: "Real-time Maintenance Planning",
					desc: "Manual logs lead to human error. Running over oil life by even 1,000 km in 45°C heat can destroy an engine.",
				},
				{
					title: "CNG Equipment Monitoring",
					desc: "Set strict schedules for gas cylinder pressure tests and filter replacements to ensure complete safety and legal compliance.",
				},
			],
		},
		fuel_management: {
			title: "Fuel & Gas Control",
			heroTitle: "Total Diesel & Gas Control: Cut Fleet Expenses by 30%",
			heroDesc:
				"A complete monitoring solution for liquid fuel tanks and CNG cylinders. Eradicate siphoning, card fraud, and fraudulent receipts.",
			problemsTitle: "Common Fuel Theft Tactics",
			problems: [
				{
					title: "Return Line Siphoning",
					desc: "Invisible siphoning of fuel directly from the return line while driving.",
				},
				{
					title: "Fuel Card Abuse",
					desc: "Fueling another vehicle and pocketing the cash from the intended pump station.",
				},
				{
					title: "Odometer Tampering",
					desc: "Artificially increasing mileage readings to hoard and sell saved fuel quotas.",
				},
				{
					title: "Gas Under-filling",
					desc: "At CNG stations, gas is often dispensed at lower pressure while charging full prices.",
				},
			],
			toolsTitle: "Fuel Analytics Engine",
			tools: [
				{
					label: "Graphs",
					title: "Theft Visualization",
					desc: "An intuitive chart exposing erratic consumption drops representing clear thefts.",
				},
				{
					label: "Alerts",
					title: "Instant Reactions",
					desc: "Receive immediate SOS alerts in Telegram upon any detected unauthorized volume decrease.",
				},
				{
					label: "Rating",
					title: "Driver Economy",
					desc: "Compare drivers operating identical trucks on similar routes to expose excessive consumption patterns.",
				},
				{
					label: "Stations",
					title: "Credit Card Reconciliation",
					desc: "Compare card transaction records with actual GPS location and physical fuel intake data.",
				},
			],
			advantagesTitle: "Solution Benefits",
			advantages: [
				{
					title: "Save Up to 30%",
					desc: "Dramatically lower fuel expenditures by securing the fleet.",
				},
				{
					title: "Driver Discipline",
					desc: "Stealing naturally stops when personnel are aware of the telemetry system.",
				},
				{
					title: "Engine Health",
					desc: "Spotting abnormal consumptions leads to preemptive engine and pressure system tuning.",
				},
				{
					title: "Swift ROI",
					desc: "The cost of sensors pays for itself typically between 2 to 3 months.",
				},
			],
			faqs: [
				{
					q: "Is it possible to cheat the sensor?",
					a: "No. The system is securely sealed and physically tampering triggers immediate system alerts.",
				},
				{
					q: "How are passenger cars monitored?",
					a: "Light vehicles connect directly via the CAN bus or OBDII port to pull the onboard computer's data.",
				},
				{
					q: "Does extreme heat compromise accuracy?",
					a: "Yes, diesel expands with heat, but our sensors utilize thermal compensation to output accurate masses.",
				},
				{
					q: "Does it work with irregularly shaped tanks?",
					a: "During installation, an exact table is made mapping fluid height to actual volume.",
				},
				{
					q: "Can poor fuel quality be detected?",
					a: "Indirectly. Reduced volumetric efficiency after specific fueling sessions identifies poor quality.",
				},
				{
					q: "Will the system detect siphoning on the go?",
					a: "Absolutely. Continuous sensor telemetry flags any unexplainable volume loss beyond maximum engine consumption capabilities.",
				},
				{
					q: "Can flow meters be attached?",
					a: "Yes, installation parallel to the main fuel line tracks every single drop combusted.",
				},
			],
			extraBlocks: [
				{
					title: "High-Precision Level Sensors",
					desc: "Factory dashboards have a built in 15% error margin. Our digital probes track with an accuracy of only 1-2 liters.",
				},
				{
					title: "CNG and LPG Control",
					desc: "Wialon accurately converts gas pressures into raw volume mapping true consumptions.",
				},
			],
		},
		logistics: {
			title: "Logistics",
			heroTitle:
				"Logistics: Smart Deliveries from Urban Centers to Rural Villages",
			heroDesc:
				"Dedicated software for logistics networks, e-commerce, and fast-moving consumer goods delivery fleets.",
			problemsTitle: "The Chaos of Manual Logistics",
			problems: [
				{
					title: "Landmarks Instead of Addresses",
					desc: "Couriers circling neighborhoods to find an undocumented street address.",
				},
				{
					title: "Endless Phone Calls",
					desc: "Dispatchers continuously asking 'Where are you right now?' wasting immense organizational time.",
				},
				{
					title: "Missed Deadlines",
					desc: "Delivery teams getting stuck in traffic or performing personal tasks leading to dissatisfied customers.",
				},
				{
					title: "Lost Documentation",
					desc: "Misplaced physical delivery receipts stalling accounting and billing operations.",
				},
			],
			toolsTitle: "Wialon Logistics Ecosystem",
			tools: [
				{
					label: "Planning",
					title: "Distribution",
					desc: "Rapidly import daily orders via custom APIs and distribute them intelligently on the routing map.",
				},
				{
					label: "App",
					title: "Office in a Smartphone",
					desc: "Couriers utilize GPS apps to visualize the next task and trace optimal turn-by-turn routes via integrations.",
				},
				{
					label: "Control",
					title: "Real-time Tracking",
					desc: "Live tracking registers whenever the driver approaches, serves, or skips the customer's geofence.",
				},
				{
					label: "Analytics",
					title: "Courier Scorecards",
					desc: "Review aggregated data regarding on-time percentages, serving durations, and customer reviews.",
				},
			],
			advantagesTitle: "Solution Benefits",
			advantages: [
				{
					title: "Cost Minimization",
					desc: "Streamlined algorithms ensure minimal detours and lower fuel consumption.",
				},
				{
					title: "Enhanced Service",
					desc: "Clients receive deliveries strictly within designated timing windows.",
				},
				{
					title: "Paperless Progress",
					desc: "Fully digitized Proof of Delivery directly sent to accounting servers.",
				},
				{
					title: "Complete Visibility",
					desc: "Absolute transparency over every moving asset throughout the distribution day.",
				},
			],
			faqs: [
				{
					q: "Do couriers need dedicated GPS hardware?",
					a: "No, the mobile app leverages the employee's existing smartphone for tracking functions.",
				},
				{
					q: "Is integration with independent E-commerce platforms possible?",
					a: "Absolutely, utilizing Wialon's flexible REST APIs ensures smooth connectivity.",
				},
				{
					q: "What happens during a cellular blackout?",
					a: "The mobile app retains tasks and telemetry offline, synchronizing automatically when back online.",
				},
				{
					q: "Are automated customer SMS notifications available?",
					a: "Yes, alerts can be sent regarding estimated time of arrivals containing tracking URLs.",
				},
				{
					q: "Is cash collection supported?",
					a: "Indeed, personnel can confirm cash intake directly inside the interface.",
				},
				{
					q: "How to deal with unmapped regions?",
					a: "Dispatchers can pin exact geographic coordinates overriding incomplete street directories.",
				},
				{
					q: "Is this viable for distribution agents?",
					a: "Perfectly designed to manage store visitations, dwell times, and physical merchandise drop-offs.",
				},
			],
			extraBlocks: [
				{
					title: "Intelligent Routing against Traffic",
					desc: "Automated routing factors in delivery windows, payload limits, and live traffic maps eliminating redundant travel distances.",
				},
				{
					title: "Electronic Proof of Delivery (POD)",
					desc: "Empower drivers to capture photographic evidence, digital signatures, and time-stamped location tags preventing dispute claims.",
				},
			],
		},
		wiatag: {
			title: "WiaTag",
			heroTitle: "WiaTag: Transforming Smartphones into Trackers",
			heroDesc:
				"Effective tracking for mobile staff without the overhead of purchasing extra GPS hardware. The perfect utility for couriers, sales reps, and field engineers.",
			problemsTitle: "Risks Associated with Field Agents",
			problems: [
				{
					title: "Fictitious Store Visits",
					desc: "A retail agent logs a client visit from their home utilizing location spoofing applications.",
				},
				{
					title: "Squandered Time",
					desc: "Personnel managing personal chores on company time diminishing daily productivity.",
				},
				{
					title: "Safety Compromised",
					desc: "Lack of constant communication with workers posted at remote or hazardous infrastructures.",
				},
				{
					title: "Paperwork Nightmares",
					desc: "Cumbersome and delayed transmissions of field imagery back to central managers via non-standard messengers.",
				},
			],
			toolsTitle: "Mobile Operator Utilities",
			tools: [
				{
					label: "Location",
					title: "Accurate Routing",
					desc: "Plot the exact steps of every field worker outlining precise transit durations and stationary times.",
				},
				{
					label: "Data",
					title: "Photos and Chat",
					desc: "Direct communications coupled with instantaneous image sharing strictly referenced to mapping coordinates.",
				},
				{
					label: "SOS",
					title: "Emergency Broadcasts",
					desc: "In precarious scenarios, the user triggers panic signals instantly alarming dispatchers pinpointing exactly where help is needed.",
				},
				{
					label: "Discipline",
					title: "NFC and QR Scans",
					desc: "Demand proof of presence via obligatory scannings of NFC tags firmly positioned on-site.",
				},
			],
			advantagesTitle: "WiaTag Advantages",
			advantages: [
				{
					title: "Instant Deployment",
					desc: "Configuration setup simply requires scanning an authorization QR code.",
				},
				{
					title: "Cost Effective",
					desc: "Leverage the power of personnel's pre-owned consumer electronics.",
				},
				{
					title: "Hardware Universal",
					desc: "Flawless performance across mainstream Android and iOS platforms.",
				},
				{
					title: "Remote Calibration",
					desc: "Dispatchers possess the authority to alter data transmission parameters directly from the dashboard.",
				},
			],
			faqs: [
				{
					q: "Is tracking reliant on a stable data connection?",
					a: "Offline mode captures continuous tracks to be dispatched immediately upon reconnecting to the grid.",
				},
				{
					q: "Is monitoring strictly enforced post-shift?",
					a: "Agents retain the right to terminate session tracking to protect personal liberties upon duty conclusion.",
				},
				{
					q: "Are massive data tariffs expected?",
					a: "Data transmission for locational telemetry is engineered to be astoundingly low-bandwidth.",
				},
				{
					q: "Can WiaTag be utilized on privately owned devices?",
					a: "Yes. Application rights can rapidly be revoked upon employment termination.",
				},
				{
					q: "Will continuous GPS drain battery power?",
					a: "Utilizing Lite operations with battery-friendly optimizations ensures usage throughout an extended shift.",
				},
				{
					q: "Is surveillance covert?",
					a: "No, a persistent notification ensures transparency demonstrating that GPS telemetry is actively running.",
				},
				{
					q: "Can advanced tasking be established?",
					a: "While capable, complex delivery assignments are better deployed using WiaTag's sister application 'Logistics'.",
				},
			],
			extraBlocks: [
				{
					title: "Surveillance Beyond the Truck Cabin",
					desc: "Static trackers are useless for walking personnel. WiaTag overcomes this by adopting consumer smartphones.",
				},
				{
					title: "Smarter Energy Algorithms",
					desc: "Employs cell-tower cross-referencing indoors alongside accelerometers to detect motionlessness halting unneeded GPS scans.",
				},
				{
					title: "Anti-Fraud Technologies",
					desc: "Robust routines immediately identify simulated locations, unpermitted time shifting, and battery tamperings.",
				},
			],
		},
	},
} as any;
