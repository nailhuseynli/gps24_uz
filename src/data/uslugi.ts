import {
	Cpu,
	Fuel,
	Video,
	Compass,
	Lock,
	Thermometer,
	Activity,
	Database,
	Wrench,
	Globe,
	Scale,
} from "lucide-astro";
import ustanovka_gps_hero from "../assets/images/pages/services/ustanovka_gps_hero.jpg";
import ustanovka_gps_extra_1 from "../assets/images/pages/services/ustanovka_gps_extra_1.jpg";
import ustanovka_gps_extra_2 from "../assets/images/pages/services/ustanovka_gps_extra_2.jpg";
import ustanovka_gps_tab_cars from "../assets/images/pages/services/ustanovka_gps_tab_cars.jpg";
import ustanovka_gps_tab_trucks from "../assets/images/pages/services/ustanovka_gps_tab_trucks.jpg";
import ustanovka_gps_tab_smb from "../assets/images/pages/services/ustanovka_gps_tab_smb.jpg";
import ustanovka_gps_tab_obd from "../assets/images/pages/services/ustanovka_gps_tab_obd.jpg";
import datchiki_topliva_hero from "../assets/images/pages/services/datchiki_topliva_hero.jpg";
import datchiki_topliva_extra_1 from "../assets/images/pages/services/datchiki_topliva_extra_1.jpg";
import datchiki_topliva_extra_2 from "../assets/images/pages/services/datchiki_topliva_extra_2.jpg";
import datchiki_topliva_tab_trucks from "../assets/images/pages/services/datchiki_topliva_tab_trucks.jpg";
import datchiki_topliva_tab_tippers from "../assets/images/pages/services/datchiki_topliva_tab_tippers.jpg";
import datchiki_topliva_tab_special from "../assets/images/pages/services/datchiki_topliva_tab_special.jpg";
import datchiki_topliva_tab_generators from "../assets/images/pages/services/datchiki_topliva_tab_generators.jpg";
import osevaya_nagruzka_hero from "../assets/images/pages/services/osevaya_nagruzka_hero.jpg";
import osevaya_nagruzka_extra_1 from "../assets/images/pages/services/osevaya_nagruzka_extra_1.jpg";
import osevaya_nagruzka_extra_2 from "../assets/images/pages/services/osevaya_nagruzka_extra_2.jpg";
import osevaya_nagruzka_tab_online_weight from "../assets/images/pages/services/osevaya_nagruzka_tab_online_weight.jpg";
import osevaya_nagruzka_tab_events from "../assets/images/pages/services/osevaya_nagruzka_tab_events.jpg";
import osevaya_nagruzka_tab_alerts from "../assets/images/pages/services/osevaya_nagruzka_tab_alerts.jpg";
import osevaya_nagruzka_tab_analytics from "../assets/images/pages/services/osevaya_nagruzka_tab_analytics.jpg";
import videonablyudenie_hero from "../assets/images/pages/services/videonablyudenie_hero.jpg";
import videonablyudenie_extra_1 from "../assets/images/pages/services/videonablyudenie_extra_1.jpg";
import videonablyudenie_extra_2 from "../assets/images/pages/services/videonablyudenie_extra_2.jpg";
import videonablyudenie_tab_online_stream from "../assets/images/pages/services/videonablyudenie_tab_online_stream.jpg";
import videonablyudenie_tab_events from "../assets/images/pages/services/videonablyudenie_tab_events.jpg";
import videonablyudenie_tab_archive from "../assets/images/pages/services/videonablyudenie_tab_archive.jpg";
import videonablyudenie_tab_cabin from "../assets/images/pages/services/videonablyudenie_tab_cabin.jpg";
import datchiki_naklona_hero from "../assets/images/pages/services/datchiki_naklona_hero.jpg";
import datchiki_naklona_extra_1 from "../assets/images/pages/services/datchiki_naklona_extra_1.jpg";
import datchiki_naklona_extra_2 from "../assets/images/pages/services/datchiki_naklona_extra_2.jpg";
import datchiki_naklona_tab_tippers from "../assets/images/pages/services/datchiki_naklona_tab_tippers.jpg";
import datchiki_naklona_tab_excavators from "../assets/images/pages/services/datchiki_naklona_tab_excavators.jpg";
import datchiki_naklona_tab_communal from "../assets/images/pages/services/datchiki_naklona_tab_communal.jpg";
import datchiki_naklona_tab_waste from "../assets/images/pages/services/datchiki_naklona_tab_waste.jpg";
import datchiki_dverey_hero from "../assets/images/pages/services/datchiki_dverey_hero.jpg";
import datchiki_dverey_extra_1 from "../assets/images/pages/services/datchiki_dverey_extra_1.jpg";
import datchiki_dverey_extra_2 from "../assets/images/pages/services/datchiki_dverey_extra_2.jpg";
import datchiki_dverey_tab_alerts from "../assets/images/pages/services/datchiki_dverey_tab_alerts.jpg";
import datchiki_dverey_tab_camera from "../assets/images/pages/services/datchiki_dverey_tab_camera.jpg";
import datchiki_dverey_tab_lock from "../assets/images/pages/services/datchiki_dverey_tab_lock.jpg";
import datchiki_dverey_tab_reports from "../assets/images/pages/services/datchiki_dverey_tab_reports.jpg";
import temperaturnyy_monitoring_hero from "../assets/images/pages/services/temperaturnyy_monitoring_hero.jpg";
import temperaturnyy_monitoring_extra_1 from "../assets/images/pages/services/temperaturnyy_monitoring_extra_1.jpg";
import temperaturnyy_monitoring_tab_charts from "../assets/images/pages/services/temperaturnyy_monitoring_tab_charts.jpg";
import temperaturnyy_monitoring_tab_alerts from "../assets/images/pages/services/temperaturnyy_monitoring_tab_alerts.jpg";
import temperaturnyy_monitoring_tab_reports from "../assets/images/pages/services/temperaturnyy_monitoring_tab_reports.jpg";
import motochasy_hero from "../assets/images/pages/services/motochasy_hero.jpg";
import motochasy_extra_1 from "../assets/images/pages/services/motochasy_extra_1.jpg";
import motochasy_extra_2 from "../assets/images/pages/services/motochasy_extra_2.jpg";
import motochasy_tab_acc from "../assets/images/pages/services/motochasy_tab_acc.jpg";
import motochasy_tab_vibration from "../assets/images/pages/services/motochasy_tab_vibration.jpg";
import motochasy_tab_rpm from "../assets/images/pages/services/motochasy_tab_rpm.jpg";
import motochasy_tab_can from "../assets/images/pages/services/motochasy_tab_can.jpg";
import vyezdnoe_obsluzhivanie_hero from "../assets/images/pages/services/vyezdnoe_obsluzhivanie_hero.jpg";
import antifraud_hero from "../assets/images/pages/services/antifraud_hero.jpg";
import mezhdunarodnyy_monitoring_intro from "../assets/images/pages/services/mezhdunar_intro.jpg";
import mezhdunarodnyy_monitoring_extra_1 from "../assets/images/pages/services/mezhdunar_extra_1.jpg";
import mezhdunarodnyy_monitoring_extra_2 from "../assets/images/pages/services/mezhdunar_extra_2.jpg";
import mezhdunarodnyy_monitoring_hero from "../assets/images/pages/services/mezhdunar_hero.jpg";
import mezhdunarodnyy_monitoring_tab_border from "../assets/images/pages/services/mezhdunar_tab_border.jpg";
import mezhdunarodnyy_monitoring_tab_coldchain from "../assets/images/pages/services/mezhdunar_tab_coldchain.jpg";
import mezhdunarodnyy_monitoring_tab_tachograph from "../assets/images/pages/services/mezhdunar_tab_tachograph.jpg";
import mezhdunarodnyy_monitoring_tab_tir from "../assets/images/pages/services/mezhdunar_tab_tir.jpg";
import erp_integratsiya_hero from "../assets/images/pages/services/erp_integratsiya_hero.jpg";
import erp_integratsiya_extra_1 from "../assets/images/pages/services/erp_integratsiya_extra_1.jpg";
import erp_integratsiya_extra_2 from "../assets/images/pages/services/erp_integratsiya_extra_2.jpg";
import erp_integratsiya_tab_worksheets from "../assets/images/pages/services/erp_integratsiya_tab_worksheets.jpg";
import erp_integratsiya_tab_fuel from "../assets/images/pages/services/erp_integratsiya_tab_fuel.jpg";
import erp_integratsiya_tab_hours from "../assets/images/pages/services/erp_integratsiya_tab_hours.jpg";
import erp_integratsiya_tab_salary from "../assets/images/pages/services/erp_integratsiya_tab_salary.jpg";
import vyezdnoe_obsluzhivanie_extra_1 from "../assets/images/pages/services/vyezdnoe_obsluzhivanie_extra_1.jpg";

import vyezdnoe_obsluzhivanie_tab_installation from "../assets/images/pages/services/vyezdnoe_obsluzhivanie_tab_installation.jpg";
import vyezdnoe_obsluzhivanie_tab_calibration from "../assets/images/pages/services/vyezdnoe_obsluzhivanie_tab_calibration.jpg";
import vyezdnoe_obsluzhivanie_tab_repair from "../assets/images/pages/services/vyezdnoe_obsluzhivanie_tab_repair.jpg";
import vyezdnoe_obsluzhivanie_tab_transfer from "../assets/images/pages/services/vyezdnoe_obsluzhivanie_tab_transfer.jpg";
import antifraud_extra_1 from "../assets/images/pages/services/antifraud_extra_1.jpg";

import antifraud_tab_charts from "../assets/images/pages/services/antifraud_tab_charts.jpg";
import antifraud_tab_cng from "../assets/images/pages/services/antifraud_tab_cng.jpg";
import antifraud_tab_cards from "../assets/images/pages/services/antifraud_tab_cards.jpg";
import antifraud_tab_rating from "../assets/images/pages/services/antifraud_tab_rating.jpg";

import ustanovka_gps_intro from "../assets/images/pages/services/ustanovka_gps_intro.jpg";
import datchiki_topliva_intro from "../assets/images/pages/services/datchiki_topliva_intro.jpg";
import osevaya_nagruzka_intro from "../assets/images/pages/services/osevaya_nagruzka_intro.jpg";
import videonablyudenie_intro from "../assets/images/pages/services/videonablyudenie_intro.jpg";
import datchiki_naklona_intro from "../assets/images/pages/services/datchiki_naklona_intro.jpg";
import datchiki_dverey_intro from "../assets/images/pages/services/datchiki_dverey_intro.jpg";
import temperaturnyy_monitoring_intro from "../assets/images/pages/services/temperaturnyy_monitoring_intro.jpg";
import motochasy_intro from "../assets/images/pages/services/motochasy_intro.jpg";

import erp_integratsiya_intro from "../assets/images/pages/services/erp_integratsiya_intro.jpg";
import vyezdnoe_obsluzhivanie_intro from "../assets/images/pages/services/vyezdnoe_obsluzhivanie_intro.jpg";
import antifraud_intro from "../assets/images/pages/services/antifraud_intro.jpg";

import can_shina_hero from "../assets/images/pages/services/motochasy_hero.jpg";
import can_shina_intro from "../assets/images/pages/services/ustanovka_gps_intro.jpg";
import can_shina_extra_1 from "../assets/images/pages/services/ustanovka_gps_extra_1.jpg";
import can_shina_extra_2 from "../assets/images/pages/services/ustanovka_gps_tab_cars.jpg";
import can_shina_tab_fuel from "../assets/images/pages/services/datchiki_topliva_tab_trucks.jpg";
import can_shina_tab_engine from "../assets/images/pages/services/motochasy_tab_rpm.jpg";
import can_shina_tab_pedal from "../assets/images/pages/services/motochasy_tab_vibration.jpg";
import can_shina_tab_error from "../assets/images/pages/services/motochasy_tab_can.jpg";

