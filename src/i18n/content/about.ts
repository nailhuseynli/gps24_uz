import type { Locale } from "../types";

export const aboutContent = {
	ru: {
		seo: {
			title: "О компании - GPS24.UZ",
			description:
				"Узнайте больше о компании GPS24.UZ: история, команда, наши партнеры и достижения в области мониторинга транспорта в Узбекистане.",
		},
		hero: {
			title: "О компании GPS24.UZ",
			desc: "Команда экспертов, объединяющая передовые технологии мониторинга с глубоким пониманием специфики узбекского бизнеса.",
		},
		stats: [
			{ label: "Лет на рынке", value: "7+" },
			{ label: "Подключенных объектов", value: "35 000+" },
			{ label: "Корпоративных клиентов", value: "10 000+" },
			{ label: "Специалистов в штате", value: "45+" },
		],
		hubGrid: {
			title: "Навигатору по компании",
			desc: "Выберите интересующий вас раздел, чтобы познакомиться с нами поближе.",
			goTo: "Перейти",
			items: [
				{
					key: "history",
					title: "История компании",
					desc: "7 лет лидерства на рынке GPS-мониторинга в Узбекистане.",
					url: "/history",
					icon: "History",
					color: "bg-blue-50 text-blue-600",
				},
				{
					key: "reviews",
					title: "Отзывы",
					desc: "Что говорят о нашей работе руководители и главные механики.",
					url: "/reviews",
					icon: "MessageSquare",
					color: "bg-green-50 text-green-600",
				},
				{
					key: "partners",
					title: "Партнеры",
					desc: "Глобальные производители оборудования и разработчики ПО.",
					url: "/partners",
					icon: "LayoutGrid",
					color: "bg-purple-50 text-purple-600",
				},
				{
					key: "clients",
					title: "Клиенты",
					desc: "Кейсы внедрения в крупнейших компаниях республики.",
					url: "/clients",
					icon: "User",
					color: "bg-orange-50 text-orange-600",
				},
				{
					key: "careers",
					title: "Вакансии",
					desc: "Присоединяйтесь к команде экспертов в области телематики.",
					url: "/careers",
					icon: "HardHat",
					color: "bg-red-50 text-red-600",
				},
				{
					key: "blog",
					title: "Блог и новости",
					desc: "Полезные статьи, обзоры оборудования и новости компании.",
					url: "/blog",
					icon: "FileText",
					color: "bg-emerald-50 text-emerald-600",
				},
				{
					key: "awards",
					title: "Сертификаты",
					desc: "Награды и лицензии, подтверждающие нашу экспертизу.",
					url: "/awards",
					icon: "Award",
					color: "bg-amber-50 text-amber-600",
				},
				{
					key: "documents",
					title: "Документы",
					desc: "Буклеты, презентации и техническая документация.",
					url: "/documents",
					icon: "FileText",
					color: "bg-slate-50 text-slate-600",
				},
			],
		},
		mission: {
			title: "Наша миссия",
			quote:
				"«Мы помогаем компаниям расти, превращая хаотичные данные мониторинга в прозрачные бизнес-процессы и реальную прибыль.»",
			desc: "В условиях быстрорастущей экономики Узбекистана важно не просто видеть машину на карте, а управлять её эффективностью. Мы внедряем решения, которые исключают человеческий фактор и автоматизируют контроль за самыми ценными активами бизнеса — временем и ресурсами.",
		},
		values: {
			title: "Ценности GPS24.UZ",
			items: [
				{
					icon: "TrendingUp",
					title: "Результат",
					desc: "Мы не просто устанавливаем трекеры, мы гарантируем окупаемость системы через снижение расходов на топливо и ремонт.",
				},
				{
					icon: "Award",
					title: "Качество",
					desc: "Только оригинальное оборудование от мировых лидеров и сервисное обслуживание по всей территории республики.",
				},
				{
					icon: "Users",
					title: "Партнерство",
					desc: "Мы строим долгосрочные отношения с нашим клиентами, становясь частью их команды развития.",
				},
			],
		},
	},
	uz: {
		seo: {
			title: "Kompaniya haqida - GPS24.UZ",
			description:
				"GPS24.UZ haqida ko'proq bilib oling: O'zbekistonda transport monitoringi sohasidagi tarix, jamoa, hamkorlar va yutuqlar.",
		},
		hero: {
			title: "GPS24.UZ Kompaniyasi Haqida",
			desc: "O'zbekiston biznesi o'ziga xosligini chuqur tushungan holda, ilg'or monitoring texnologiyalarini birlashtirgan ekspertlar jamoasi.",
		},
		stats: [
			{ label: "Bozorda yil", value: "7+" },
			{ label: "Ulangan obyektlar", value: "35 000+" },
			{ label: "Korporativ mijozlar", value: "10 000+" },
			{ label: "Shtatdagi mutaxassislar", value: "45+" },
		],
		hubGrid: {
			title: "Kompaniya bo'yicha navigator",
			desc: "Biz bilan yaqindan tanishish uchun o'zingizni qiziqtirgan bo'limni tanlang.",
			goTo: "O'tish",
			items: [
				{
					key: "history",
					title: "Kompaniya tarixi",
					desc: "O'zbekistonda GPS-monitoring bozorida 7 yillik yetakchilik.",
					url: "/uz/tarix",
					icon: "History",
					color: "bg-blue-50 text-blue-600",
				},
				{
					key: "reviews",
					title: "Sharhlar",
					desc: "Bizning ishimiz haqida rahbarlar va bosh mexaniklar nima deyishadi.",
					url: "/uz/sharhlar",
					icon: "MessageSquare",
					color: "bg-green-50 text-green-600",
				},
				{
					key: "partners",
					title: "Hamkorlar",
					desc: "Global uskunalar ishlab chiqaruvchilari va dasturiy ta'minot yaratuvchilari.",
					url: "/uz/hamkorlar",
					icon: "LayoutGrid",
					color: "bg-purple-50 text-purple-600",
				},
				{
					key: "clients",
					title: "Mijozlar",
					desc: "Respublikaning eng yirik kompaniyalarida joriy etish holatlari.",
					url: "/uz/mijozlar",
					icon: "User",
					color: "bg-orange-50 text-orange-600",
				},
				{
					key: "careers",
					title: "Vakansiyalar",
					desc: "Telematika sohasidagi ekspertlar jamoasiga qo'shiling.",
					url: "/uz/vakansiyalar",
					icon: "HardHat",
					color: "bg-red-50 text-red-600",
				},
				{
					key: "blog",
					title: "Blog va yangiliklar",
					desc: "Foydali maqolalar, uskunalar sharhlari va kompaniya yangiliklari.",
					url: "/uz/blog",
					icon: "FileText",
					color: "bg-emerald-50 text-emerald-600",
				},
				{
					key: "awards",
					title: "Sertifikatlar",
					desc: "Bizning tajribamizni tasdiqlovchi mukofotlar va litsenziyalar.",
					url: "/uz/mukofotlar",
					icon: "Award",
					color: "bg-amber-50 text-amber-600",
				},
				{
					key: "documents",
					title: "Hujjatlar",
					desc: "Bukletlar, taqdimotlar va texnik hujjatlar.",
					url: "/uz/hujjatlar",
					icon: "FileText",
					color: "bg-slate-50 text-slate-600",
				},
			],
		},
		mission: {
			title: "Bizning missiyamiz",
			quote:
				"«Biz kompaniyalarga tartibsiz monitoring ma'lumotlarini aniq biznes jarayonlari va haqiqiy foydaga aylantirish orqali o'sishga yordam beramiz.»",
			desc: "O'zbekistonning tez o'sayotgan iqtisodiyoti sharoitida mashinani xaritada shunchaki ko'rish emas, balki uning samaradorligini boshqarish muhim. Biz inson omili ta'sirini istisno qiladigan va biznesning eng qimmatli aktivlari — vaqt va resurslar ustidan nazoratni avtomatlashtiradigan yechimlarni joriy etamiz.",
		},
		values: {
			title: "GPS24.UZ qadriyatlari",
			items: [
				{
					icon: "TrendingUp",
					title: "Natija",
					desc: "Biz shunchaki treker o'rnatibgina qolmay, yonilg'i va ta'mirlash xarajatlarini kamaytirish orqali tizimning o'zini oqlashini kafolatlaymiz.",
				},
				{
					icon: "Award",
					title: "Sifat",
					desc: "Faqat jahon yetakchilaridan original uskunalar va respublika bo'ylab servis xizmati.",
				},
				{
					icon: "Users",
					title: "Hamkorlik",
					desc: "Biz mijozlarimiz bilan uzoq muddatli munosabatlar o'rnatib, ularning rivojlanish jamoasining bir qismiga aylanamiz.",
				},
			],
		},
	},
	en: {
		seo: {
			title: "About Us - GPS24.UZ",
			description:
				"Learn more about GPS24.UZ: history, team, partners, and our achievements in fleet monitoring in Uzbekistan.",
		},
		hero: {
			title: "About GPS24.UZ",
			desc: "A team of experts combining advanced monitoring technologies with a deep understanding of Uzbekistan's business landscape.",
		},
		stats: [
			{ label: "Years on market", value: "7+" },
			{ label: "Connected objects", value: "35 000+" },
			{ label: "Corporate clients", value: "10 000+" },
			{ label: "Experts on staff", value: "45+" },
		],
		hubGrid: {
			title: "Company Navigator",
			desc: "Choose a section to learn more about us and what we do.",
			goTo: "Learn More",
			items: [
				{
					key: "history",
					title: "Company History",
					desc: "7 years of leadership in the GPS monitoring market in Uzbekistan.",
					url: "/en/history",
					icon: "History",
					color: "bg-blue-50 text-blue-600",
				},
				{
					key: "reviews",
					title: "Reviews",
					desc: "What CEOs and chief mechanics say about our work.",
					url: "/en/reviews",
					icon: "MessageSquare",
					color: "bg-green-50 text-green-600",
				},
				{
					key: "partners",
					title: "Partners",
					desc: "Global hardware manufacturers and software developers.",
					url: "/en/partners",
					icon: "LayoutGrid",
					color: "bg-purple-50 text-purple-600",
				},
				{
					key: "clients",
					title: "Clients",
					desc: "Implementation cases in the largest companies of the republic.",
					url: "/en/clients",
					icon: "User",
					color: "bg-orange-50 text-orange-600",
				},
				{
					key: "careers",
					title: "Careers",
					desc: "Join our team of telematics experts.",
					url: "/en/careers",
					icon: "HardHat",
					color: "bg-red-50 text-red-600",
				},
				{
					key: "blog",
					title: "Blog & News",
					desc: "Useful articles, equipment reviews, and company news.",
					url: "/en/blog",
					icon: "FileText",
					color: "bg-emerald-50 text-emerald-600",
				},
				{
					key: "awards",
					title: "Certificates",
					desc: "Awards and licenses confirming our expertise.",
					url: "/en/awards",
					icon: "Award",
					color: "bg-amber-50 text-amber-600",
				},
				{
					key: "documents",
					title: "Documents",
					desc: "Booklets, presentations, and technical documentation.",
					url: "/en/documents",
					icon: "FileText",
					color: "bg-slate-50 text-slate-600",
				},
			],
		},
		mission: {
			title: "Our Mission",
			quote:
				"«We help companies grow by turning chaotic monitoring data into transparent business processes and real profit.»",
			desc: "In Uzbekistan's rapidly growing economy, it's not enough to just see a vehicle on a map; you need to manage its efficiency. We implement solutions that eliminate human error and automate control over a business's most valuable assets — time and resources.",
		},
		values: {
			title: "GPS24.UZ Values",
			items: [
				{
					icon: "TrendingUp",
					title: "Results",
					desc: "We don't just install trackers; we guarantee system ROI through reduced fuel and maintenance costs.",
				},
				{
					icon: "Award",
					title: "Quality",
					desc: "Only original equipment from global leaders and nationwide service support.",
				},
				{
					icon: "Users",
					title: "Partnership",
					desc: "We build long-term relationships with our clients, becoming part of their growth team.",
				},
			],
		},
	},
} as Record<Locale, any>;
