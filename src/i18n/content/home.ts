// Главная GPS24. Тексты написаны заново; цифр о компании нет намеренно.
import type { Locale, PageKey } from "../types";
import type { IconName, Localized } from "./landing-types";

interface HomeContent {
	meta: { title: string; description: string };
	hero: { tag: string; title: string; subtitle: string; cta: string; secondary: string; points: string[] };
	solutions: { eyebrow: string; title: string; items: { key: PageKey; text: string; more: string }[] };
	gains: { eyebrow: string; title: string; items: { icon: IconName; title: string; text: string }[] };
	industries: { eyebrow: string; title: string; more: string; items: { id: string; icon: IconName; label: string }[] };
	steps: { eyebrow: string; title: string; items: { title: string; text: string }[] };
	faq: { title: string; items: { question: string; answer: string }[] };
	cta: { tag: string; title: string; desc: string };
}

export const homeContent: Localized<HomeContent> = {
	ru: {
		meta: {
			title: "GPS-мониторинг транспорта и контроль топлива в Узбекистане | GPS24.UZ",
			description:
				"GPS24 подключает автопарк к онлайн-мониторингу: местоположение и маршруты, контроль топлива, видеонаблюдение. Подбор и установка трекеров, настройка отчётов.",
		},
		hero: {
			tag: "Онлайн-мониторинг 24/7 по всему Узбекистану",
			title: "Автопарк под контролем. Расходы — тоже",
			subtitle:
				"Видно, где каждая машина, сколько она проехала и сколько топлива сожгла. Устанавливаем оборудование, настраиваем отчёты и уведомления под ваши задачи.",
			cta: "Рассчитать стоимость",
			secondary: "GPS-мониторинг",
			points: ["Местоположение онлайн", "Заправки и сливы", "Видео из кабины"],
		},
		solutions: {
			eyebrow: "Решения",
			title: "Три инструмента, одна система",
			items: [
				{ key: "gps_monitoring", text: "Где машина сейчас, где была, сколько стояла. Геозоны, стиль вождения, отчёты по пробегу.", more: "Подробнее" },
				{ key: "fuel_control", text: "Датчики в баке или данные CAN: каждая заправка и каждый слив на графике.", more: "Подробнее" },
				{ key: "video_monitoring", text: "Камеры на дорогу, в кабину и кузов. Видео открывается прямо из трека.", more: "Подробнее" },
				{ key: "equipment_hub", text: "Трекеры Teltonika и Queclink, датчики топлива и температуры, камеры.", more: "Каталог" },
			],
		},
		gains: {
			eyebrow: "Что меняется",
			title: "Куда перестают уходить деньги",
			items: [
				{ icon: "route", title: "Лишние километры", text: "Поездки «по своим делам» и объезды видны на треке и в отчёте по пробегу." },
				{ icon: "fuel", title: "Топливо", text: "Сливы и завышенные заправки находятся сразу, а не в конце месяца." },
				{ icon: "crane", title: "Простой техники", text: "Моточасы и стоянки показывают, сколько техника реально работала." },
				{ icon: "gauge", title: "Аварийность и износ", text: "Рейтинг водителей помогает снизить превышения и резкие манёвры." },
			],
		},
		industries: {
			eyebrow: "Отрасли",
			title: "Настраиваем под вашу работу",
			more: "Все отрасли",
			items: [
				{ id: "gruzoperevozki", icon: "truck", label: "Грузоперевозки" },
				{ id: "stroitelstvo", icon: "crane", label: "Стройка и спецтехника" },
				{ id: "passazhiry", icon: "bus", label: "Пассажирский транспорт" },
				{ id: "taksi", icon: "car", label: "Такси и аренда" },
				{ id: "dostavka", icon: "store", label: "Доставка и дистрибуция" },
				{ id: "agro", icon: "wheat", label: "Сельское хозяйство" },
			],
		},
		steps: {
			eyebrow: "Подключение",
			title: "От заявки до первых отчётов",
			items: [
				{ title: "Разбираем задачи", text: "Узнаём, что нужно контролировать, и считаем технику по типам." },
				{ title: "Подбираем и ставим", text: "Выбираем трекеры и датчики, монтируем и проверяем передачу данных." },
				{ title: "Настраиваем", text: "Геозоны, нормы расхода, уведомления и отчёты под вашу структуру." },
				{ title: "Сопровождаем", text: "Обучаем сотрудников и остаёмся на связи после запуска." },
			],
		},
		faq: {
			title: "Частые вопросы",
			items: [
				{ question: "Сколько стоит подключение?", answer: "Стоимость зависит от количества и типа техники и от того, нужны ли датчики топлива и камеры. Оставьте заявку — пришлём расчёт под ваш парк." },
				{ question: "Сколько занимает установка?", answer: "Монтаж трекера на одну машину обычно занимает несколько часов. Датчики топлива с тарировкой — дольше. Время согласуем так, чтобы техника не простаивала." },
				{ question: "Можно ли подключить небольшой парк?", answer: "Да. Подключаем и одну машину, и большой автопарк — набор функций одинаковый." },
				{ question: "Работает ли система за пределами Ташкента?", answer: "Да. Трекер передаёт данные через мобильную сеть, поэтому работает везде, где есть связь. Без связи точки сохраняются в памяти и передаются позже." },
			],
		},
		cta: {
			tag: "Расчёт стоимости",
			title: "Посчитаем подключение вашего автопарка",
			desc: "Оставьте заявку: уточним задачи, подберём оборудование и пришлём предложение со стоимостью.",
		},
	},
	uz: {
		meta: {
			title: "O'zbekistonda transport GPS-monitoringi va yoqilg'i nazorati | GPS24.UZ",
			description:
				"GPS24 avtoparkni onlayn monitoringga ulaydi: joylashuv va marshrutlar, yoqilg'i nazorati, videokuzatuv. Trekerlarni tanlash va o'rnatish, hisobotlarni sozlash.",
		},
		hero: {
			tag: "O'zbekiston bo'ylab 24/7 onlayn-monitoring",
			title: "Avtopark nazoratda. Xarajatlar ham",
			subtitle:
				"Har bir mashina qayerdaligi, qancha yurgani va qancha yoqilg'i sarflagani ko'rinib turadi. Uskunani o'rnatamiz, hisobot va bildirishnomalarni vazifalaringizga moslab sozlaymiz.",
			cta: "Narxni hisoblash",
			secondary: "GPS-monitoring",
			points: ["Onlayn joylashuv", "Quyish va to'kishlar", "Kabinadan video"],
		},
		solutions: {
			eyebrow: "Yechimlar",
			title: "Uchta vosita, bitta tizim",
			items: [
				{ key: "gps_monitoring", text: "Mashina hozir qayerda, qayerda bo'lgan, qancha turgan. Geozonalar, haydash uslubi, yurish hisobotlari.", more: "Batafsil" },
				{ key: "fuel_control", text: "Bakdagi datchiklar yoki CAN ma'lumotlari: har bir quyish va to'kish grafikda.", more: "Batafsil" },
				{ key: "video_monitoring", text: "Yo'l, kabina va kuzov kameralari. Video to'g'ridan-to'g'ri trekdan ochiladi.", more: "Batafsil" },
				{ key: "equipment_hub", text: "Teltonika va Queclink trekerlari, yoqilg'i va harorat datchiklari, kameralar.", more: "Katalog" },
			],
		},
		gains: {
			eyebrow: "Nima o'zgaradi",
			title: "Pul qayerga ketmay qo'yadi",
			items: [
				{ icon: "route", title: "Ortiqcha kilometrlar", text: "Shaxsiy safarlar va aylanma yo'llar trekda va yurish hisobotida ko'rinadi." },
				{ icon: "fuel", title: "Yoqilg'i", text: "To'kish va oshirilgan quyishlar oy oxirida emas, darhol aniqlanadi." },
				{ icon: "crane", title: "Texnikaning bekor turishi", text: "Motosoat va to'xtashlar texnika aslida qancha ishlaganini ko'rsatadi." },
				{ icon: "gauge", title: "Avariya va eskirish", text: "Haydovchilar reytingi tezlikni oshirish va keskin manyovrlarni kamaytirishga yordam beradi." },
			],
		},
		industries: {
			eyebrow: "Sohalar",
			title: "Ishingizga moslab sozlaymiz",
			more: "Barcha sohalar",
			items: [
				{ id: "gruzoperevozki", icon: "truck", label: "Yuk tashish" },
				{ id: "stroitelstvo", icon: "crane", label: "Qurilish va maxsus texnika" },
				{ id: "passazhiry", icon: "bus", label: "Yo'lovchi transporti" },
				{ id: "taksi", icon: "car", label: "Taksi va ijara" },
				{ id: "dostavka", icon: "store", label: "Yetkazib berish va distribyutsiya" },
				{ id: "agro", icon: "wheat", label: "Qishloq xo'jaligi" },
			],
		},
		steps: {
			eyebrow: "Ulanish",
			title: "Arizadan birinchi hisobotlargacha",
			items: [
				{ title: "Vazifalarni aniqlaymiz", text: "Nimani nazorat qilish kerakligini bilib olamiz va texnikani turlari bo'yicha hisoblaymiz." },
				{ title: "Tanlaymiz va o'rnatamiz", text: "Treker va datchiklarni tanlaymiz, montaj qilamiz va ma'lumot uzatilishini tekshiramiz." },
				{ title: "Sozlaymiz", text: "Geozonalar, sarf me'yorlari, bildirishnomalar va hisobotlar tuzilmangizga mos." },
				{ title: "Kuzatib boramiz", text: "Xodimlarni o'rgatamiz va ishga tushirilgandan keyin ham aloqada qolamiz." },
			],
		},
		faq: {
			title: "Ko'p so'raladigan savollar",
			items: [
				{ question: "Ulash qancha turadi?", answer: "Narx texnika soni va turiga hamda yoqilg'i datchiklari va kameralar kerakligiga bog'liq. Ariza qoldiring — avtoparkingiz uchun hisob-kitob yuboramiz." },
				{ question: "O'rnatish qancha vaqt oladi?", answer: "Bitta mashinaga treker montaji odatda bir necha soat davom etadi. Tarirovkali yoqilg'i datchiklari — uzoqroq. Vaqtni texnika bekor turmaydigan qilib kelishamiz." },
				{ question: "Kichik avtoparkni ulash mumkinmi?", answer: "Ha. Bitta mashinani ham, katta avtoparkni ham ulaymiz — imkoniyatlar bir xil." },
				{ question: "Tizim Toshkentdan tashqarida ishlaydimi?", answer: "Ha. Treker ma'lumotlarni mobil tarmoq orqali uzatadi, shuning uchun aloqa bor joyda ishlaydi. Aloqa bo'lmasa, nuqtalar xotirada saqlanadi va keyinroq uzatiladi." },
			],
		},
		cta: {
			tag: "Narxni hisoblash",
			title: "Avtoparkingizni ulash narxini hisoblab beramiz",
			desc: "Ariza qoldiring: vazifalarni aniqlaymiz, uskunani tanlaymiz va narxi ko'rsatilgan taklifni yuboramiz.",
		},
	},
};

export function getHomeContent(lang: Locale): HomeContent {
	return lang === "uz" ? homeContent.uz : homeContent.ru;
}