export const uslugiData = [
	{
		slug: "ustanovka-gps",
		title: "Установка GPS-трекеров",
		icon: Cpu,
		image: ustanovka_gps_hero,
		heroTitle: "Профессиональная установка GPS-трекеров в Ташкенте и регионах",
		heroDesc:
			"Скрытый монтаж оборудования на любые автомобили: от Chevrolet Cobalt и Damas до грузовиков MAN и спецтехники. Надежный мониторинг 24/7, сохранение заводской гарантии и защита от саботажа водителей.",
		introTitle: "Качественный монтаж — фундамент контроля",
		intro:
			"Купить GPS-трекер — это полдела. Главное — грамотно его установить, чтобы водитель не смог его отключить или «случайно» задеть ногой.\n\nВ Узбекистане, где водители часто сопротивляются контролю, качество монтажа выходит на первый план. Наши специалисты проводят глубокую скрытую установку под приборную панель, пломбируют соединения и настраивают антенны так, чтобы сигнал ловил даже в плотной застройке или горных районах. Мы работаем на выезде: монтажная бригада приедет к вам в гараж или на стоянку в любом вилояте.",
		introImg: ustanovka_gps_intro,
		extraBlocks: [
			{
				type: "image-text",
				title: "Сохранение гарантии GM Uzbekistan",
				desc: "Самый частый страх владельцев новых машин (Tracker, Onix, Kia): «Слетит ли машина с гарантии дилера?».\n\nМы используем безопасные методы подключения:\n• Бесконтактные считыватели (CAN-Crocodile): Мы не разрезаем штатную проводку, а считываем данные поверх изоляции.\n• Подключение через предохранители: Без вмешательства в «косу» проводов.\n\nДилерский центр не увидит следов вмешательства, и гарантия на автомобиль сохраняется на 100%.",
				img: ustanovka_gps_extra_1,
				reverse: false,
			},
			{
				type: "problems",
				title: "Риски непрофессиональной установки",
				desc: "Установка «у электрика в гаражах» или покупка дешевых китайских трекеров часто приводит к убыткам:",
				items: [
					{
						title: "Саботаж",
						desc: "Водитель легко находит трекер, выдергивает питание или оборачивает его фольгой, и машина пропадает с карты.",
					},
					{
						title: "Разрядка аккумулятора",
						desc: "Дешевое оборудование не «засыпает» на стоянке и высаживает аккумулятор за 2 дня простоя.",
					},
					{
						title: "Пожароопасность",
						desc: "Плохой контакт или отсутствие предохранителей могут привести к короткому замыканию и возгоранию проводки.",
					},
					{
						title: "Потеря сигнала",
						desc: "Неправильно размещенная антенна (под металлом) теряет спутники в тоннелях и под мостами.",
					},
				],
			},
			{
				type: "tabs",
				title: "Варианты оборудования",
				tabs: [
					{
						id: "cars",
						label: "Легковые (Taxi/Sales)",
						title: "Cobalt, Gentra, Spark",
						desc: "Компактные трекеры с внутренними антеннами. Скрытая установка за магнитолу или приборную панель. Функции: трекинг, блокировка двигателя, контроль зажигания.",
						img: ustanovka_gps_tab_cars,
					},
					{
						id: "trucks",
						label: "Грузовые (Logistics)",
						title: "Isuzu, MAN, Howo",
						desc: "Защищенные трекеры (IP67), устойчивые к скачкам напряжения 24В. Подключение к CAN-шине для считывания расхода топлива, оборотов и температуры двигателя.",
						img: ustanovka_gps_tab_trucks,
					},
					{
						id: "smb",
						label: "Малый комтранс",
						title: "Damas, Labo, Gazelle",
						desc: "Бюджетные надежные решения. Контроль маршрута, пробега и скорости. Идеально для служб доставки воды, продуктов и стройматериалов.",
						img: ustanovka_gps_tab_smb,
					},
					{
						id: "obd",
						label: "OBD-трекеры",
						title: "Быстрый старт",
						desc: "Устройства, которые вставляются в диагностический разъем за 1 секунду. Не требуют монтажа. Подходят для наемного транспорта или временного контроля сотрудников.",
						img: ustanovka_gps_tab_obd,
					},
				],
			},
			{
				img: ustanovka_gps_extra_2,
				reverse: true,
			},
		],
		benefits: [
			{
				title: "Выездной монтаж",
				desc: "Экономим ваше время — работаем на вашей территории.",
			},
			{
				title: "Гарантия",
				desc: "Пожизненная гарантия на монтажные работы.",
			},
			{
				title: "Скорость",
				desc: "Оснащение одной машины занимает 30-40 минут.",
			},
			{
				title: "Надежность",
				desc: "Используем европейское оборудование Teltonika/Ruptela. Ознакомьтесь с <a href='#equipment-tabs' class='text-brand-primary hover:underline font-bold'>каталогом GPS-устройств</a>.",
			},
		],
		faqs: [
			{
				question: "Разрядят ли трекер аккумулятор зимой?",
				answer:
					"Нет. Мы настраиваем режим «Глубокого сна». Когда машина глушится, трекер перестает передавать данные постоянно и потребляет энергии меньше, чем сигнализация. Машина заведется даже после недели простоя.",
			},
			{
				question: "Можно ли переставить трекер на другую машину при продаже?",
				answer:
					"Да. Это стандартная процедура. Наши мастера аккуратно демонтируют оборудование со старой машины и установят на новую (например, при обновлении парка такси).",
			},
			{
				question: "Что если водитель найдет трекер?",
				answer:
					"При нашей установке это практически невозможно без разбора половины салона. Мы прячем устройство глубоко в недрах торпедо, маскируя провода под штатную проводку автомобиля.",
			},
			{
				question: "Работает ли трекер, если отключить клемму аккумулятора?",
				answer:
					"Да. Внутри трекера есть встроенная резервная батарея. Если питание от бортовой сети пропадет, устройство мгновенно отправит тревожное SMS «Отключение питания» и проработает еще несколько часов автономно.",
			},
			{
				question: "Вижу ли я машину в роуминге (Казахстан, Россия)?",
				answer:
					"Да. Мы устанавливаем специальные SIM-карты или настраиваем роуминг. Трекер автоматически переключается на местного оператора, и вы не теряете контроль за грузом. Посмотрите <a href='#equipment-tabs' class='text-brand-primary hover:underline font-bold'>модели для роуминга</a>.",
			},
			{
				question: "Сколько времени занимает установка?",
				answer:
					"Для легкового авто (Chevrolet) — около 30-45 минут. Для грузовика с подключением к CAN-шине — около 1-1.5 часов.",
			},
			{
				question: "Можно ли заблокировать двигатель с телефона?",
				answer:
					"Да. В мобильном приложении есть кнопка блокировки. Команда отправляется за секунду. Это самый эффективный способ остановить машину при угоне или неоплате аренды.",
			},
		],
		steps: [
			{
				title: "Заявка",
				desc: "Согласовываем время и место монтажа.",
			},
			{
				title: "Выезд",
				desc: "Инженер прибывает на объект со всем оборудованием.",
			},
			{
				title: "Монтаж",
				desc: "Установка и проверка работоспособности системы.",
			},
		],
	},
	{
		slug: "datchiki-topliva",
		title: "Установка датчиков уровня топлива (ДУТ)",
		icon: Fuel,
		image: datchiki_topliva_hero,
		heroTitle: "Установка датчиков уровня топлива (ДУТ): Конец эры сливов",
		heroDesc:
			"Профессиональный монтаж высокоточных емкостных датчиков на грузовики, спецтехнику и дизель-генераторы. Погрешность менее 1%, окупаемость за 2 месяца и полный контроль заправок от Ташкента до Термеза.",
		introTitle: "Топливо — это деньги, а не «бонус» водителя",
		intro:
			"В транспортном бизнесе Узбекистана расходы на ГСМ составляют до 50% бюджета. Штатная стрелка на панели приборов (Isuzu, Kamaz, MAN) показывает «погоду», а не литры, и никогда не покажет ночной слив на стоянке.\n\nМы превращаем топливный бак в прозрачный сейф. Установка цифрового ДУТ позволяет владельцу видеть каждый литр: где заправились (и не обманули ли на АЗС), сколько реально сожгли под нагрузкой и, главное, не ушло ли топливо «налево» через шланг или «обратку».",
		introImg: datchiki_topliva_intro,
		extraBlocks: [
			{
				type: "image-text",
				title: "Высокоточная тарировка бака (Калибровка)",
				desc: "Установить датчик — это 30% работы. Главное — правильно настроить «мозги» системы.\n\nМы проводим процедуру проливки (тарирования) бака:\n1. Полностью сливаем остатки топлива.\n2. Заливаем топливо мерными порциями (например, по 10-20 литров) от 0 до 100%.\n3. Составляем индивидуальную тарировочную таблицу для каждого бака.\n\nЭто исключает погрешности из-за вмятин, сложной геометрии бака (на спецтехнике) или наклона. В итоге вы получаете точность 99%, недостижимую для заводских поплавков.",
				img: datchiki_topliva_extra_1,
				reverse: false,
			},
			{
				type: "problems",
				title: "Как воруют топливо без ДУТ?",
				desc: "Без цифрового контроля водители используют десятки схем обогащения за ваш счет:",
				items: [
					{
						title: "Слив из бака",
						desc: "Банальное воровство шлангом на стоянке или в 'слепой зоне'.",
					},
					{
						title: "«Левые» чеки",
						desc: "Водитель покупает чек на 200 литров, а заливает 150. Разницу делит с кассиром АЗС.",
					},
					{
						title: "Слив с «обратки»",
						desc: "Врезка тройника в топливную магистраль. Топливо капает в канистру прямо на ходу.",
					},
					{
						title: "Недолив на АЗС",
						desc: "Заправка может недоливать 5-10 литров с тонны. ДУТ это сразу покажет.",
					},
				],
			},
			{
				type: "tabs",
				title: "Решения для разной техники",
				tabs: [
					{
						id: "trucks",
						label: "Тягачи (Fura)",
						title: "MAN, DAF, Volvo",
						desc: "Установка на алюминиевые и стальные баки любой формы (круглые, D-образные). Если баков два — ставим два датчика и суммируем объем.",
						img: datchiki_topliva_tab_trucks,
					},
					{
						id: "tippers",
						label: "Самосвалы (Karyer)",
						title: "Shacman, Howo",
						desc: "Защита датчиков и кабелей от камней и грязи. Учет сильной 'болтанки' топлива в карьере с помощью алгоритмов сглаживания.",
						img: datchiki_topliva_tab_tippers,
					},
					{
						id: "special",
						label: "Спецтехника",
						title: "Экскаваторы, Тракторы",
						desc: "Баки сложной формы (в крыльях, Г-образные). Только тщательная тарировка позволяет видеть реальный остаток.",
						img: datchiki_topliva_tab_special,
					},
					{
						id: "generators",
						label: "Стационарные объекты",
						title: "Дизель-генераторы (ДГУ)",
						desc: "Контроль емкостей на заводах, стройках и базовых станциях сотовой связи. Защита от воровства сменными охранниками или механиками.",
						img: datchiki_topliva_tab_generators,
					},
				],
			},
			{
				img: datchiki_topliva_extra_2,
				reverse: true,
			},
		],
		benefits: [
			{
				title: "Окупаемость 2 месяца",
				desc: "Экономия топлива покрывает стоимость оборудования.",
			},
			{
				title: "Точность 99%",
				desc: "Погрешность измерения не превышает 1-2% от объема бака.",
			},
			{
				title: "Вандалоустойчивость",
				desc: "Пломбировка, скрытая проводка, защита от скачков напряжения. Проверьте <a href='#equipment-tabs' class='text-brand-primary hover:underline font-bold'>совместимое оборудование</a>.",
			},
			{
				title: "Дисциплина",
				desc: "Водитель перестает воровать, зная, что его контролируют.",
			},
		],
		faqs: [
			{
				question: "Нужно ли сверлить бак?",
				answer:
					"Да. Мы делаем технологическое отверстие диаметром 3-4 см. После установки датчика место монтажа герметизируется маслостойкими прокладками. Бак не потечет, запаха солярки не будет.",
			},
			{
				question: "Можно ли обмануть ДУТ?",
				answer:
					"Сложно. Мы пломбируем сам датчик, фишку подключения и 'обратку'. Любое вмешательство (отключение питания, поливание кипятком, удар шокером) фиксируется в системе как событие «Саботаж».",
			},
			{
				question: "Работает ли это с метаном (газом)?",
				answer:
					"Нет. ДУТ предназначен только для жидкого топлива (дизель, бензин). Для метана мы устанавливаем датчики давления газа в магистраль высокого давления.",
			},
			{
				question: "Как бороться с кражей через «обратку»?",
				answer:
					"ДУТ показывает резкое падение уровня топлива, не соответствующее расходу двигателя. Если график идет вниз слишком быстро — это слив (стоячий или на ходу). Диспетчер сразу видит это.",
			},
			{
				question: "Сколько времени занимает установка и тарировка?",
				answer:
					"Монтаж и 'проливка' одного бака занимает от 2 до 4 часов, в зависимости от объема (например, бак 600 литров тарировать дольше, чем 200).",
			},
			{
				question: "Можно ли ставить на пластиковые баки?",
				answer:
					"Да. Технология монтажа позволяет надежно закрепить датчик на пластиковых баках современных тракторов (John Deere, Claas) без риска трещин.",
			},
			{
				question: "Какая гарантия на датчик?",
				answer:
					"Мы даем гарантию на оборудование и монтаж от 1 года до 2 лет (в зависимости от тарифа). Если датчик выйдет из строя сам — заменим бесплатно. Изучите <a href='#equipment-tabs' class='text-brand-primary hover:underline font-bold'>линейку GPS-трекеров</a>.",
			},
		],
		steps: [
			{
				title: "Очистка",
				desc: "Подготовка бака и выбор места установки.",
			},
			{ title: "Монтаж", desc: "Сверловка бака и установка ДУТ." },
			{
				title: "Тарировка",
				desc: "Самый важный этап — градуировка бака топливом.",
			},
		],
	},
	{
		slug: "osevaya-nagruzka",
		title: "Датчики нагрузки на ось",
		icon: Scale,
		image: osevaya_nagruzka_hero,
		heroTitle:
			"Контроль веса и нагрузки на ось: Забудьте о штрафах за перегруз",
		heroDesc:
			"Установка систем бортового взвешивания для грузовиков (MAN, DAF, Volvo) и самосвалов (Shacman, Howo). Контроль веса груза в режиме реального времени, предотвращение штрафов на весовых рамках и защита подвески от поломок на дорогах Узбекистана.",
		introTitle: "Весовой контроль у вас в кармане",
		intro:
			'Штрафы за перегруз на осях растут, а автоматические весовые рамки появляются на всех ключевых трассах страны (перевалы, въезды в Ташкент). Водитель часто узнает о перегрузе только при получении «письма счастья» или на посту ГАИ.\n\nНаша система позволяет видеть вес груза на каждой оси и общую массу автомобиля (Нетто/Брутто) прямо в приложении Wialon. Вы сможете распределять груз в кузове правильно еще на этапе погрузки, избегая перекосов и штрафов, а также контролировать «левых» догрузы в пути, когда водитель берет "калым" без вашего ведома.',
		introImg: osevaya_nagruzka_intro,
		extraBlocks: [
			{
				type: "image-text",
				title: "Пневмоподвеска и Рессоры: Решения для любой техники",
				desc: "Мы работаем с любыми типами подвески, характерными для автопарка Узбекистана:\n\n• Пневматическая (Евро-фуры): Подключаемся к штатным датчикам давления или врезаем свои цифровые манометры в пневмоподушки. Это дает высочайшую точность измерения веса (погрешность до 2-3%).\n• Рессорная (Китайские самосвалы): Устанавливаем тензодатчики на мосты (актуально для Shacman, Howo, Kamaz). Они реагируют на микро-деформацию металла под весом груза, позволяя видеть перегруз даже на жесткой подвеске.",
				img: osevaya_nagruzka_extra_1,
				reverse: false,
			},
			{
				type: "problems",
				title: "Риски перевозки без контроля веса",
				desc: "Езда «на глаз» обходится дорого владельцу автопарка. Одна ошибка при погрузке может стоить месячной прибыли:",
				items: [
					{
						title: "Огромные штрафы",
						desc: "Превышение допустимой нагрузки на ось даже на 10% влечет миллионные штрафы для юрлиц.",
					},
					{
						title: "Убийство подвески",
						desc: "Перегруженная машина на наших дорогах — это лопнувшие рессоры, взорвавшиеся подушки и деформация рамы.",
					},
					{
						title: "Хищение груза",
						desc: "Водитель может ссыпать часть угля, хлопка или зерна по дороге. Датчик веса сразу покажет резкое уменьшение массы в кузове вне зоны разгрузки.",
					},
					{
						title: "Износ шин",
						desc: "Неравномерная загрузка приводит к ускоренному истиранию дорогой грузовой резины.",
					},
				],
			},
			{
				type: "tabs",
				title: "Функционал весового контроля",
				tabs: [
					{
						id: "online_weight",
						label: "Онлайн-вес",
						title: "Точность данных",
						desc: "Отображение веса груза и полной массы авто в реальном времени. Водитель видит нагрузку на смартфоне или дополнительном экране в кабине, чтобы вовремя остановить погрузчик.",
						img: osevaya_nagruzka_tab_online_weight,
					},
					{
						id: "events",
						label: "События",
						title: "Загрузка/Разгрузка",
						desc: "Автоматическая фиксация мест погрузки и выгрузки на карте с указанием веса. Вы точно знаете, где водитель сбросил груз: на базе или в частном секторе.",
						img: osevaya_nagruzka_tab_events,
					},
					{
						id: "alerts",
						label: "Уведомления",
						title: "Тревога перегруза",
						desc: "Если при погрузке вес превысил допустимую норму по техпаспорту, диспетчер и водитель мгновенно получают SMS-уведомление. Машина не выедет из ворот с перегрузом.",
						img: osevaya_nagruzka_tab_alerts,
					},
					{
						id: "analytics",
						label: "Аналитика",
						title: "Тонно-километры",
						desc: "Расчет эффективности работы транспорта: сколько тонн перевезено за смену, на какое расстояние и какова себестоимость перевозки одной тонны груза.",
						img: osevaya_nagruzka_tab_analytics,
					},
				],
			},
			{
				img: osevaya_nagruzka_extra_2,
				reverse: true,
			},
		],
		benefits: [
			{
				title: "Экономия на штрафах",
				desc: "Окупаемость системы за 1-2 предотвращенных штрафа.",
			},
			{
				title: "Ресурс ходовой",
				desc: "Правильное давление на оси продлевает жизнь рессор и подушек.",
			},
			{
				title: "Честность с клиентом",
				desc: "Исключение недогруза и воровства в пути.",
			},
			{
				title: "Безопасность",
				desc: "Улучшение управляемости и сокращение тормозного пути.",
			},
		],
		faqs: [
			{
				question: "Нужно ли калибровать датчики после установки?",
				answer:
					"Да, обязательно. Мы проводим процедуру тарировки: загружаем машину эталонным весом (проезжаем через сертифицированные весы пустым, полупустым и полным автомобилем), чтобы «обучить» систему понимать напряжение датчиков.",
			},
			{
				question: "Можно ли обмануть датчик нагрузки?",
				answer:
					"Это очень сложно. Датчики и блоки управления пломбируются, а кабели прокладываются скрытно. Любое вмешательство (обрыв провода, замыкание) сразу видно в программе как ошибка или резкий скачок веса.",
			},
			{
				question: "Работает ли это на «Газелях» и Isuzu?",
				answer:
					"На легком коммерческом транспорте с рессорной подвеской точность ниже, чем на пневматике. Однако мы можем установить датчики перемещения подвески, которые зафиксируют сам факт загрузки и относительный вес (пустой/полный/перегруз).",
			},
			{
				question: "Влияет ли температура на показания зимой и летом?",
				answer:
					"Да, металл и воздух меняют свойства от температуры. Но наши контроллеры имеют алгоритм термокомпенсации, который автоматически вносит поправки, минимизируя погрешность в жару и мороз.",
			},
			{
				question: "Насколько точны показания?",
				answer:
					"Для пневматической подвески погрешность составляет 2-3% от полной массы. Для рессорной — около 3-5%. Этого достаточно, чтобы не попасть на штраф и контролировать груз.",
			},
			{
				question: "Видит ли водитель вес у себя в кабине?",
				answer:
					"Да. Мы можем вывести данные на отдельный дисплей на торпедо или в мобильное приложение на телефоне водителя. Ему не нужно бегать к весовщику.",
			},
			{
				question: "Можно ли интегрировать данные с 1С?",
				answer:
					"Да. Данные о весе каждой ходки могут автоматически попадать в 1С для учета перевезенных материалов и начисления зарплаты водителю (сдельная оплата за тонну).",
			},
		],
		steps: [
			{
				title: "Оценка подвески",
				desc: "Определение типа (пневмо или рессора) для выбора типа датчика.",
			},
			{
				title: "Монтаж сенсоров",
				desc: "Интеграция в пневмосистему или установка на элементы подвески.",
			},
			{
				title: "Тарировка весом",
				desc: "Настройка системы с использованием контрольных взвешиваний.",
			},
		],
	},
	{
		slug: "videonablyudenie",
		title: "Видеомониторинг транспорта",
		icon: Video,
		image: videonablyudenie_hero,
		heroTitle: "Видеомониторинг MDVR: Глаза диспетчера в кабине и на дороге",
		heroDesc:
			"Установка профессиональных систем видеонаблюдения и видеорегистраторов с 4G. Полный визуальный контроль рейса, поведения водителя и сохранности груза для автобусов, бензовозов и спецтехники в Узбекистане.",
		introTitle: "Лучше один раз увидеть, чем сто раз услышать",
		intro:
			"GPS-трекер показывает «Где» была машина, а видеокамера показывает «Почему» она там стояла. Почему слит бензин? Почему произошла авария? Кто находится в салоне?\n\nВидеомониторинг Wialon — это не просто запись на флешку, которую можно потерять. Это онлайн-трансляция с камер, доступ к архиву из любой точки мира через облако и автоматическая фиксация инцидентов. Вы видите, курит ли водитель за рулем автобуса Yutong, разговаривает ли по телефону на перевале Камчик, создавая риск смертельного ДТП.",
		introImg: videonablyudenie_intro,
		extraBlocks: [
			{
				type: "image-text",
				title: "Умные камеры с Искусственным Интеллектом (AI)",
				desc: "Мы устанавливаем камеры ADAS и DMS, которые работают как второй пилот:\n\n• ADAS (Помощь водителю): Камера смотрит на дорогу. Предупреждает о сходе с полосы, опасном сближении с впереди идущим авто или пешеходе на дороге.\n• DMS (Контроль усталости): Камера смотрит на лицо водителя. Если он закрывает глаза (засыпает), отвлекается на смартфон или курит, система будит его громким сигналом и отправляет тревожный видеоролик диспетчеру.",
				img: videonablyudenie_extra_1,
				reverse: false,
			},
			{
				type: "problems",
				title: "Что скрывают ваши водители?",
				desc: "Без видеоконтроля вы остаетесь слепы в спорных ситуациях, теряя деньги и репутацию:",
				items: [
					{
						title: "Подставные ДТП",
						desc: "Доказательство вашей невиновности в суде или перед ГАИ (ЙПХ). Видео — лучший аргумент против автоподставщиков.",
					},
					{
						title: "Кража топлива",
						desc: "Камера, направленная на топливный бак, зафиксирует лицо вора и номер машины, в которую сливают солярку.",
					},
					{
						title: "Кража груза",
						desc: "Контроль дверей фургона при разгрузке. Вы увидите, сколько коробок реально выгрузили.",
					},
					{
						title: "«Слепые зоны»",
						desc: "Помощь водителю большегруза при парковке задним ходом на тесных складах.",
					},
				],
			},
			{
				type: "tabs",
				title: "Функционал видеомониторинга",
				tabs: [
					{
						id: "online_stream",
						label: "Онлайн-стрим",
						title: "Прямой эфир",
						desc: "Подключение к камерам в любой момент через 4G. Просмотр видео с 4-8 камер одновременно в реальном времени.",
						img: videonablyudenie_tab_online_stream,
					},
					{
						id: "events",
						label: "События",
						title: "Видео по тревоге",
						desc: "Система сама вырезает и присылает короткий ролик (15-30 сек) при резком торможении, ударе или нажатии тревожной кнопки SOS. Вам не нужно отсматривать часы скучного видео.",
						img: videonablyudenie_tab_events,
					},
					{
						id: "archive",
						label: "Архив",
						title: "Локальное хранение",
						desc: "Запись ведется на жесткий диск (SSD/HDD) до 2 ТБ или SD-карты. Хранение истории поездок в высоком качестве (Full HD) до 30-60 дней.",
						img: videonablyudenie_tab_archive,
					},
					{
						id: "cabin",
						label: "Салон",
						title: "Пассажиропоток",
						desc: "Камеры с функцией подсчета голов для контроля выручки в автобусах. Сравнение числа пассажиров с количеством проданных билетов.",
						img: videonablyudenie_tab_cabin,
					},
				],
			},
			{
				img: videonablyudenie_extra_2,
				reverse: true,
			},
		],
		benefits: [
			{
				title: "Доказательная база",
				desc: "Видео для страховой и суда при ДТП.",
			},
			{
				title: "Дисциплина",
				desc: "Водители ведут себя корректно и не хамят пассажирам.",
			},
			{
				title: "Безопасность",
				desc: "Предотвращение аварий из-за сна за рулем.",
			},
			{
				title: "Контроль груза",
				desc: "Визуальное подтверждение целостности пломб. Ознакомьтесь с <a href='#equipment-tabs' class='text-brand-primary hover:underline font-bold'>выбором MDVR-регистраторов</a>.",
			},
		],
		faqs: [
			{
				question: "Сколько интернет-трафика потребляет система?",
				answer:
					"Мы настраиваем систему экономно: основное видео пишется на диск в машине. Через интернет передаются только короткие ролики событий (авария, резкий маневр) или стрим по запросу диспетчера. Это экономит бюджет на связь.",
			},
			{
				question: "Видит ли камера ночью в полной темноте?",
				answer:
					"Да. Мы используем камеры с мощной ИК-подсветкой. Видно все детали в полной темноте (в кабине, кузове или возле бака) на расстоянии до 10-15 метров.",
			},
			{
				question: "Можно ли слушать, о чем говорят в кабине?",
				answer:
					"Да, мы устанавливаем активные микрофоны. Это позволяет контролировать общение водителя с пассажирами, диспетчерами или инспекторами ГАИ.",
			},
			{
				question: "Сколько камер можно подключить к одному блоку?",
				answer:
					"Стандартный комплект — 4 камеры (Вперед, На водителя, Салон/Груз, Задний вид). Промышленные регистраторы поддерживают расширение до 8 или 12 камер.",
			},
			{
				question: "Что будет, если машина заедет в зону без связи?",
				answer:
					"Видео продолжит записываться на жесткий диск. Как только связь (4G или Wi-Fi на базе) появится, данные о событиях выгрузятся на сервер. Ничего не пропадет.",
			},
			{
				question: "Сложно ли водителю сломать систему?",
				answer:
					"Оборудование монтируется скрытно, провода защищены металлорукавом, а сам блок MDVR закрыт в стальной ящик на ключ. Случайно сломать или отключить его невозможно.",
			},
			{
				question: "Можно ли использовать это для подсчета пассажиров?",
				answer:
					"Да, существуют специальные стерео-камеры, которые считают входящих и выходящих людей с точностью 98%. Это помогает бороться с воровством выручки в автобусах.",
			},
		],
		steps: [
			{
				title: "Выбор камер",
				desc: "Определение количества и типов камер (салонные, уличные, купольные).",
			},
			{
				title: "Установка MDVR",
				desc: "Монтаж защищенного видеорегистратора с поддержкой 4G/Wi-Fi.",
			},
			{
				title: "Настройка трансляции",
				desc: "Подключение к серверу и настройка прав доступа пользователей.",
			},
		],
	},
	{
		slug: "datchiki-naklona",
		title: "Датчики наклона (инклинометры)",
		icon: Compass,
		image: datchiki_naklona_hero,
		heroTitle: "Контроль механизмов спецтехники: Учет каждой выгрузки",
		heroDesc:
			"Мониторинг работы ковшей, стрел, самосвальных кузовов и коммунальных щеток. Точный учет активности механизмов для предотвращения хищений материалов (песок, щебень) и приписок моточасов на стройках Узбекистана.",
		introTitle: "Не просто «ездил», а «работал»",
		intro:
			"Для спецтехники (экскаваторы, мусоровозы, грейдеры, автокраны) пробег не является показателем работы. Важно, сколько раз поднялся ковш или кузов.\n\nБеспроводные или проводные датчики угла наклона (инклинометры) позволяют отличить холостой пробег от полезной работы. Вы точно знаете: выгрузил ли самосвал песок в разрешенной зоне (на объекте) или продал его «налево» по дороге. Система строит отчет, где каждое действие привязано к карте и времени.",
		introImg: datchiki_naklona_intro,
		extraBlocks: [
			{
				type: "image-text",
				title: "Контроль самосвалов (Howo, Shacman, Kamaz)",
				desc: "Самая частая проблема на стройках Ташкента — водители продают одну ходку щебня или бетона частникам.\n\nДатчик наклона фиксирует:\n• Факт подъема кузова: Точное время начала и конца разгрузки.\n• Место выгрузки: GPS-координаты.\n\nЕсли подъем кузова произошел вне зоны «Стройплощадка» или «Полигон», диспетчер получает тревогу «Несанкционированная выгрузка».",
				img: datchiki_naklona_extra_1,
				reverse: false,
			},
			{
				type: "problems",
				title: "Где теряют деньги владельцы техники?",
				desc: "Без контроля работы механизмов вы платите за воздух и покрываете воровство:",
				items: [
					{
						title: "Воровство сыпучих грузов",
						desc: "Продажа песка, чернозема, асфальта «на сторону».",
					},
					{
						title: "Холостая работа",
						desc: "Трактор ездит по хлопковому полю с поднятым плугом, имитируя пахоту, чтобы списать солярку.",
					},
					{
						title: "Приписки объемов",
						desc: "Водитель пишет в путевом листе «вывез 50 контейнеров мусора», а реально — только 30.",
					},
					{
						title: "Работа на стороне",
						desc: "Экскаватор копает яму соседу в рабочее время, используя ваше топливо и ресурс машины.",
					},
				],
			},
			{
				type: "tabs",
				title: "Применение датчиков",
				tabs: [
					{
						id: "tippers",
						label: "Самосвалы",
						title: "Подъем кузова",
						desc: "Подсчет количества рейсов (ходок) за смену. Сверка с путевыми листами. Исключение выгрузки в неположенном месте.",
						img: datchiki_naklona_tab_tippers,
					},
					{
						id: "excavators",
						label: "Экскаваторы",
						title: "Активность стрелы",
						desc: "Оценка интенсивности работы. Копал он землю или стоял с заведенным двигателем? Учет реальной выработки.",
						img: datchiki_naklona_tab_excavators,
					},
					{
						id: "communal",
						label: "Коммунальная техника",
						title: "Щетки и отвалы",
						desc: "Контроль уборки улиц. Был ли опущен отвал при снегоуборке? Вращалась ли щетка при подметании?",
						img: datchiki_naklona_tab_communal,
					},
					{
						id: "waste",
						label: "Мусоровозы",
						title: "Захват баков",
						desc: "Подсчет количества перевернутых контейнеров и циклов работы пресса. Контроль чистоты вывоза мусора (Toza Hudud).",
						img: datchiki_naklona_tab_waste,
					},
				],
			},
			{
				img: datchiki_naklona_extra_2,
				reverse: true,
			},
		],
		benefits: [
			{
				title: "Точный учет работы",
				desc: "Оплата только за реально выполненные операции.",
			},
			{
				title: "Исключение воровства",
				desc: "Контроль места выгрузки материалов. Посмотрите <a href='#equipment-tabs' class='text-brand-primary hover:underline font-bold'>датчики для спецтехники</a>.",
			},
			{
				title: "Надежность",
				desc: "Герметичные датчики IP67, не боятся грязи, воды и бетона.",
			},
			{
				title: "Простота монтажа",
				desc: "Беспроводные решения без вмешательства в гидравлику.",
			},
		],
		faqs: [
			{
				question: "Нужно ли врезаться в гидравлику машины?",
				answer:
					"Нет. Наши датчики измеряют физический угол наклона узла. Это безопаснее, проще и не нарушает заводскую гарантию на технику.",
			},
			{
				question: "Как долго работает батарейка в беспроводном датчике?",
				answer:
					"До 5 лет, в зависимости от интенсивности работы. Уровень заряда батареи всегда виден диспетчеру в приложении Wialon.",
			},
			{
				question: "Работает ли датчик в грязи и бетоне?",
				answer:
					"Да, корпус полностью герметичен (стандарт IP67) и ударопрочен. Он рассчитан на работу в карьерах и на стройках.",
			},
			{
				question: "Можно ли контролировать работу автокрана?",
				answer:
					"Да, мы ставим датчик на стрелу для контроля её выдвижения и угла подъема. Это позволяет контролировать соблюдение техники безопасности (работа при ветре, опасные углы).",
			},
			{
				question: "Как отличить работу на объекте от работы в гараже?",
				answer:
					"Мы настраиваем геозоны. Работа механизма (подъем кузова) засчитывается как «полезная», только если машина находилась внутри геозоны «Стройка».",
			},
			{
				question: "Можно ли обмануть датчик?",
				answer:
					"Датчик реагирует на изменение положения в пространстве. Имитировать работу ковша вручную невозможно (нужна амплитуда и время). Система легко отличает реальную работу от имитации.",
			},
			{
				question: "Влияет ли установка на гарантию спецтехники?",
				answer:
					"Нет. Беспроводные датчики вообще не требуют электрического подключения к технике. Они автономны и просто крепятся на корпус. Дилеры (XCMG, Sany, Caterpillar) не имеют претензий к такому оборудованию.",
			},
		],
		steps: [
			{
				title: "Выбор узла",
				desc: "Определение подвижной части для установки датчика.",
			},
			{
				title: "Монтаж сенсора",
				desc: "Установка беспроводного или проводного инклинометра.",
			},
			{
				title: "Настройка углов",
				desc: "Калибровка крайних положений (поднято/опущено) в системе.",
			},
		],
	},
	{
		slug: "datchiki-dverey",
		title: "Датчики открытия дверей",
		icon: Lock,
		image: datchiki_dverey_hero,
		heroTitle:
			"Датчики открытия дверей: Ваш груз под замком от склада до прилавка",
		heroDesc:
			"Контроль несанкционированного доступа в грузовой отсек. Мгновенные уведомления о вскрытии фургона, рефрижератора или контейнера. Защита от хищений и «левых» выгрузок на трассах Узбекистана.",
		introTitle: "Доверяй, но проверяй: Цифровая пломба",
		intro:
			"Знать, где едет машина — это половина дела. Важно знать, что происходит с грузом.\n\nВ логистике часто случаются ситуации: водитель остановился на обед в чайхане, а в это время кто-то открыл фургон и вытащил коробку товара. Или экспедитор решил выгрузить часть товара «налево» по пути к клиенту.\n\nДатчики открытия дверей превращают кузов в сейф. Система мониторинга Wialon фиксирует каждое открытие створок: где, во сколько и как долго двери были открыты.",
		introImg: datchiki_dverey_intro,
		extraBlocks: [
			{
				type: "image-text",
				title: "Как это работает: Геркон и Bluetooth",
				desc: "Мы используем надежные промышленные решения, которые невозможно обмануть обычным магнитом:\n\n• Магнитные (Герконы): Устанавливаются на двери фургонов Isuzu, Gazelle, Ford Transit. Срабатывают при размыкании контакта.\n• Концевики: Механические кнопки для сдвижных дверей (как на Damas).\n• Беспроводные (BLE): Датчики, которые клеятся на двери рефрижераторов без сверления кузова (чтобы не нарушать теплоизоляцию). Они видят изменение расстояния между створками и изменение освещенности.",
				img: datchiki_dverey_extra_1,
				reverse: false,
			},
			{
				type: "problems",
				title: "Что происходит, когда двери без присмотра?",
				desc: "Отсутствие контроля доступа к грузовому отсеку создает риски, которые не покрывает обычная страховка:",
				items: [
					{
						title: "Частичное хищение",
						desc: "Воровство 1-2 коробок товара во время стоянки. Водитель может даже не заметить этого до приемки.",
					},
					{
						title: "Потеря холода",
						desc: "В жару +45°C водитель открыл двери рефрижератора настежь и ушел оформлять документы. За 20 минут температура внутри взлетела, груз испорчен.",
					},
					{
						title: "«Левые» пассажиры",
						desc: "Водители грузовиков сажают людей в кузов (на арбузы или мешки), что строго запрещено ПДД и опасно для жизни.",
					},
					{
						title: "Подброс груза",
						desc: "Несанкционированная догрузка «левого» товара, который может оказаться запрещенным или контрабандным.",
					},
				],
			},
			{
				type: "tabs",
				title: "Инструменты безопасности",
				tabs: [
					{
						id: "alerts",
						label: "Уведомления",
						title: "Мгновенная тревога",
						desc: "Если двери открылись вне разрешенной геозоны (например, на трассе или рынке), диспетчер и начальник СБ получают мгновенное сообщение в Telegram/SMS с координатами места вскрытия.",
						img: datchiki_dverey_tab_alerts,
					},
					{
						id: "camera",
						label: "Связь с камерой",
						title: "Фотофиксация",
						desc: "При срабатывании датчика открытия дверей камера в кузове автоматически делает серию снимков или записывает видео. Вы увидите лицо того, кто проник в фургон.",
						img: datchiki_dverey_tab_camera,
					},
					{
						id: "lock",
						label: "Электронный замок",
						title: "Удаленный доступ",
						desc: "Установка электромагнитного замка. Двери блокируются намертво. Открыть их может только диспетчер удаленно, когда машина приедет в точку выгрузки (по GPS).",
						img: datchiki_dverey_tab_lock,
					},
					{
						id: "reports",
						label: "Отчеты",
						title: "История событий",
						desc: "Детальный отчет: «Открытие в 14:05, адрес: ул. Навои, длительность: 15 минут». Сравнение с путевым листом позволяет выявить несанкционированные остановки.",
						img: datchiki_dverey_tab_reports,
					},
				],
			},
			{
				type: "image-text",
				title: "Контроль рефрижераторов (Cold Chain)",
				desc: "Для перевозчиков мороженого, мяса и фармацевтики датчик дверей — это часть системы термоконтроля.\n\nWialon строит график:\n• Синяя линия — температура.\n• Красные метки — открытие дверей.\n\nВы наглядно видите: температура подскочила, потому что водитель держал двери открытыми 40 минут при разгрузке, а не из-за поломки холодильника. Это снимает ответственность с перевозчика при спорах.",
				img: datchiki_dverey_extra_2,
				reverse: true,
			},
		],
		benefits: [
			{
				title: "Безопасность груза",
				desc: "Исключение краж на неохраняемых стоянках.",
			},
			{
				title: "Дисциплина",
				desc: "Водитель знает, что каждое открытие фиксируется.",
			},
			{
				title: "Терморежим",
				desc: "Сохранение холода за счет контроля закрытия дверей.",
			},
			{
				title: "Доказательства",
				desc: "Фото и видео того, кто заходил в кузов.",
			},
		],
		faqs: [
			{
				question: "Можно ли обмануть датчик магнитом?",
				answer:
					"Мы используем промышленные герконы с защитой от саботажа. Если злоумышленник попытается приложить свой магнит, чтобы обмануть систему, датчик все равно сработает или покажет ошибку.",
			},
			{
				question: "Нужно ли сверлить кузов рефрижератора?",
				answer:
					"Нет. Мы рекомендуем беспроводные Bluetooth-датчики. Они крепятся на специальный сверхпрочный скотч или клей-герметик. Герметичность изотермического фургона не нарушается.",
			},
			{
				question: "Сработает ли сирена при открытии?",
				answer:
					"Да. Мы можем подключить датчик к штатному клаксону или дополнительной сирене. При несанкционированном открытии машина начнет громко сигналить, отпугивая воров.",
			},
			{
				question: "Подходит ли для сдвижных дверей (Damas/Labo)?",
				answer:
					"Да. Мы устанавливаем специальные контактные группы (концевики) для сдвижных дверей, которые надежно работают даже при тряске и попадании пыли.",
			},
			{
				question: "Как быстро приходит уведомление?",
				answer:
					"Практически мгновенно (задержка 1-3 секунды). Вы узнаете о вскрытии еще до того, как вор успеет что-то вынести.",
			},
			{
				question: "Можно ли разрешить открытие в определенных зонах?",
				answer:
					"Да. В Wialon можно настроить правило: «Тревога при открытии дверей ВНЕ геозоны Склад/Магазин». На разгрузке уведомлений не будет, а на трассе — сработает тревога.",
			},
			{
				question: "Влияет ли это на аккумулятор авто?",
				answer:
					"Потребление датчиков ничтожно мало. Беспроводные вообще работают от своей батарейки годами. Проводные потребляют миллиамперы и не разрядят аккумулятор даже за месяц простоя.",
			},
		],
		steps: [
			{
				title: "Выбор датчика",
				desc: "Использование бесконтактных герконов или накладных датчиков.",
			},
			{
				title: "Скрытый монтаж",
				desc: "Прокладка кабеля внутри конструкции кузова или беспроводная установка.",
			},
			{
				title: "Настройка уведомлений",
				desc: "Создание сценариев в Telegram или мобильном приложении.",
			},
		],
	},
	{
		slug: "temperaturnyy-monitoring",
		title: "Датчики температуры",
		icon: Thermometer,
		image: temperaturnyy_monitoring_hero,
		heroTitle: "Температурный мониторинг: Сохраните холод — сохраните деньги",
		heroDesc:
			"Онлайн-контроль температуры в рефрижераторах и на складах. Беспроводные BLE-датчики с точностью ±0.5°C для перевозки продуктов, лекарств и цветов в жарком климате Узбекистана. Соответствие стандартам GDP.",
		introTitle: "Холодовая цепь под полным контролем",
		intro:
			"В Узбекистане, где летняя жара достигает +50°C, малейший сбой в работе рефрижератора (ХОУ) за 20 минут превращает партию мороженого в воду, а дорогостоящие лекарства — в яд.\n\nНаша система превращает ваш грузовик в «умный термос». Вы видите температуру онлайн в приложении, получаете мгновенные алерты в Telegram при выходе за пределы нормы и можете предоставить клиенту подробный PDF-отчет («термочек») о том, что режим не нарушался ни на минуту за все 1000 км пути от Ташкента до Нукуса.",
		introImg: temperaturnyy_monitoring_intro,
		extraBlocks: [
			{
				type: "image-text",
				title: "Беспроводные BLE-датчики: Никаких дырок в кузове",
				desc: "Мы используем современные Bluetooth-датчики (BLE). Больше не нужно сверлить сэндвич-панели фургона и тянуть провода, которые со временем перетираются и создают «мостики холода».\n\n• Быстрый монтаж: Датчик крепится на стенку фургона за 5 минут.\n• Высокая точность: Погрешность всего ±0.5°C.\n• Долговечность: Встроенной батарейки хватает на 3-5 лет работы.\n• Метрология: Датчики имеют сертификаты и пригодны для официального подтверждения температурного режима.",
				img: temperaturnyy_monitoring_extra_1,
				reverse: false,
			},
			{
				type: "problems",
				title: "Чем рискует перевозчик без термодатчиков?",
				desc: "Отсутствие объективных данных делает вас крайним в любом споре о качестве товара:",
				items: [
					{
						title: "Порча всей партии",
						desc: "Водитель выключил ХОУ для экономии топлива ночью — утром товар испорчен.",
					},
					{
						title: "Отказ в приемке",
						desc: "Торговые сети (Korzinka, Makro) не примут товар, если вы не докажете температуру в момент прибытия.",
					},
					{
						title: "Несправедливые претензии",
						desc: "Груз изначально загрузили теплым, а обвинят перевозчика в том, что он «не достудил».",
					},
					{
						title: "Поломка холодильника",
						desc: "Вы узнаете о поломке системы охлаждения только на выгрузке, когда спасти груз уже нельзя.",
					},
				],
			},
			{
				type: "tabs",
				title: "Инструменты термоконтроля",
				tabs: [
					{
						id: "charts",
						label: "Графики онлайн",
						title: "Визуальный контроль",
						desc: "Живой график температуры в кабине водителя и на пульте диспетчера. Вы видите каждое колебание в реальном времени.",
						img: temperaturnyy_monitoring_tab_charts,
					},
					{
						id: "alerts",
						label: "Уведомления",
						title: "Мгновенная реакция",
						desc: "Если температура вышла за порог (например, стала выше +5°C для молочки), система отправит SOS-уведомление водителю и в офис.",
						img: temperaturnyy_monitoring_tab_alerts,
					},
					{
						id: "reports",
						label: "PDF-отчеты",
						title: "Документ для клиента",
						desc: "Автоматическая генерация отчета по поездке. Печать или отправка по E-mail как доказательство соблюдения условий договора.",
						img: temperaturnyy_monitoring_tab_reports,
					},
				],
			},
		],
		benefits: [
			{
				title: "Сохранность груза",
				desc: "Сведение рисков порчи товара практически к нулю.",
			},
			{
				title: "Доверие заказчиков",
				desc: "Возможность работать с крупнейшими сетями и фарм-компаниями.",
			},
			{
				title: "Экономия времени",
				desc: "Быстрая разгрузка без длительных проверок товара термометром-щупом.",
			},
			{
				title: "История режима",
				desc: "Хранение данных о температуре в течение года.",
			},
		],
		faqs: [
			{
				question: "Сколько датчиков нужно на одну машину?",
				answer:
					"Обычно 1-2 датчика (в начале и в конце фургона). Для мультитемпературных рефрижераторов (с перегородкой) — по одному в каждую секцию.",
			},
			{
				question:
					"Работает ли система со старыми холодильниками (Thermo King, Carrier)?",
				answer:
					"Да. Наша система автономна и не зависит от марки холодильной установки. Она просто замеряет температуру внутри объема.",
			},
			{
				question: "Нужна ли SIM-карта для каждого датчика?",
				answer:
					"Нет. Датчики передают данные по Bluetooth на GPS-трекер, который стоит в кабине. Один трекер может собирать данные с 10+ датчиков.",
			},
			{
				question: "Есть ли сертификат метрологии?",
				answer:
					"Да, наше оборудование внесено в реестр средств измерений. Мы можем организовать периодическую поверку датчиков с выдачей официального сертификата.",
			},
			{
				question: "Как водитель узнает о нарушении?",
				answer:
					"Мы можем установить в кабину звуковой зуммер или специальное табло, которое начнет пищать или светиться красным при росте температуры.",
			},
			{
				question: "Можно ли контролировать температуру на складе?",
				answer:
					"Да, те же датчики и трекеры (или специальные Bluetooth-шлюзы) используются для мониторинга аптечных складов и холодильных камер.",
			},
		],
		steps: [
			{
				title: "Аудит фургона",
				desc: "Выбор мест установки (обычно у дверей и у испарителя).",
			},
			{
				title: "Монтаж BLE-меток",
				desc: "Беспроводная установка датчиков и их регистрация в системе.",
			},
			{
				title: "Настройка порогов",
				desc: "Установка норм температуры (минимальной и максимальной).",
			},
		],
	},
	{
		slug: "can-shina",
		title: "Подключение к CAN-шине (CAN Bus & Telemetry)",
		icon: Activity,
		image: can_shina_hero,
		heroTitle:
			"Подключение к CAN-шине: Вся правда о работе двигателя без вмешательства",
		heroDesc:
			"Безопасное считывание данных бортового компьютера для легковых авто (Chevrolet), грузовиков (MAN, Isuzu) и спецтехники. Получите 30+ параметров: расход топлива, обороты, температуру и моточасы без снятия с заводской гарантии.",
		introTitle: "Автомобиль уже все знает. Нужно только услышать.",
		intro:
			"Современный автомобиль — это компьютер на колесах. Данные о расходе, пробеге и здоровье двигателя уже есть в его «мозгах» (ЭБУ). Устанавливать внешние датчики часто не нужно, а иногда и невозможно (например, на гарантийные машины или пластиковые баки).\n\nМы используем технологию считывания CAN-шины. Это «нервная система» автомобиля. Наш трекер подключается к ней и передает в Wialon те же цифры, что видит водитель на приборной панели, плюс скрытые параметры диагностики.",
		introImg: can_shina_intro,
		extraBlocks: [
			{
				type: "image-text",
				title: "Гарантия в безопасности (Бесконтактное чтение)",
				desc: "Главный страх владельца новой техники (Yutong, Sitrak, Chevrolet Tracker) — «электрики разрежут провода, и дилер снимет с гарантии».\n\nМы решаем это с помощью бесконтактных считывателей (CAN-Crocodile).\n\nКак это работает: Устройство надевается поверх изоляции проводов как клипса. Оно считывает данные через электромагнитное поле.\n\nРезультат: Никаких разрезов, скруток или нарушения изоляции. Дилер не увидит следов подключения, гарантия сохраняется на 100%.",
				img: can_shina_extra_1,
				reverse: false,
			},
			{
				type: "problems",
				title: "Почему обычного GPS недостаточно?",
				desc: "Простой трекер показывает только «Где» и «Сколько км». Но для профессионального управления парком этого мало. Без CAN-данных вы слепы:",
				items: [
					{
						title: "Бензиновые авто",
						desc: "На Cobalt или Gentra нельзя поставить врезной датчик в бак (сложно и дорого). Без CAN вы не увидите реальный расход бензина.",
					},
					{
						title: "Убийство мотора",
						desc: "Водители «крутят» двигатель до красной зоны (высокие обороты) или перегревают его в пробках. Обычный трекер этого не покажет.",
					},
					{
						title: "Накрутка одометра",
						desc: "Штатный одометр на панели и GPS-пробег могут отличаться. CAN показывает «пробег с мозгов», который невозможно скрутить «моталкой».",
					},
					{
						title: "Эко-вождение",
						desc: "Невозможно оценить стиль вождения без данных о положении педали газа и тормоза.",
					},
				],
			},
			{
				type: "tabs",
				title: "Что видит диспетчер через CAN?",
				tabs: [
					{
						id: "fuel",
						label: "Топливо (Расход)",
						title: "Литры и Форсунки",
						desc: "Для бензиновых авто мы видим суммарный объем топлива, прошедший через форсунки. Для грузовиков — уровень в баке (в %) со штатного датчика. Это идеальное решение для контроля расхода без сверления бака.",
						img: can_shina_tab_fuel,
					},
					{
						id: "engine",
						label: "Двигатель",
						title: "Обороты и Температура",
						desc: "Контроль RPM (оборотов в минуту). Вы увидите, кто из водителей ездит в «зеленой зоне», а кто «рвет» коробку передач. Контроль температуры охлаждающей жидкости спасет мотор от закипания в летнюю жару (+45°C).",
						img: can_shina_tab_engine,
					},
					{
						id: "style",
						label: "Педали и Нагрузка",
						title: "Стиль вождения",
						desc: "Положение педали газа (%) и нагрузка на двигатель. Если водитель постоянно жмет газ в пол, расход растет на 20%. Система это выявит.",
						img: can_shina_tab_pedal,
					},
					{
						id: "diagnostics",
						label: "Жидкости и Ошибки",
						title: "AdBlue и Check Engine",
						desc: "Для Евро-5/6: уровень мочевины (AdBlue). Также чтение кодов ошибок (DTC) — диспетчер узнает о поломке раньше, чем машина вернется в гараж.",
						img: can_shina_tab_error,
					},
				],
			},
			{
				type: "image-text",
				title: "Решение для такси и проката (Chevrolet)",
				desc: "В Узбекистане тысячи Chevrolet Cobalt, Onix и Tracker используются в бизнесе.\n\nУстановка врезных датчиков топлива на них нерентабельна и опасна.\n\nПодключение к CAN-шине — это стандарт для легкового парка.\n\nВы получаете:\n• Точный пробег (как на одометре).\n• Расход топлива (л/100 км).\n• Остаток топлива в баке (в литрах или %).\n• Статус дверей (открыто/закрыто), ремней безопасности и зажигания.",
				img: can_shina_extra_2,
				reverse: true,
			},
		],
		benefits: [
			{
				title: "Сохранение гарантии",
				desc: "100% безопасно для новой лизинговой техники.",
			},
			{
				title: "Дешевле монтаж",
				desc: "Не нужно снимать и сверлить бак, меньше времени на установку.",
			},
			{
				title: "30+ Параметров",
				desc: "От температуры масла до давления в шинах на некоторых моделях.",
			},
			{
				title: "Достоверность",
				desc: "Цифровые данные без погрешности аналоговых датчиков.",
			},
		],
		faqs: [
			{
				question: "На какие машины можно подключить CAN?",
				answer:
					"Мы поддерживаем более 1500 моделей. Это практически все современные легковые авто (с 2010 г.в.), грузовики (MAN, Mercedes, Isuzu, Howo, Shacman, Kamaz K5) и спецтехника (JCB, CAT, John Deere).",
			},
			{
				question: "Заменяет ли это врезной датчик топлива (ДУТ)?",
				answer:
					"На легковых авто — да, полностью. На грузовиках мы рекомендуем комбинировать: ДУТ для точного контроля заправок/сливов, а CAN — для контроля расхода двигателем и оборотов. Штатный поплавок грузовика может иметь 'мертвые зоны'.",
			},
			{
				question: "Можно ли увидеть уровень AdBlue (мочевины)?",
				answer:
					"Да. Если эта информация есть в бортовом компьютере (на современных тягачах), мы передадим её в Wialon. Это поможет избежать штрафов за отключение системы нейтрализации газов.",
			},
			{
				question: "Видит ли система ремни безопасности?",
				answer:
					"Да. На большинстве легковых авто (например, Tracker, Onix) мы видим статус ремня водителя и пассажира. Это важно для корпоративных стандартов безопасности (HSE).",
			},
			{
				question: "Нужно ли резать провода?",
				answer:
					"Нет. Мы используем бесконтактные считыватели (Crocodile) или подключаемся через диагностический разъем (OBDII/FMS) штатными коннекторами.",
			},
			{
				question: "Влияет ли подключение на работу электроники машины?",
				answer:
					"Нет. Наши трекеры работают в режиме «слушателя» (Listen only). Они только читают данные, но ничего не отправляют в шину, поэтому не могут вызвать ошибки или сбои в работе двигателя.",
			},
		],
		steps: [
			{
				title: "Подбор протокола",
				desc: "Определение доступных параметров CAN для вашей модели техники.",
			},
			{
				title: "Безопасное подключение",
				desc: "Монтаж бесконтактного считывателя или подключение к FMS-разъему.",
			},
			{
				title: "Настройка шаблонов",
				desc: "Масштабирование данных в Wialon для отображения реальных литров и градусов.",
			},
		],
	},
	{
		slug: "motochasy",
		title: "Учет моточасов и двигателя",
		icon: Activity,
		image: motochasy_hero,
		heroTitle: "Контроль моточасов: Платите за работу, а не за простой",
		heroDesc:
			"Точный учет режимов работы двигателя (RPM) для спецтехники, аренды и дизель-генераторов. Переход от обслуживания «по календарю» к реальной наработке, экономия на ТО и исключение приписок в путевых листах.",
		introTitle: "Двигатель не обманешь",
		intro:
			"Владельцы спецтехники и дизель-генераторов (ДГУ) в Узбекистане часто сталкиваются с приписками. Механизатор пишет в отчете «работал 10 часов», а по факту — работал 5. Остальное время техника стояла заглушенной или просто молотила на холостых оборотах (что вредно для дизеля), пока водитель спал в кабине с кондиционером.\n\nНаша система подключается к генератору, тахометру или CAN-шине, фиксируя реальные моточасы с точностью до минуты и разделением на режимы нагрузки.",
		introImg: motochasy_intro,
		extraBlocks: [
			{
				type: "image-text",
				title: "Работа под нагрузкой vs Холостой ход",
				desc: "Не все моточасы одинаковы. Одно дело — копать котлован, другое — стоять на холостых.\n\nМы разделяем время работы двигателя на три режима:\n• Холостой ход (Idle): Обороты ниже рабочих. Трата топлива впустую, закоксовка двигателя.\n• Рабочий режим: Нормальная нагрузка. Полезная работа.\n• Перегрузка: Работа на пределе оборотов (риск поломки).\n\nВы увидите в отчете: «Экскаватор работал 8 часов, из них 3 часа — просто молотил на холостых». Это повод пересмотреть зарплату оператора.",
				img: motochasy_extra_1,
				reverse: false,
			},
			{
				type: "problems",
				title: "Зачем считать часы точно?",
				desc: "Ошибки в учете моточасов стоят дорого владельцу техники:",
				items: [
					{
						title: "Воровство зарплаты",
						desc: "Оплата часов, которые техника реально не работала.",
					},
					{
						title: "Пропуск ТО",
						desc: "Если считать замену масла по одометру или календарю, можно пропустить срок. Результат — клин двигателя и дорогой ремонт.",
					},
					{
						title: "Износ техники",
						desc: "Длительная работа на холостых оборотах убивает современные дизельные двигатели.",
					},
					{
						title: "Неучтенная аренда",
						desc: "Арендатор использует генератор 24/7, а платит вам только за 8 часов смены.",
					},
				],
			},
			{
				type: "tabs",
				title: "Источники данных",
				tabs: [
					{
						id: "acc",
						label: "Зажигание (ACC)",
						title: "Базовый метод",
						desc: "Простой метод: есть напряжение зажигания — считаем часы. Подходит для простой техники и легкого контроля.",
						img: motochasy_tab_acc,
					},
					{
						id: "vibration",
						label: "Датчик вибрации",
						title: "Для малой техники",
						desc: "Беспроводной датчик клеится на корпус двигателя. Считает часы от вибрации работающего мотора. Идеально для виброплит, мотопомп и малой механизации.",
						img: motochasy_tab_vibration,
					},
					{
						id: "rpm",
						label: "Обороты (RPM)",
						title: "Точный метод",
						desc: "Подключение к генератору или тахометру. Считает время только когда вал реально вращается. Исключает накрутку «зажиганием».",
						img: motochasy_tab_rpm,
					},
					{
						id: "can",
						label: "CAN-шина",
						title: "Цифровой метод",
						desc: "Считывание заводских данных с бортового компьютера (Total Engine Hours). Самый точный способ, совпадающий с показаниями на приборной панели.",
						img: motochasy_tab_can,
					},
				],
			},
			{
				img: motochasy_extra_2,
				reverse: true,
			},
		],
		benefits: [
			{
				title: "Экономия на ТО",
				desc: "Не меняете масло раньше времени, используете ресурс полностью.",
			},
			{
				title: "Честная аренда",
				desc: "Выставляете счет клиенту по факту отработанных часов.",
			},
			{
				title: "Ресурс двигателя",
				desc: "Контроль работы на износ и перегревов.",
			},
			{
				title: "Цена перепродажи",
				desc: "Подтвержденная цифровая история наработки повышает цену.",
			},
		],
		faqs: [
			{
				question: "Можно ли скрутить моточасы в системе мониторинга?",
				answer:
					'Нет. Данные хранятся на защищенном сервере и не зависят от счетчика в кабине, который механизатор может подкрутить отверткой или "моталкой".',
			},
			{
				question: "Подходит ли для старых тракторов МТЗ-80?",
				answer:
					"Да. На старую технику без электроники мы ставим датчики оборотов двигателя или датчики вибрации. Это надежно и просто.",
			},
			{
				question: "Как считать зарплату механизаторам?",
				answer:
					"Вы можете настроить тариф в программе (например, 50 000 сум/час), и она сама посчитает зарплату за месяц, исходя из реально отработанных часов под нагрузкой.",
			},
			{
				question: "Видно ли время работы навесного оборудования?",
				answer:
					"Да, если установить дополнительные датчики на вал отбора мощности (ВОМ). Вы будете знать время работы именно фрезы или насоса.",
			},
			{
				question: "Можно ли подключиться к гарантийной технике (CAT, Komatsu)?",
				answer:
					"Да, мы используем бесконтактные считыватели. Изоляция проводов не нарушается, гарантия сохраняется.",
			},
			{
				question: "Что будет, если арендатор отключит массу?",
				answer:
					"Трекер имеет встроенный аккумулятор. Он зафиксирует время отключения и отправит тревогу. Моточасы в этот период считаться не будут, но вы узнаете о саботаже.",
			},
			{
				question: "Можно ли разделить время работы днем и ночью?",
				answer:
					"Да, отчеты позволяют разбить наработку по сменам. Вы увидите, сколько часов техника работала в дневную смену, а сколько — в ночную (сверхурочные).",
			},
		],
		steps: [
			{
				title: "Подключение к сигналам",
				desc: "Поиск штатных линий давления масла или частоты работы двигателя.",
			},
			{
				title: "Фильтрация данных",
				desc: "Исключение «дребезга» сигналов для чистоты данных.",
			},
			{
				title: "Настройка режимов",
				desc: "Разделение: холостой ход, работа, работа под нагрузкой.",
			},
		],
	},

	{
		slug: "mezhdunarodnyy-monitoring",
		title: "Международный мониторинг",
		icon: Globe,
		image: mezhdunarodnyy_monitoring_hero,
		heroTitle:
			"Международный мониторинг: Ваш груз под контролем от Гуанчжоу до Берлина",
		heroDesc:
			"Надежный роуминг и контроль температурных режимов для глобальных логистических цепочек Узбекистана. Бесшовное отслеживание фур и контейнеров при пересечении границ Казахстана, России, Турции и Китая без смены SIM-карт и потери связи.",
		introTitle: "Прозрачность Нового Шелкового пути",
		intro:
			"Узбекистан — ключевой хаб в Центральной Азии. Наши перевозчики доставляют текстиль в Европу, фрукты в Россию и электронику из Китая. Но как только машина пересекает пограничный пост «Яллама» или «Каракалпакия», владелец часто теряет связь с водителем.\n\nСистема международного мониторинга Wialon устраняет «слепые зоны». Мы обеспечиваем единое информационное пространство: вы видите движение транспорта в роуминге так же четко, как если бы он ехал по Ташкенту. Это гарантия безопасности для TIR-перевозок и дорогостоящего экспорта.",
		introImg: mezhdunarodnyy_monitoring_intro,
		extraBlocks: [
			{
				type: "image-text",
				title: "Умный Роуминг: Связь без разрывов",
				desc: "Главная проблема международных рейсов — дорогие тарифы на интернет и потеря сети при смене оператора.\n\nМы используем специальные M2M SIM-чипы с мульти-сетевым роумингом.\n• Авто-переключение: При въезде в Казахстан трекер сам выберет лучшую сеть (Beeline KZ или Kcell). В России переключится на MTS или Megafon.\n• Единый тариф: Фиксированная стоимость абонентской платы. Никаких сюрпризов в счетах за трафик, даже если машина едет через 5 стран.\n• Черный ящик: Если в степях Казахстана или горах Кыргызстана нет сети, трекер запишет маршрут в память и выгрузит его сразу при появлении сигнала.",
				img: mezhdunarodnyy_monitoring_extra_1,
				reverse: false,
			},
			{
				type: "problems",
				title: "Риски экспортера без контроля",
				desc: "Отправляя фуру с черешней или виноградом в долгий рейс, вы рискуете всей партией товара:",
				items: [
					{
						title: "Простой на границе",
						desc: "Водитель говорит, что стоит в очереди на таможне 3 дня, а на самом деле спит в отеле или уехал по своим делам.",
					},
					{
						title: "Отключение холода",
						desc: "Чтобы сэкономить топливо, водитель выключает рефрижератор на трассе Самара-Шымкент. Груз приезжает испорченным.",
					},
					{
						title: "Вскрытие груза",
						desc: "Кража части товара на неохраняемых стоянках в транзитных странах.",
					},
					{
						title: "Нарушение сроков",
						desc: "Опоздание на выгрузку в распределительный центр (РЦ) торговой сети, что влечет огромные штрафы по контракту.",
					},
				],
			},
			{
				type: "tabs",
				title: "Инструменты для международных линий",
				tabs: [
					{
						id: "coldchain",
						label: "Холодовая цепь",
						title: "Терморегистратор",
						desc: "Для агро-экспорта (черешня, персики). Онлайн-контроль температуры в кузове. Если на трассе М-4 «Дон» в рефрижераторе станет тепло (+10°C вместо +2°C), диспетчер в Ташкенте узнает об этом мгновенно.",
						img: mezhdunarodnyy_monitoring_tab_coldchain,
					},
					{
						id: "border",
						label: "Границы и Таможня",
						title: "Контроль очередей",
						desc: "Вы видите точное время прибытия на пограничный переход и реальное время простоя в нейтральной зоне. Это аргумент для заказчика при задержке доставки.",
						img: mezhdunarodnyy_monitoring_tab_border,
					},
					{
						id: "tir",
						label: "Безопасность (TIR)",
						title: "Двери и Пломбы",
						desc: "Датчики открытия дверей и освещенности. Вы узнаете, открывали ли фуру для досмотра или кражи в пути. Электронные пломбы гарантируют целостность транзита.",
						img: mezhdunarodnyy_monitoring_tab_tir,
					},
					{
						id: "tachograph",
						label: "ЕСТР (Тахограф)",
						title: "Режим труда",
						desc: "Для рейсов в Европу важно соблюдение режима труда и отдыха водителя. Мы подключаемся к тахографу и видим, не нарушает ли водитель нормы ЕС, чтобы избежать штрафов в тысячи евро.",
						img: mezhdunarodnyy_monitoring_tab_tachograph,
					},
				],
			},
			{
				type: "image-text",
				title: "Китайское направление (КНР)",
				desc: "Товарооборот с Китаем бьет рекорды. Рейсы через Иркештам или Хоргос — это сложные горные маршруты и специфика китайского интернета.\n\nНаше оборудование адаптировано для работы в КНР. Мы отслеживаем контейнеровозы и автовозы, доставляющие машины (BYD, Chevrolet) и оборудование.\n\nДиспетчер видит:\n• Прохождение высокогорных перевалов.\n• Очереи на въезд в Китай.\n• Соблюдение коридора движения (запрет на отклонение от маршрута в Синьцзяне).",
				img: mezhdunarodnyy_monitoring_extra_2,
				reverse: true,
			},
		],
		benefits: [
			{
				title: "Сохранность груза",
				desc: "Минимизация рисков порчи скоропортящихся продуктов.",
			},
			{
				title: "Экономия валюты",
				desc: "Контроль заправок топлива за рубежом, где дизель дороже.",
			},
			{
				title: "Соблюдение сроков",
				desc: "Точный прогноз прибытия ETA для клиента.",
			},
			{
				title: "Снижение страховки",
				desc: "Страховые компании дают скидки на грузы под мониторингом.",
			},
		],
		faqs: [
			{
				question: "Сколько стоит роуминг? Это дорого?",
				answer:
					"Нет. Благодаря партнерским соглашениям с глобальными операторами связи, мы предлагаем специальные тарифы для трекеров. Стоимость фиксирована и включена в абонентскую плату. Это в разы дешевле, чем включать роуминг на телефоне водителя.",
			},
			{
				question: "Работает ли система в Европе и Турции?",
				answer:
					"Да, покрытие глобальное. Наше оборудование работает в странах ЕС, СНГ, Турции, Иране и Китае. Карта в системе Wialon едина для всего мира.",
			},
			{
				question: "Можно ли удаленно скачать данные тахографа?",
				answer:
					"Да. Если в машине установлен цифровой тахограф, мы можем удаленно скачивать DDD-файлы карты водителя, не заставляя машину возвращаться в Ташкент.",
			},
			{
				question: "Как контролировать заправки за границей?",
				answer:
					"Мы интегрируемся с международными топливными картами (E100, DKV). Вы видите транзакцию по карте и реальное поступление топлива в бак по датчику. Это исключает «обналичку» суточных.",
			},
			{
				question: "Что если водитель выключит массу?",
				answer:
					"Трекер имеет встроенный аккумулятор, который держит заряд до 2-3 суток. Устройство продолжит слать координаты и пришлет уведомление «Отключение основного питания».",
			},
			{
				question: "Видит ли заказчик (грузовладелец) где едет его товар?",
				answer:
					"Вы можете создать для клиента временную ссылку (Locator). Он будет видеть движение только своей фуры на карте Google/Yandex, пока груз не будет доставлен. Это повышает доверие к вашему сервису.",
			},
			{
				question: "Поможет ли система, если фуру угнали за границей?",
				answer:
					"Да. Мы можем настроить удаленную блокировку двигателя (безопасную остановку). Также скрытые поисковые маяки помогут Интерполу найти машину и груз.",
			},
		],
		steps: [
			{
				title: "Анализ маршрутов",
				desc: "Подбор оптимального роуминг-тарифа под вашу географию перевозок.",
			},
			{
				title: "Установка SIM-чипов",
				desc: "Оснащение трекеров международными термостойкими SIM-картами.",
			},
			{
				title: "Запуск контроля",
				desc: "Настройка уведомлений о пересечении границ и температурных режимах.",
			},
		],
	},
	{
		slug: "erp-integratsiya",
		title: "Интеграция с 1С и ERP",
		icon: Database,
		image: erp_integratsiya_hero,
		heroTitle:
			"Интеграция Wialon с 1С и SAP: Автоматическая бухгалтерия вашего автопарка",
		heroDesc:
			"Забудьте о ручном вводе путевых листов и ошибках в отчетах. Полная синхронизация пробега, моточасов и расхода топлива между системой мониторинга и вашей учетной системой (1С:Предприятие, 1С:УАТ, SAP, Oracle).",
		introTitle: "Конец эпохи «бумажной» логистики",
		intro:
			"В среднем бухгалтер транспортной компании в Узбекистане тратит до 40% рабочего времени на перепечатку данных из бумажных путевых листов в программу 1С. Это адский труд, который неизбежно ведет к ошибкам («человеческий фактор») и злоупотреблениям со стороны водителей.\n\nИнтеграция Wialon с учетными системами создает «цифровой мост». Данные о реальном пробеге, заправках и времени работы техники попадают в бухгалтерию автоматически, за секунды. Вы переходите от списания топлива «по норме» (которую часто завышают) к списанию «по факту», экономя миллионы сумов.",
		introImg: erp_integratsiya_intro,
		extraBlocks: [
			{
				type: "image-text",
				title: "Как работает шлюз данных?",
				desc: "Вам не нужно менять привычную программу. Мы устанавливаем специальный модуль-обработчик (коннектор) в вашу 1С.\n\nСинхронизация справочников: Машины и водители в Wialon автоматически связываются с карточками основных средств (ОС) в 1С.\nЗагрузка данных: Бухгалтер выбирает период (например, «Вчера» или «Прошлый месяц») и нажимает одну кнопку «Загрузить».\nРезультат: В 1С автоматически создаются документы «Путевой лист» с заполненными полями: выезд/возвращение, пробег, остаток топлива в баке, заправки и сливы.",
				img: erp_integratsiya_extra_1,
				reverse: false,
			},
			{
				type: "problems",
				title: "Риски ручного ввода данных",
				desc: "Отсутствие связки между GPS и бухгалтерией развязывает руки недобросовестным сотрудникам:",
				items: [
					{
						title: "Приписки пробега",
						desc: "Водитель пишет в путевом листе 500 км, а проехал 400. Бухгалтер не проверяет и списывает лишний бензин.",
					},
					{
						title: "Ошибки оператора",
						desc: "Опечатка в одной цифре при вводе показаний одометра ломает всю отчетность за месяц.",
					},
					{
						title: "Воровство топлива",
						desc: "Списание ГСМ по завышенным нормам, которые не пересматривались годами.",
					},
					{
						title: "Трудозатраты",
						desc: "Огромные расходы на штат диспетчеров и учетчиков, которые заняты механической работой.",
					},
				],
			},
			{
				type: "tabs",
				title: "Функционал модуля интеграции",
				tabs: [
					{
						id: "worksheets",
						label: "Путевые листы",
						title: "Авто-заполнение",
						desc: "Автоматическое создание и закрытие путевых листов. Попадание в учетную систему точного времени выезда из гаража и возвращения, а также реального маршрута движения.",
						img: erp_integratsiya_tab_worksheets,
					},
					{
						id: "fuel",
						label: "Списание ГСМ",
						title: "Факт vs Норма",
						desc: "Модуль загружает данные о заправках (с датчиков ДУТ или по картам) и сливах. 1С автоматически сравнивает нормативный расход с фактическим и подсвечивает перерасход красным цветом.",
						img: erp_integratsiya_tab_fuel,
					},
					{
						id: "hours",
						label: "Моточасы",
						title: "Для спецтехники",
						desc: "Для экскаваторов и кранов важен не пробег, а время работы двигателя. Интеграция передает точные моточасы для начисления амортизации и списания дизеля на работу механизмов.",
						img: erp_integratsiya_tab_hours,
					},
					{
						id: "salary",
						label: "Зарплата (KPI)",
						title: "Расчет выплат",
						desc: "Автоматический расчет сдельной зарплаты водителей на основе объективных данных: пройденные километры, количество рейсов или отработанные часы.",
						img: erp_integratsiya_tab_salary,
					},
				],
			},
			{
				img: erp_integratsiya_extra_2,
				reverse: true,
			},
		],
		benefits: [
			{
				title: "Без ошибок",
				desc: "Исключение человеческого фактора и опечаток при вводе.",
			},
			{
				title: "Экономия времени",
				desc: "Формирование отчетов за месяц занимает 5 минут вместо 5 дней.",
			},
			{
				title: "Налоговая прозрачность",
				desc: "Точные данные для отчетности в ГНК / Soliq.uz.",
			},
			{
				title: "Контроль норм",
				desc: "Оперативное выявление машин с повышенным расходом.",
			},
		],
		faqs: [
			{
				question: "С какими версиями 1С работает интеграция?",
				answer:
					"Мы поддерживаем все популярные конфигурации на платформе 1С:Предприятие 8.3: «Бухгалтерия для Узбекистана», «Управление Автотранспортом (УАТ)», «Управление Торговлей», «ERP Управление предприятием».",
			},
			{
				question: "Сложно ли это настроить? Нужно ли звать программиста?",
				answer:
					"У нас есть готовые внешние обработки (модули), которые не требуют изменения кода вашей 1С. Наш специалист настраивает подключение удаленно за 1-2 часа. Ваш штатный программист 1С не потребуется.",
			},
			{
				question: "Можно ли списывать топливо по данным GPS официально?",
				answer:
					"Да. Согласно законодательству, вы имеете право списывать ГСМ по факту, если на предприятии издан приказ и утверждены нормы, опирающиеся на данные системы мониторинга. Отчеты Wialon являются юридическим основанием.",
			},
			{
				question: "Что будет, если водитель отключит трекер?",
				answer:
					"В 1С не попадут данные за этот период (пробег будет ноль). Бухгалтер сразу увидит «дыру» в учете и не сможет начислить зарплату водителю, пока тот не напишет объяснительную. Это отлично дисциплинирует персонал.",
			},
			{
				question: "Передаются ли данные о заправках по топливным картам?",
				answer:
					"Да. Мы можем настроить сверку: данные от поставщика топлива (например, UNG Petro или Лукойл) загружаются в 1С и автоматически сверяются с данными от датчика уровня топлива в баке. Если есть расхождение — система покажет «Недолив» или «Обналичку».",
			},
			{
				question: "Можно ли доработать модуль под нашу специфику?",
				answer:
					"Да. Если у вас самописная или сильно измененная конфигурация 1С, наши разработчики могут адаптировать модуль обмена под ваши уникальные справочники и документы.",
			},
			{
				question: "Сколько стоит интеграция?",
				answer:
					"Обычно это разовый платеж за настройку модуля обмена. Далее вы пользуетесь им бесплатно в рамках абонентской платы за мониторинг. Для крупных ERP-проектов (SAP) стоимость рассчитывается индивидуально по ТЗ.",
			},
			{
				question: "Безопасно ли пускать Wialon в нашу 1С?",
				answer:
					"Да. Модуль работает через защищенный API-ключ. Мы не получаем доступ к вашим финансовым данным, проводкам или зарплатам. Данные идут только в одну сторону: от Wialon в 1С (о пробеге и топливе).",
			},
		],
		steps: [
			{
				title: "Аудит системы",
				desc: "Проверка вашей версии 1С или ERP и выбор подходящего модуля интеграции.",
			},
			{
				title: "Настройка API",
				desc: "Создание ключей доступа и прав для безопасного обмена данными между системами.",
			},
			{
				title: "Запуск обмена",
				desc: "Тестовая выгрузка данных и проверка правильности заполнения путевых листов в 1С.",
			},
		],
	},
	{
		slug: "vyezdnoe-obsluzhivanie",
		title: "Выездной сервис и Монтаж",
		icon: Wrench,
		image: vyezdnoe_obsluzhivanie_hero,
		heroTitle: "Выездное обслуживание GPS-оборудования: От Ташкента до Нукуса",
		heroDesc:
			"Профессиональный монтаж, ремонт и тарировка датчиков топлива непосредственно на вашем объекте. Мобильные бригады работают во всех 12 вилоятах Узбекистана и Республике Каракалпакстан, экономя ваше время и сокращая простой техники.",
		introTitle: "Сервис там, где ваша техника",
		intro:
			"Гнать комбайн с поля или карьерный самосвал из Навои в сервисный центр в Ташкенте — это дорого и долго. Мы понимаем специфику агробизнеса и промышленности Узбекистана, поэтому наши специалисты сами приезжают к вам.\n\nНаши сервисные автомобили — это «лаборатории на колесах», укомплектованные всем необходимым: от паяльных станций и пломбираторов до тарировочных станций и лестниц. Мы проводим монтаж трекеров, настройку датчиков и диагностику проводки прямо в поле, на стройплощадке или автобазе.",
		introImg: vyezdnoe_obsluzhivanie_intro,
		extraBlocks: [
			{
				type: "image-text",
				title: "География покрытия: Мы работаем в каждом регионе",
				desc: "Наша сеть мобильных бригад охватывает все стратегически важные точки страны. Мы гарантируем оперативный выезд (SLA) в любую точку:\n\nТашкент и Ташкентская область: Промзоны Сергели, Бектемир, Янгиюль, Чирчик, Ангрен, Ахангаран (цементные заводы).\nФерганская долина: Интенсивное сельское хозяйство и логистика в Андижане, Намангане, Фергане и Коканде.\nЦентральный регион: Джизак (автопром), Самарканд (туризм и стройка), Сырдарья (агрокластеры).\nЮжный регион: Карши и Гузар (GTL завод), Термез (транзит в Афганистан), Шахрисабз.\nПромышленный запад: Навои и Зарафшан (золотодобыча НГМК), Бухара и Каган (нефтепереработка).\nСеверо-запад и Устюрт: Ургенч, Хива, Нукус (Республика Каракалпакстан), Кунград и плато Устюрт (газодобыча).",
				img: vyezdnoe_obsluzhivanie_extra_1,
				reverse: false,
			},
			{
				type: "problems",
				title: "Почему нельзя экономить на монтаже?",
				desc: "Качественное оборудование бесполезно без профессиональной установки. 80% проблем с мониторингом («скачет» трек, пропадает связь) связаны с кустарным монтажом «в гаражах»:",
				items: [
					{
						title: "Саботаж водителей",
						desc: "Если провода не спрятаны и не опломбированы, водитель легко отключит трекер («сдернет фишку») или закоротит его шокером.",
					},
					{
						title: "Потеря гарантии",
						desc: "Вмешательство в штатную проводку нового тягача (MAN, Yutong) без должной квалификации ведет к снятию с гарантии дилера.",
					},
					{
						title: "Ошибки в отчетах",
						desc: "Плохой контакт («скрутка» вместо пайки) приводит к потере данных о пробеге и топливе.",
					},
					{
						title: "Простой техники",
						desc: "Ожидание мастера из столицы может занять неделю, пока техника работает бесконтрольно.",
					},
				],
			},
			{
				type: "tabs",
				title: "Наши услуги на выезде",
				tabs: [
					{
						id: "installation",
						label: "Монтаж под ключ",
						title: "Скрытая установка",
						desc: "Установка трекеров под приборную панель. Мы разбираем обшивку, надежно крепим устройство, подключаем питание через предохранитель и пломбируем все соединения, чтобы исключить вмешательство.",
						img: vyezdnoe_obsluzhivanie_tab_installation,
					},
					{
						id: "calibration",
						label: "Тарировка баков (ДУТ)",
						title: "Точность 99%",
						desc: "Самая сложная процедура. Мы заливаем топливо в бак мерными порциями (по 10-20 литров) от «сухого» до полного, составляя уникальную таблицу для каждой машины. Это занимает 2-4 часа, но гарантирует точность.",
						img: vyezdnoe_obsluzhivanie_tab_calibration,
					},
					{
						id: "repair",
						label: "Диагностика и Ремонт",
						title: "Поиск неисправностей",
						desc: "Если трекер перестал выходить на связь, мы проверяем: питание, антенны, SIM-карту и целостность пломб. Если выявлен саботаж (перерезанный провод, прокол иглой), составляем акт для руководства.",
						img: vyezdnoe_obsluzhivanie_tab_repair,
					},
					{
						id: "transfer",
						label: "Демонтаж/Перемонтаж",
						title: "Перенос оборудования",
						desc: "Вы продали старый Камаз и купили новый Shacman? Мы аккуратно снимем оборудование со старой машины и установим на новую, сохранив все настройки и историю в системе.",
						img: vyezdnoe_obsluzhivanie_tab_transfer,
					},
				],
			},
			{
				type: "image-text",
				title: "Борьба с саботажем и вандализмом",
				desc: "В Узбекистане водители часто пытаются обмануть систему.\n\nНаши монтажники знают все уловки:\n• «Иголки» в проводах (чтобы вызвать окисление).\n• Магниты на датчиках.\n• Отключение массы.\n• Заворачивание антенн в фольгу.\n\nПри сервисном выезде мы проводим аудит безопасности: проверяем целостность пломб, ищем следы вмешательства и «левые» врезки. После нашего визита система снова становится непроницаемой для воровства.",
				img: vyezdnoe_obsluzhivanie_tab_transfer,
				reverse: true,
			},
		],
		benefits: [
			{
				title: "Скорость",
				desc: "Выезд бригады в течение 24-48 часов по заявке.",
			},
			{
				title: "Охват",
				desc: "Работаем во всех 12 регионах и Республике Каракалпакстан.",
			},
			{
				title: "Гарантия",
				desc: "Даем гарантию на монтажные работы 1 год.",
			},
			{
				title: "Оборудование",
				desc: "Всегда возим с собой запасные датчики и трекеры на случай замены.",
			},
		],
		faqs: [
			{
				question:
					"Выезжаете ли вы в отдаленные районы (например, Муйнак или Зарафшан)?",
				answer:
					"Да. Наши бригады укомплектованы для дальних командировок. Мы обслуживаем технику на газовых месторождениях Устюрта и золотых карьерах в пустыне Кызылкум. Стоимость выезда рассчитывается индивидуально (транспортные расходы).",
			},
			{
				question: "Нужно ли готовить технику к тарировке топлива?",
				answer:
					"Да. Машина должна быть с пустым баком, стоять на ровной площадке, и у вас должен быть запас топлива (бензовоз или бочки) для полной заправки бака в процессе тарировки.",
			},
			{
				question: "Как долго занимает установка на одну машину?",
				answer:
					"Простой трекер: 30-40 минут. Трекер + ДУТ (с тарировкой): 3-4 часа. Сложная спецтехника (CAN-шина, датчики механизмов): до 5-6 часов.",
			},
			{
				question: "Работает ли вы в выходные?",
				answer:
					"Агробизнес и логистика не спят. По предварительной договоренности мы осуществляем монтаж в субботу и воскресенье, а также в ночные смены (чтобы не останавливать работу автопарка днем).",
			},
			{
				question: "Даете ли вы Акт выполненных работ?",
				answer:
					"Обязательно. После монтажа инженер составляет Акт, где фиксируются: номера пломб, показания одометра, фото установки и тестовые данные. Этот документ — ваша юридическая защита.",
			},
			{
				question: "Что если водитель специально сломал оборудование?",
				answer:
					"Мы это увидим. Наши специалисты отличат гарантийный случай (заводской брак) от вандализма (механическое повреждение, удар током, заливание водой). Мы составим Акт о саботаже с фото-доказательствами.",
			},
			{
				question: "Можно ли установить оборудование на лизиновую технику?",
				answer:
					"Да. Мы работаем аккуратно, без нарушения конструкции. Для новой техники используем бесконтактные CAN-считыватели, которые не нарушают изоляцию проводов и сохраняют гарантию лизингодателя.",
			},
		],
		steps: [
			{
				title: "Прием заявки",
				desc: "Уточнение локации и списка работ (монтаж, ремонт, тарировка).",
			},
			{
				title: "Выезд бригады",
				desc: "Специалисты прибывают на объект со всем необходимым оборудованием.",
			},
			{
				title: "Сдача работ",
				desc: "Проверка системы и подписание Акта с фотоотчетом об установке.",
			},
		],
	},
	{
		slug: "predotvrashchenie-khishcheniy",
		title: "Контроль топлива и Антифрод",
		icon: Fuel,
		image: antifraud_hero,
		heroTitle: "Антифрод контроль: Ни капли дизеля или метана мимо бака",
		heroDesc:
			"Комплексное решение для выявления и предотвращения хищений ГСМ. Сократите расходы автопарка на 30%, исключив сливы, «обналичку» топливных карт и махинации с чеками на заправках по всему Узбекистану.",
		introTitle: "Топливо — это деньги бизнеса, а не «премия» водителя",
		intro:
			"В структуре расходов транспортной компании в Узбекистане затраты на топливо (солярка, метан, бензин) достигают 50%. Без жесткого цифрового контроля эта статья превращается в «черную дыру». Водители считают слитое топливо своей законной прибавкой к зарплате («шапка»).\n\nСистема Wialon делает процесс прозрачным. Мы сравниваем три показателя:\n• Сколько куплено (по чекам или картам).\n• Сколько попало в бак (по датчикам).\n• Сколько реально сгорело (по нагрузке на двигатель).\n\nРазница — это ваши прямые убытки, которые мы находим и устраняем.",
		introImg: antifraud_intro,
		extraBlocks: [
			{
				type: "image-text",
				title: "Высокоточные датчики (ДУТ) против «линейки»",
				desc: "Штатная стрелка на панели приборов Isuzu или MAN имеет погрешность до 15% и не показывает слив на стоянке при выключенном зажигании.\n\nМы устанавливаем в баки цифровые емкостные датчики уровня топлива (ДУТ).\n• Точность: Фиксация изменения объема с точностью до 1-2 литров.\n• Технология: Алгоритмы Wialon фильтруют колебания топлива («болтанку») на наших дорогах, выдавая чистый график.\n\nВы видите каждую заправку (время, место, объем) и каждый слив, даже если водитель сливал тонкой струйкой всю ночь.",
				img: antifraud_extra_1,
				reverse: false,
			},
			{
				type: "problems",
				title: "Популярные схемы воровства в Узбекистане",
				desc: "Изобретательность водителей не знает границ. Наша система помогает выявить и доказать самые распространенные виды местных махинаций:",
				items: [
					{
						title: "Слив «Обратки»",
						desc: "Врезка тройника в топливную магистраль. Топливо сливается в канистру прямо на ходу во время рейса. Актуально для старых КАМАЗов и новой спецтехники.",
					},
					{
						title: "«Обналичка» карт",
						desc: "Водитель заправляет на АЗС чужую машину (таксиста или друга) своей корпоративной картой, а деньги забирает наличными себе в карман.",
					},
					{
						title: "Недолив Метана",
						desc: "На АГНКС (Metan zapravka) часто закачивают газ под низким давлением или с воздухом. Водитель платит за полный баллон, а проезжает меньше.",
					},
					{
						title: "Накрутка одометра",
						desc: "Использование «крутилок» (генераторов импульсов), чтобы искусственно увеличить пробег и списать топливо по норме на несуществующий путь.",
					},
				],
			},
			{
				type: "tabs",
				title: "Инструменты Антифрод-аналитики",
				tabs: [
					{
						id: "charts",
						label: "Графики сливов",
						title: "Визуализация кражи",
						desc: "Наглядный график: уровень топлива резко падает вниз, хотя машина стоит. Система подсвечивает это место на карте красным маркером и отправляет тревогу в Telegram.",
						img: antifraud_tab_charts,
					},
					{
						id: "cng",
						label: "Контроль Метана (CNG)",
						title: "Датчики давления",
						desc: "Для газовых грузовиков и автобусов (Yutong, King Long) мы ставим датчики давления газа. Система пересчитывает Атмосферы в Кубы/Литры. Вы видите реальный объем заправки и остаток газа, исключая недоливы.",
						img: antifraud_tab_cng,
					},
					{
						id: "cards",
						label: "Интеграция карт",
						title: "Сверка транзакций",
						desc: "Загрузка отчетов от UNG Petro, Lukoil, Saneg. Wialon автоматически сверяет: если карта сработала в Ташкенте, а машина по GPS была в Джизаке — это 100% доказательство передачи карты третьим лицам.",
						img: antifraud_tab_cards,
					},
					{
						id: "rating",
						label: "Рейтинг водителей",
						title: "Л/100 км",
						desc: "Сравнение расхода у разных водителей на одинаковых машинах. Почему у Алишера расход 32 л/100 км, а у Баходира — 38 л/100 км? Система выявит аномалии и стиль вождения.",
						img: antifraud_tab_rating,
					},
				],
			},
			{
				type: "image-text",
				title: "Контроль бензина на легковых авто",
				desc: "На легковые авто (Chevrolet Cobalt, Gentra, Tracker) ставить врезные датчики в бак сложно и небезопасно.\n\nМы используем бесконтактное считывание CAN-шины. Система получает данные напрямую от бортового компьютера автомобиля:\n• Уровень топлива в % (штатный датчик).\n• Общее потребление форсунками (мл).\n• Обороты двигателя и точный пробег.\n\nЭто позволяет контролировать расход бензина без сверления бака и нарушения гарантии GM Uzbekistan.",
				img: antifraud_tab_rating,
				reverse: true,
			},
		],
		benefits: [
			{
				title: "Экономия до 30%",
				desc: "Окупаемость оборудования за 2-3 месяца.",
			},
			{
				title: "Дисциплина",
				desc: "Водители перестают воровать, зная о контроле.",
			},
			{
				title: "Технический контроль",
				desc: "Выявление неисправной топливной системы.",
			},
			{
				title: "Доказательная база",
				desc: "Отчеты принимаются для удержания из зарплаты.",
			},
		],
		faqs: [
			{
				question: "Можно ли обмануть датчик топлива?",
				answer:
					"Сложно. Мы пломбируем датчик, разъемы и бак номерными пломбами. Любое вмешательство (отключение питания, поливание кипятком, удар шокером) фиксируется системой как событие «Саботаж».",
			},
			{
				question: "Как бороться с «чеками» с заправок?",
				answer:
					"Водители часто покупают чеки на трассе. Wialon решает это просто: вы платите только за то топливо, которое реально попало в бак по датчику. Если водитель принес чек на 200 литров, а датчик показал заправку на 150 литров — разница не оплачивается.",
			},
			{
				question: "Влияет ли жара (+45°C) на показания?",
				answer:
					"Да, дизель расширяется при нагреве. Наши датчики имеют встроенную термокомпенсацию, а алгоритмы программы нивелируют температурное расширение, показывая корректный объем зимой и летом.",
			},
			{
				question: "Как контролировать газ (Метан)?",
				answer:
					"Обычная «линейка» в баллон не влезет. Мы ставим датчик давления в магистраль высокого давления. Это позволяет видеть заправки и расход с достаточной точностью для выявления хищений.",
			},
			{
				question: "Что делать, если водитель сливает через «обратку» на ходу?",
				answer:
					"Датчик уровня увидит, что расход топлива стал аномально высоким для текущей скорости. Система пометит этот участок трека как «Подозрение на слив» или «Повышенный расход».",
			},
			{
				question: "Можно ли установить датчик на пластиковый бак?",
				answer:
					"Да. Современные датчики подходят для металлических и пластиковых баков любой формы. Главное — провести правильную тарировку (калибровку) после установки.",
			},
			{
				question: "Как быстро окупается система?",
				answer:
					"На грузовом транспорте (фура, самосвал) система контроля топлива окупается за 1-2 месяца. На легковом парке (такси) — за 3-4 месяца за счет исключения «левых» рейсов и накруток пробега.",
			},
		],
		steps: [
			{
				title: "Анализ парка",
				desc: "Выбор датчиков под ваш тип техники, вид топлива и форму баков.",
			},
			{
				title: "Монтаж и тарировка",
				desc: "Установка ДУТ и калибровка бака мерными порциями для точности 99%.",
			},
			{
				title: "Контроль",
				desc: "Настройка отчетов о заправках и сливов с уведомлениями в Telegram.",
			},
		],
	},
];
