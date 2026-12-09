import type { Locale } from "../types";

export const servicesHubContent = {
    ru: {
        seo: {
            title: "Каталог услуг GPS24.UZ",
            description: "Полный спектр услуг телематики: от установки датчиков уровня топлива до интеграции с 1С и видеомониторинга.",
        },
        hero: {
            title: "Услуги и сервис GPS24",
            desc: "Профессиональный монтаж, настройка оборудования и техническая поддержка систем мониторинга по всему Узбекистану."
        },
        specialized: {
            title: "Специализированный мониторинг",
            construction: {
                title: "Строительная техника",
                desc: "Полный контроль работы на объектах, учет реальных моточасов и исключение простоя техники."
            },
            agro: {
                title: "Сельхозтехника",
                desc: "Управление агрокластерами, контроль обработки полей и интеграция данных в управленческий учет."
            }
        },
        cta: {
            label: "Готовы обсудить проект?",
            title: "Получите персональное <br /> предложение сегодня",
            desc: "Оставьте заявку, и мы подготовим коммерческое предложение с учетом масштаба вашего парка и особенностей эксплуатации транспорта и техники.",
            dept: "Отдел продаж GPS24"
        }
    },
    uz: {
        seo: {
            title: "GPS24.UZ xizmatlari katalogi",
            description: "Telematika xizmatlarining to'liq spektri: yonilg'i darajasi datchiklarini o'rnatishdan 1C integratsiyasi va video monitoringgacha.",
        },
        hero: {
            title: "GPS24 xizmatlari va servisi",
            desc: "O'zbekiston bo'ylab monitoring tizimlarini professional o'rnatish, uskunalarni sozlash va texnik qo'llab-quvvatlash."
        },
        specialized: {
            title: "Ixtisoslashtirilgan monitoring",
            construction: {
                title: "Qurilish texnikasi",
                desc: "Obyektlardagi ishlarni to'liq nazorat qilish, real motor-soatlarni hisobga olish va texnikaning bekor turishini oldini olish."
            },
            agro: {
                title: "Qishloq xo'jaligi texnikasi",
                desc: "Agroklasterlarni boshqarish, dalalarga ishlov berishni nazorat qilish va ma'lumotlarni boshqaruv hisobiga integratsiya qilish."
            }
        },
        cta: {
            label: "Loyihani muhokama qilishga tayyormisiz?",
            title: "Bugun shaxsiy <br /> taklifingizni oling",
            desc: "Ariza qoldiring va biz avtoparkingiz ko'lami hamda transport va texnikadan foydalanish xususiyatlarini hisobga olgan holda tijorat taklifini tayyorlaymiz.",
            dept: "GPS24 savdo bo'limi"
        }
    },
    en: {
        seo: {
            title: "GPS24.UZ Services Catalog",
            description: "A full range of telematics services: from installing fuel level sensors to 1C integration and video monitoring.",
        },
        hero: {
            title: "GPS24 Services & Support",
            desc: "Professional installation, equipment configuration, and technical support of monitoring systems throughout Uzbekistan."
        },
        specialized: {
            title: "Specialized Monitoring",
            construction: {
                title: "Construction Equipment",
                desc: "Complete control of work at sites, accounting for real engine hours, and preventing equipment downtime."
            },
            agro: {
                title: "Agricultural Equipment",
                desc: "Management of agro-clusters, control of field processing, and integration of data into management accounting."
            }
        },
        cta: {
            label: "Ready to discuss your project?",
            title: "Get your personalized <br /> offer today",
            desc: "Leave a request, and we will prepare a commercial offer taking into account the scale of your fleet and the specifics of operating transport and equipment.",
            dept: "GPS24 Sales Department"
        }
    }
} as Record<Locale, any>;
