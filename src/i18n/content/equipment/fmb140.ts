import type { Locale } from "../../types";

export const fmb140 = {
	ru: {
		seo: {
			title: "Teltonika FMB140: Трекер и CAN-считыватель в одном корпусе",
			description:
				"Уникальное устройство «2-в-1». Читает данные бортового компьютера (расход топлива, пробег, обороты) без дополнительных адаптеров.",
		},
		hero: {
			title:
				'Teltonika FMB140:<br /><span class="text-[#008744]">Трекер и CAN-считыватель в одном корпусе</span>',
			desc: "Уникальное устройство «2-в-1». Читает данные бортового компьютера (расход топлива, пробег, обороты) без дополнительных адаптеров. Лучшее решение для лизинговых авто, такси и легкого коммерческого транспорта (LCV) в Узбекистане.",
			btn: "Заказать FMB140",
			label: "GPS Трекер FMB140",
		},
		intro: {
			title: "Вся правда о машине без врезки в бак",
			p1: "Раньше, чтобы видеть уровень топлива и точный пробег, нужно было покупать трекер, отдельно докупать CAN-адаптер или сверлить бак. Это долго и дорого.",
			p2: "FMB140 решает эту проблему. Внутри этого компактного корпуса уже встроен чип для чтения CAN-шины (функционал ALL-CAN300). Это означает, что вы можете подключить его к Chevrolet Cobalt, Gentra, Isuzu, Ford Transit или MAN и сразу получать цифровые данные.",
		},
		fuelControl: {
			title: "Идеален для гарантийных авто (Chevrolet / Kia)",
			desc: "Владельцы новых автопарков в Ташкенте боятся слететь с гарантии при установке GPS. FMB140 позволяет считывать данные бесконтактно.",
			items: [
				{
					icon: "ShieldCheck",
					iconColor: "text-emerald-600",
					iconBg: "bg-emerald-100",
					title: "Сохранение гарантии",
					desc: "Мы не режем провода и не сверлим бак. Подключение к витой паре CAN-шины позволяет дилеру не видеть следов вмешательства.",
				},
				{
					icon: "Zap",
					iconColor: "text-blue-600",
					iconBg: "bg-blue-100",
					title: "Цифровая точность",
					desc: "Получайте данные о расходе бензина, реальном одометре и температуре двигателя напрямую из ЭБУ автомобиля.",
				},
			],
		},
		problems: {
			title: "Проблемы, которые решает FMB140",
			desc: "Установка обычного трекера на современные машины дает мало информации. FMB140 закрывает слепые зоны:",
			items: [
				{
					icon: "Gauge",
					iconColor: "text-emerald-500",
					iconBg: "bg-emerald-50",
					title: "Контроль бензина",
					desc: "На легковые авто нельзя поставить «линейку» в бак. FMB140 берет точные данные о расходе с форсунок или штатного поплавка.",
				},
				{
					icon: "Activity",
					iconColor: "text-blue-500",
					iconBg: "bg-blue-50",
					title: "Накрутка пробега",
					desc: "Водители часто используют «моталки» одометра. FMB140 передает пробег с «мозгов» (ЭБУ), который невозможно подделать.",
				},
				{
					icon: "Thermometer",
					iconColor: "text-red-500",
					iconBg: "bg-red-50",
					title: "Перегрев двигателя",
					desc: "В жару +45°C важно видеть температуру тосола. Если машина закипает, диспетчер узнает об этом первым.",
				},
				{
					icon: "Zap",
					iconColor: "text-amber-500",
					iconBg: "bg-amber-50",
					title: "Стиль вождения",
					desc: "Обычный трекер видит только скорость. FMB140 видит обороты двигателя (RPM) и насколько сильно водитель давит на педаль газа.",
				},
			],
		},
		features: {
			title: "Данные CAN-шины (Что мы видим?)",
			label: "CAN-параметр",
			items: [
				{
					id: "fuel",
					label: "Топливо",
					title: "Надежный контроль, точные данные",
					desc: "Уровень топлива (в % или литрах), суммарный расход за поездку, мгновенный расход. Данные без погрешности аналоговых сигналов.",
				},
				{
					id: "engine",
					label: "Двигатель",
					title: "RPM и Температура",
					desc: "Обороты двигателя (контроль перегазовки) и температура (защита от перегрева). Точный учет моточасов.",
				},
				{
					id: "security",
					label: "Безопасность",
					title: "Двери и Ремни",
					desc: "Статус каждой двери, капота и багажника. Статус ремней безопасности водителя и пассажира.",
				},
				{
					id: "ecol",
					label: "AdBlue / Эко",
					title: "Для Евро-5/6",
					desc: "Уровень жидкости AdBlue (мочевины) для современных грузовиков. Помогает избежать штрафов и поломок.",
				},
			],
		},
		evBlock: {
			title: "Bluetooth LE: Больше чем просто GPS",
			desc: "Несмотря на встроенный CAN, трекер поддерживает Bluetooth LE для беспроводных датчиков температуры и влажности.",
			badge: "Беспроводное расширение",
			cardTitle: "Bluetooth 4.0",
			cardDesc:
				"Связь с водителем через Bluetooth гарнитуру и поддержка сотен беспроводных аксессуаров Teltonika.",
			stats: [
				{ title: "Temp", desc: "Датчики температуры." },
				{ title: "ID", desc: "BLE-метки водителя." },
			],
		},
		advantages: {
			title: "Преимущества FMB140",
			items: [
				{
					title: "Цена/Качество",
					desc: "Дешевле, чем покупать Трекер + CAN-адаптер отдельно.",
				},
				{
					title: "Меньше проводов",
					desc: "Быстрая установка, меньше риск плохого контакта.",
				},
				{
					title: "Поддержка 2500+ авто",
					desc: "База Teltonika покрывает 99% рынка Узбекистана.",
				},
				{ title: "Компактность", desc: "Легко спрятать, встроенные антенны." },
			],
		},
		faq: {
			title: "Вопросы по FMB140",
			items: [
				{
					q: "Подойдет ли FMB140 на Chevrolet Cobalt?",
					a: "Да, это идеальный выбор. Он считывает пробег, расход топлива, обороты, статус дверей и ремней безопасности.",
				},
				{
					q: "В чем отличие от FMB920 или FMB125?",
					a: "Главное отличие — встроенный CAN-процессор. К моделям 920/125 нужно докупать внешний адаптер (LV-CAN200), а в FMB140 он уже внутри.",
				},
				{
					q: "Поддерживает ли он 4G?",
					a: "Нет, модель FMB140 работает в сети 2G. Для поддержки 4G рассмотрите модель FMC140.",
				},
				{
					q: "Нужно ли настраивать CAN вручную?",
					a: "Нет. Наши специалисты загружают в трекер нужную программу для вашей модели авто.",
				},
				{
					q: "Можно ли заглушить двигатель?",
					a: "Да. У него есть цифровой выход для подключения реле блокировки.",
				},
				{
					q: "Видит ли он уровень газа (Метан)?",
					a: "Через CAN-шину уровень метана обычно не передается. Мы рекомендуем ставить отдельный датчик давления.",
				},
			],
		},
		cta: {
			label: "Обсудим проект?",
			title: "Заказать Teltonika FMB140",
			desc: "Оставьте заявку, и наши специалисты подберут оптимальный тарифный план и договорятся о времени установки.",
			dept: "Отдел продаж",
		},
	},
	uz: {
		seo: {
			title: "Teltonika FMB140 — bakni teshmasdan CAN orqali yoqilg'i nazorati",
			description:
				"FMB140 ichiga CAN-o'quvchi o'rnatilgan: lizingdagi va kafolatli avtomobillarga simlarni kesmasdan ulanadi, masofa va yoqilg'i sarfini bort kompyuteridan o'qiydi.",
		},
		hero: {
			title:
				'Teltonika FMB140:<br /><span class="text-[#008744]">Treker va CAN-o\'quvchi bitta korpusda</span>',
			desc: "Aksariyat trekerlarga CAN-shinani o'qish uchun alohida adapter kerak bo'ladi — FMB140da bu funksiya allaqachon ichkarida. Natijada O'zbekistondagi lizing avtomobillari, taksi va yengil tijorat transporti (LCV) uchun bitta qurilmada ikkita vazifa hal bo'ladi.",
			btn: "FMB140 buyurtma berish",
			label: "GPS Treker FMB140",
		},
		intro: {
			title: "Bakka tegmasdan mashina haqida to'liq ma'lumot",
			p1: "Yoqilg'i darajasi yoki aniq bosib o'tilgan masofani bilish uchun avval ikki yo'l bor edi: bakni teshib fizik datchik o'rnatish yoki alohida CAN-adapter sotib olish. Ikkalasi ham qo'shimcha xarajat va vaqt talab qiladi, ba'zan esa kafolatni bekor qiladi.",
			p2: "FMB140 buni soddalashtiradi — korpus ichida CAN-shinasini (avtomobilning bort tarmog'ini) o'qiydigan chip bor, ya'ni ALL-CAN300 adapterining funksiyasi trekerga integratsiya qilingan. Chevrolet Cobalt, Gentra, Isuzu, Ford Transit yoki MAN-ga ulaganingizdan so'ng raqamli ma'lumotlar darhol ko'rina boshlaydi — qo'shimcha modul sotib olishga hojat yo'q.",
		},
		fuelControl: {
			title: "Kafolat bekor bo'lishidan qo'rqmang (Chevrolet / Kia)",
			desc: "Toshkentdagi yangi avtopark egalari uchun eng katta xavotir — GPS o'rnatish diler kafolatini bekor qilib qo'yishi. FMB140 bu muammoni hal qiladi, chunki u simlarga aralashmasdan ishlaydi.",
			items: [
				{
					icon: "ShieldCheck",
					iconColor: "text-emerald-600",
					iconBg: "bg-emerald-100",
					title: "Kafolat saqlanib qoladi",
					desc: "O'rnatishda simlar kesilmaydi, bak teshilmaydi. Treker CAN-shinaning buralgan juftlik simlariga ulanadi, shuning uchun diler tekshiruvida aralashuv izi qolmaydi.",
				},
				{
					icon: "Zap",
					iconColor: "text-blue-600",
					iconBg: "bg-blue-100",
					title: "Raqamli, ya'ni aniqroq ma'lumot",
					desc: "Benzin sarfi, haqiqiy odometr ko'rsatkichi va dvigatel harorati bevosita avtomobilning ECU (elektron boshqaruv bloki)dan olinadi — analog datchiklarga xos xatoliklarsiz.",
				},
			],
		},
		problems: {
			title: "FMB140 qaysi muammolarni yopadi?",
			desc: "Zamonaviy avtomobilga oddiy treker o'rnatilsa, u faqat joylashuvni ko'rsatadi. FMB140 esa quyidagi ko'r nuqtalarni ochadi:",
			items: [
				{
					icon: "Gauge",
					iconColor: "text-emerald-500",
					iconBg: "bg-emerald-50",
					title: "Yengil avtomobilda yoqilg'ini qanday ko'rish mumkin?",
					desc: "Yengil mashina bakiga «tayoqcha» datchik joylashtirib bo'lmaydi — joy yo'q. FMB140 sarf haqidagi ma'lumotni forsunkalar yoki shtat datchigidan, ya'ni bortdagi tayyor manbadan oladi.",
				},
				{
					icon: "Activity",
					iconColor: "text-blue-500",
					iconBg: "bg-blue-50",
					title: "Spidometrni «aylantirish»",
					desc: "Ba'zi haydovchilar odometr ko'rsatkichini sun'iy oshirib yoki kamaytirib qo'yishadi. FMB140 masofani to'g'ridan-to'g'ri ECUdan oladi, bu raqamni soxtalashtirib bo'lmaydi.",
				},
				{
					icon: "Thermometer",
					iconColor: "text-red-500",
					iconBg: "bg-red-50",
					title: "Yozning jazirama isig'ida qizib ketish",
					desc: "+45°C haroratda dvigatel tez qiziydi. Sovutish suyuqligi haroratini onlayn ko'rish orqali dispetcher muammoni haydovchidan oldinroq sezishi mumkin.",
				},
				{
					icon: "Zap",
					iconColor: "text-amber-500",
					iconBg: "bg-amber-50",
					title: "Haydash uslubini baholash",
					desc: "Oddiy treker faqat tezlikni biladi. FMB140 esa dvigatel aylanmalarini (RPM) va gaz pedali qanchalik qattiq bosilayotganini ham ko'rsatadi.",
				},
			],
		},
		features: {
			title: "CAN-shinasidan qanday ma'lumot olinadi?",
			label: "CAN-parametr",
			items: [
				{
					id: "fuel",
					label: "Yoqilg'i",
					title: "Aniq raqamlar, taxmin emas",
					desc: "Yoqilg'i darajasi (% yoki litrda), safar davomidagi umumiy va lahzalik sarf — bularning barchasi analog signallarga xos xatoliklarsiz, to'g'ridan-to'g'ri bort kompyuteridan keladi.",
				},
				{
					id: "engine",
					label: "Dvigatel",
					title: "Aylanmalar va harorat",
					desc: "Dvigatel aylanmalari (peregazovkani nazorat qilish uchun) va harorati (qizib ketishdan ogohlantirish uchun). Motor-soatlar — dvigatel ishlagan real vaqt — ham aniq hisoblanadi.",
				},
				{
					id: "security",
					label: "Xavfsizlik",
					title: "Eshik va kamar holati",
					desc: "Har bir eshik, kapot va yukxonaning ochiq/yopiqligi. Haydovchi va yo'lovchi xavfsizlik kamarini taqib-taqmagani ham ko'rinadi.",
				},
				{
					id: "ecol",
					label: "AdBlue / Eko",
					title: "Yevro-5/6 standartidagi yuk mashinalari uchun",
					desc: "AdBlue (mochevina eritmasi) darajasini kuzatish tugab qolishdan kelib chiqadigan jarima va motor nosozliklarining oldini oladi.",
				},
			],
		},
		evBlock: {
			title: "Bluetooth LE: CANdan tashqari yana bir imkoniyat",
			desc: "CAN-o'quvchi o'rnatilgan bo'lsa-da, treker simsiz Bluetooth LE datchiklarini ham qo'llab-quvvatlaydi — masalan, harorat yoki namlikni kuzatish uchun, sim tortishga hojat qolmaydi.",
			badge: "Simsiz kengaytirish",
			cardTitle: "Bluetooth 4.0",
			cardDesc:
				"Bluetooth garnitura orqali haydovchi bilan aloqa o'rnatish va Teltonikaning yuzlab simsiz aksessuarlarini ulash mumkin.",
			stats: [
				{ title: "Temp", desc: "Harorat datchiklari" },
				{ title: "ID", desc: "Haydovchini aniqlovchi BLE-metkalar" },
			],
		},
		advantages: {
			title: "FMB140 nima uchun tanlanadi",
			items: [
				{
					title: "Narx/sifat nisbati",
					desc: "Treker va CAN-adapterni alohida sotib olishdan ko'ra arzonroqqa tushadi.",
				},
				{
					title: "Kamroq sim, kamroq muammo",
					desc: "O'rnatish tezroq bo'ladi, kontakt yomonlashishi xavfi kamayadi.",
				},
				{
					title: "2500 dan ortiq model bazasi",
					desc: "Teltonikaning CAN-bazasi O'zbekiston avtobozorining aksariyat modellarini qamrab oladi.",
				},
				{
					title: "Ixchamlik",
					desc: "Yashirish oson, antennalari korpus ichida.",
				},
			],
		},
		faq: {
			title: "FMB140 haqida ko'p so'raladigan savollar",
			items: [
				{
					q: "FMB140 Chevrolet Cobalt-ga o'rnatiladimi?",
					a: "Ha, bu eng mos variantlardan biri. U masofa, yoqilg'i sarfi, dvigatel aylanmalari hamda eshik va kamar holatini bort kompyuteridan o'qib beradi.",
				},
				{
					q: "FMB920 yoki FMB125 dan nimasi bilan farqlanadi?",
					a: "Asosiy farq — ichiga o'rnatilgan CAN-protsessor. FMB920 va FMB125 modellariga tashqi CAN-adapter alohida sotib olinadi, FMB140 da esa bu funksiya ichida.",
				},
				{
					q: "4G tarmog'ini qo'llab-quvvatlaydimi?",
					a: "Yo'q, FMB140 faqat 2G tarmog'ida ishlaydi. 4G kerak bo'lsa, FMC140 modeliga qarashni tavsiya qilamiz.",
				},
				{
					q: "CANni o'zim sozlashim kerakmi?",
					a: "Yo'q. Mutaxassislarimiz trekerga sizning avtomobil modelingizga mos dasturni oldindan yuklab beradi.",
				},
				{
					q: "Dvigatelni masofadan o'chirib qo'yish mumkinmi?",
					a: "Ha, trekerda blokirovka relesini ulash uchun alohida raqamli chiqish bor.",
				},
				{
					q: "Metan darajasini ham ko'rsatadimi?",
					a: "Odatda yo'q — bort kompyuterlari metan darajasini CAN-shinaga uzatmaydi. Bunday hollarda alohida gaz bosimi datchigini o'rnatishni tavsiya qilamiz.",
				},
			],
		},
		cta: {
			label: "Loyihani muhokama qilamizmi?",
			title: "Teltonika FMB140 buyurtma berish",
			desc: "So'rovnomani qoldiring — mutaxassislarimiz avtomobilingiz modeliga mos konfiguratsiyani va o'rnatish vaqtini tanlab beradi.",
			dept: "Sotuvlar bo'limi",
		},
	},
	en: {
		seo: {
			title: "Teltonika FMB140: Tracker and CAN Reader in One Housing",
			description:
				"A unique 2-in-1 device. Reads driving computer data (fuel consumption, mileage, RPM) without additional adapters.",
		},
		hero: {
			title:
				'Teltonika FMB140:<br /><span class="text-[#008744]">Tracker and CAN Reader in One Body</span>',
			desc: "Unique 2-in-1 device. Reads dashboard computer data without additional adapters. The best solution for leasing cars, taxis, and LCVs in Uzbekistan.",
			btn: "Order FMB140",
			label: "GPS Tracker FMB140",
		},
		intro: {
			title: "Full visibility without drilling the tank",
			p1: "Previously, to see fuel level and exact mileage, you had to buy a tracker, a separate CAN adapter, or drill the tank. It was slow and expensive.",
			p2: "FMB140 solves this. Inside this compact body is a chip for reading the CAN bus. You can connect it to Chevrolet Cobalt, Gentra, Isuzu, Ford Transit, or MAN and get digital data instantly.",
		},
		fuelControl: {
			title: "Ideal for Warranty Cars (Chevrolet / Kia)",
			desc: "New fleet owners in Tashkent worry about car warranty. FMB140 allows reading data contactlessly.",
			items: [
				{
					icon: "ShieldCheck",
					iconColor: "text-emerald-600",
					iconBg: "bg-emerald-100",
					title: "Warranty Safe",
					desc: "We don't cut wires or drill the tank. Connecting to the CAN bus twisted pair leaves no traces for the dealer.",
				},
				{
					icon: "Zap",
					iconColor: "text-blue-600",
					iconBg: "bg-blue-100",
					title: "Digital Accuracy",
					desc: "Get fuel consumption, real odometer, and engine temperature data directly from the ECU.",
				},
			],
		},
		problems: {
			title: "Problems FMB140 Solves",
			desc: "Standard trackers give limited info on modern cars. FMB140 covers the blind spots:",
			items: [
				{
					icon: "Gauge",
					iconColor: "text-emerald-500",
					iconBg: "bg-emerald-50",
					title: "Fuel Monitoring",
					desc: "You can't put a fuel rod in a sedan tank. FMB140 takes precise usage data from injectors or stock sensors.",
				},
				{
					icon: "Activity",
					iconColor: "text-blue-500",
					iconBg: "bg-blue-50",
					title: "Mileage Fraud",
					desc: "Drivers often try to spoof the odometer. FMB140 gets mileage from the 'brains' (ECU), which is impossible to fake.",
				},
				{
					icon: "Thermometer",
					iconColor: "text-red-500",
					iconBg: "bg-red-50",
					title: "Engine Overheat",
					desc: "In +45°C heat, it's vital to see the coolant temp. If the car boils over, the dispatcher knows first.",
				},
				{
					icon: "Zap",
					iconColor: "text-amber-500",
					iconBg: "bg-amber-50",
					title: "Driving Style",
					desc: "Standard trackers only see speed. FMB140 sees RPM and how hard the driver presses the pedal.",
				},
			],
		},
		features: {
			title: "CAN-bus Data (What do we see?)",
			label: "CAN-parameter",
			items: [
				{
					id: "fuel",
					label: "Fuel",
					title: "Digital Precision",
					desc: "Fuel level (% or liters), total trip consumption, instant usage. Data without signal errors.",
				},
				{
					id: "engine",
					label: "Engine",
					title: "RPM & Temp",
					desc: "Engine RPM (over-revving control) and temperature (overheat protection). Precise engine hours.",
				},
				{
					id: "security",
					label: "Security",
					title: "Doors & Belts",
					desc: "Status of every door, hood, and trunk. Seatbelt status for driver and passenger.",
				},
				{
					id: "ecol",
					label: "AdBlue / Eco",
					title: "For Euro-5/6",
					desc: "AdBlue (urea) level for modern trucks. Helps avoid fines and mechanical failures.",
				},
			],
		},
		evBlock: {
			title: "Bluetooth LE: More than just GPS",
			desc: "Despite the built-in CAN, the tracker supports Bluetooth LE for wireless temperature and moisture sensors.",
			badge: "Wireless Extension",
			cardTitle: "Bluetooth 4.0",
			cardDesc:
				"Driver communication via BLE headset and support for hundreds of Teltonika wireless accessories.",
			stats: [
				{ title: "Temp", desc: "Temperature Sensors." },
				{ title: "ID", desc: "Driver BLE Tags." },
			],
		},
		advantages: {
			title: "FMB140 Advantages",
			items: [
				{
					title: "Price/Quality",
					desc: "Cheaper than buying Tracker + CAN-adapter separately.",
				},
				{
					title: "Less Wiring",
					desc: "Fast installation, less risk of a bad contact.",
				},
				{
					title: "2500+ Vehicles",
					desc: "Teltonika's database covers 99% of the Uzbekistan market.",
				},
				{ title: "Compact", desc: "Easy to hide, internal antennas." },
			],
		},
		faq: {
			title: "FMB140 F.A.Q",
			items: [
				{
					q: "Will FMB140 fit Chevrolet Cobalt?",
					a: "Yes, it is the perfect choice. It reads mileage, fuel, RPM, and door status.",
				},
				{
					q: "Difference from FMB920 or FMB125?",
					a: "Main difference is the built-in CAN processor. No need for external adapters.",
				},
				{
					q: "Does it support 4G?",
					a: "No, FMB140 runs on 2G. For 4G support, consider the FMC140 model.",
				},
				{
					q: "Manual CAN setup?",
					a: "No. Our specialists upload the correct program for your car model.",
				},
				{
					q: "Engine cut-off?",
					a: "Yes. It has a digital output for the immobilizer relay.",
				},
				{
					q: "Methane gas level?",
					a: "Methane level is usually not on CAN. We recommend an external pressure sensor.",
				},
			],
		},
		cta: {
			label: "Discuss a project?",
			title: "Order Teltonika FMB140",
			desc: "Leave a request, and we will pick the best plan and installation time.",
			dept: "Sales Dept.",
		},
	},
} as Record<Locale, any>;
