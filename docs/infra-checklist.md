# Инфраструктурный чек-лист (Coolify / Traefik / Wialon)

Задачи из аудита 03.09.2026, которые **нельзя** решить в коде репозитория:
приложение запускается как `node ./dist/server/entry.mjs` (Astro node standalone),
и пререндеренные страницы отдаются статик-хендлером **в обход `src/middleware.ts`**.
Поэтому заголовки безопасности, сжатие и редирект `www` нужно настроить на уровне
обратного прокси Traefik, которым управляет Coolify.

Проверено 03.09.2026: перед сайтом Traefik (без Cloudflare — `cf-ray` отсутствует),
HTTP/2 + анонс HTTP/3, `www.gps24.uz` отвечает **307** (нужен 301).

Часть решений ниже заимствована у сестринского проекта gps.az, но с оглядкой:
**gps24.uz открыт и принимает заявки, gps.az ещё нет**. Там ошибку в политике
безопасности замечают в консоли, у нас — по пропавшим заявкам. Поэтому всё,
что может сломать страницу (CSP, HSTS), включается ступенями: сначала в режиме
наблюдения и на короткий срок, и только потом в полную силу.

---

> **Переезд 2026-11-11.** Сайт переведён на новый сервер 161.97.120.195 (панель
> `coolify.uzgps.com`, приложение `hl9edcbwbnz5oib3pecrk51g`, репозиторий
> `nailhuseynli/gps24_uz`). Сертификат Let's Encrypt после смены DNS пришлось получать
> перезапуском прокси: Traefik перестал пробовать после неудач 5 ноября, когда домен ещё
> вёл на старый сервер. Labels из `docs/traefik-labels.txt` (уже под новый UUID)
> применены заново, том `/app/data` подключён, health check — `/api/health/`, порт 3000.
>
> **Применено 2026-10-09.** Labels из `docs/traefik-labels.txt` стоят в Coolify (режим
> «Managed manually»): заголовки безопасности с CSP в режиме отчёта и HSTS на сутки, 301 для
> http→https (свой middleware `gps24-to-https`) и www→без www. Проверено с боя: заголовки на
> главной, 301 на всех трёх вариантах адреса, в консоли главной, контактов и uz-статьи
> нарушений CSP нет. Дальше по плану: через 1–2 дня без нарушений переименовать заголовок в
> `Content-Security-Policy`, через неделю поднять `stsSeconds` до 31536000. Brotli (§2) не
> включён — нужна версия Traefik ≥ 3.1, из панели она не видна; проверьте в Servers → Proxy.

## 1. Заголовки безопасности (находка №1, критично)

Сейчас на `https://gps24.uz/` **нет ни одного** security-заголовка: CSP, HSTS,
X-Frame-Options, X-Content-Type-Options, Referrer-Policy отсутствуют
(они появляются только на SSR-ответах, например на 308-редиректах).

### Заголовки живут в двух местах — и это не дублирование

| Где                   | Что именно                                                 | Почему именно там                                                                                                          |
| --------------------- | ---------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| В разметке (`meta`)   | только `object-src`, `base-uri`, `form-action`             | Тег `meta` действует на любой странице независимо от настроек сервера. Уже стоит в коде: `src/layouts/Layout.astro`.       |
| На прокси (заголовок) | полная политика, HSTS, остальные заголовки                 | Заранее собранные страницы отдаёт статик-хендлер **в обход `src/middleware.ts`** — приложение их заголовками не снабжает.  |
| В приложении          | та же полная политика на SSR-ответах (`src/middleware.ts`) | Страховка для того, что рисуется на лету: API, перехватчик старых адресов. На собранных страницах этот код не выполняется. |

Безопасную часть специально держим в разметке: эти три правила не зависят от
содержимого страницы и ничего не ломают, поэтому действуют даже до того, как
прокси будет настроен. Остальное тегом `meta` задавать нельзя: `frame-ancestors`
он не поддерживает, а запрет скриптов в разметке ломает страницу целиком.

### Labels для Traefik

В Coolify: приложение → **Advanced → Custom Traefik Labels** (или
`docker-compose` labels, если деплой через compose). Добавить:

```yaml
# --- middleware с заголовками ---
# HSTS: НАЧИНАТЬ С СУТОК, не с года — см. «Про HSTS» ниже
traefik.http.middlewares.gps24-sec.headers.stsSeconds=86400
traefik.http.middlewares.gps24-sec.headers.contentTypeNosniff=true
traefik.http.middlewares.gps24-sec.headers.customFrameOptionsValue=SAMEORIGIN
traefik.http.middlewares.gps24-sec.headers.referrerPolicy=strict-origin-when-cross-origin
traefik.http.middlewares.gps24-sec.headers.customResponseHeaders.Permissions-Policy=camera=(), microphone=(), geolocation=(), interest-cohort=()
# CSP: СНАЧАЛА ТОЛЬКО В РЕЖИМЕ ОТЧЁТА — см. «Про CSP» ниже
traefik.http.middlewares.gps24-sec.headers.customResponseHeaders.Content-Security-Policy-Report-Only=default-src 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; img-src 'self' data: https:; media-src 'self' data: https:; font-src 'self' data: https://fonts.gstatic.com; connect-src 'self' https: wss:; frame-src 'self' https://www.google.com; worker-src 'self' blob:; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'self'; upgrade-insecure-requests

# --- подключить middleware к роутеру приложения ---
# ВАЖНО: имя роутера Coolify генерирует сам — посмотреть в Traefik dashboard
# или в labels, которые Coolify уже проставил (обычно http-<uuid> / https-<uuid>).
traefik.http.routers.<ИМЯ_РОУТЕРА>.middlewares=gps24-sec@docker
```

### Про HSTS: начинать с суток, а не с года

`stsSeconds=31536000` — это обещание браузеру: «год не обращайся ко мне по
HTTP». Обещание нельзя отозвать: браузер, который его один раз получил, будет
держаться его год, даже если сертификат испортится или сайт придётся срочно
отдать по HTTP. Сайт работает и принимает заявки, поэтому:

1. Поставить `stsSeconds=86400` (сутки).
2. Через неделю, убедившись, что сертификат продлевается и HTTPS не падает,
   поднять до `31536000`.

`stsIncludeSubdomains` **не включать**: у домена есть сторонние поддомены на
Wialon (`m.`, `tas.`, `uz.`, `geo.`, `gpstech.`), которые мы контролируем не
полностью. Директива заставит браузеры требовать HTTPS от всех поддоменов —
при проблемах с сертификатом любой из них станет недоступен. Включать только
после проверки всех поддоменов.

### Про CSP: сначала отчёты, принуждение потом

Политика выше намеренно поставлена заголовком `Content-Security-Policy-Report-Only`:
в этом режиме браузер ничего не блокирует, но сообщает о том, что заблокировал
бы. **Сайт боевой, на нём заявки** — ошибка в политике означает не замечание в
консоли, а неработающую форму или пустую страницу у части посетителей.

Порядок: 1-2 дня в режиме отчёта → проверить, что ничего не ломается (в
браузере: консоль без сообщений `Content-Security-Policy`) → переименовать
заголовок в `Content-Security-Policy`.

Что учтено в политике:

- `'unsafe-eval'` отсутствует — в коде он не нужен;
- `frame-src https://www.google.com` — встроенная карта на странице контактов
  (`src/components/templates/ContactsTemplate.astro`). Без этого правила на
  месте карты будет пустая рамка;
- `worker-src 'self' blob:` — Partytown уносит счётчики в отдельный поток и
  регистрирует для этого свой обработчик; без правила перестанет считаться
  статистика;
- `'unsafe-inline'` пока необходим: в шаблонах много встроенных скриптов и
  встроенных стилей Astro. Убирается только вместе с подсчётом отпечатков
  каждого скрипта — в сестринском проекте gps.az это сделано сборочным
  скриптом, но там сайт ещё не открыт для посетителей, и ошибка стоит дешевле.

---

## 2. Приоритет brotli над gzip (находка №7, критично)

Brotli на сервере работает, но при браузерном `Accept-Encoding: gzip, deflate, br, zstd`
Traefik выбирает gzip: главная уезжает **46,5 КБ вместо 38,4 КБ** (−17% на всех
текстовых ответах).

```yaml
traefik.http.middlewares.gps24-compress.compress=true
traefik.http.middlewares.gps24-compress.compress.encodings=br,zstd,gzip
```

Требуется **Traefik v3.1+** (параметр `compress.encodings`). Проверить версию:
`docker exec <traefik> traefik version`. На более старых версиях порядок кодеков
не настраивается — тогда вариант: пережимать статику при сборке и отдавать
`.br` напрямую.

Подключить вместе с заголовками:

```yaml
traefik.http.routers.<ИМЯ_РОУТЕРА>.middlewares=gps24-sec@docker,gps24-compress@docker
```

Проверка после применения:

```bash
curl -sI -H 'Accept-Encoding: gzip, deflate, br, zstd' https://gps24.uz/ | grep -i content-encoding
# ожидаем: content-encoding: br
```

---

## 3. Редирект www: 307 → 301 (находка №17)

Сейчас `https://www.gps24.uz/` → **307 Temporary Redirect**. Для SEO нужен
постоянный 301, иначе Google не переклеивает сигналы на основной домен.
Редирект в `src/middleware.ts` до статики не доходит — переносим в Traefik:

```yaml
traefik.http.middlewares.gps24-www.redirectregex.regex=^https?://www\.gps24\.uz/(.*)
traefik.http.middlewares.gps24-www.redirectregex.replacement=https://gps24.uz/${1}
traefik.http.middlewares.gps24-www.redirectregex.permanent=true
```

Добавить `gps24-www@docker` в список middlewares роутера (первым в цепочке).

Проверка: `curl -sI https://www.gps24.uz/ | head -1` → `HTTP/2 301`.

---

## 4. Поддомены Wialon перехватывают брендовый трафик (находка №2, критично)

За 16 месяцев логин-страницы поддоменов собрали **1 179+ кликов** из поиска, из-за
чего основной домен по запросу «gps24» стоит на позиции **13,4** (конкурируют
5 URL одного бренда).

| Поддомен           | Клики | Показы | Что это                             | Управляем?             |
| ------------------ | ----- | ------ | ----------------------------------- | ---------------------- |
| `m.gps24.uz`       | 639   | 8 698  | Wialon Hosting, `Server: openresty` | через прокси перед ним |
| `tas.gps24.uz`     | 425   | 3 796  | **Wialon Local** (свой сервер)      | да                     |
| `uz.gps24.uz`      | 74    | —      | Wialon-логин                        | вероятно               |
| `geo.gps24.uz`     | 41    | —      | Wialon-логин                        | вероятно               |
| `gpstech.gps24.uz` | —     | —      | отдаёт 200 с пустым телом           | да                     |

### Что сделать

1. **`X-Robots-Tag: noindex` HTTP-заголовком** на всех логин-поддоменах — это
   работает без правки HTML (важно для Wialon Hosting, где страницу не
   отредактировать). На OpenResty/nginx перед `m.gps24.uz`:

   ```nginx
   add_header X-Robots-Tag "noindex, nofollow" always;
   ```

   Если поддомены заведены в том же Coolify/Traefik — то же middleware'ом:

   ```yaml
   traefik.http.middlewares.wialon-noindex.headers.customResponseHeaders.X-Robots-Tag=noindex, nofollow
   ```

   Пользователи заходят в систему по закладке или ссылке с сайта, а не из
   поиска — терять нечего, а брендовая выдача консолидируется на `gps24.uz`.

2. **Починить битый мета-тег на `tas.gps24.uz`**: сейчас в HTML
   `<meta name="robots" content="GPS TASHKENT">` — кто-то вписал в атрибут
   `robots` название вместо директив. Заменить на `noindex, nofollow`
   (Wialon Local — свой сервер, шаблон доступен).

3. **`m.gps24.uz` отвечает `400 Bad Request` на HEAD-запросы** (GET работает).
   Часть краулеров и мониторингов увидит ошибку. Починить обработку HEAD на
   OpenResty.

4. **`gpstech.gps24.uz`** отдаёт 200 с пустым телом — закрыть, либо отдавать
   410/404, либо снять DNS-запись.

5. **На главной `gps24.uz` — заметная кнопка «Вход в систему»** на
   `m.gps24.uz`, чтобы навигационный интент («войти в gps24») приземлялся на
   основной домен, а не на поддомен из выдачи.

---

## 5. Кэш HTML: stale-while-revalidate (находка №26, желательно)

HTML сейчас: `Cache-Control: public, max-age=0` + ETag/Last-Modified — корректно,
но каждый повторный переход ждёт ревалидации. Ускорить повторные визиты:

```yaml
traefik.http.middlewares.gps24-htmlcache.headers.customResponseHeaders.Cache-Control=public, max-age=0, stale-while-revalidate=60
```

Статика `/_astro/*` уже отдаётся с `max-age=31536000, immutable` — не менять.

---

## 6. После правок по аудиту 2026-10-09 (в коде уже сделано, на сервере — подключить)

1. **Проверка здоровья** — `GET /api/health/` отвечает `200 {"status":"ok"}` при настроенном
   Telegram и `503 {"status":"degraded"}` без токена/чата. Dockerfile уже проверяет этот адрес;
   в Coolify укажите его же как health check, чтобы контейнер без токена не считался здоровым.
2. **Недоставленные заявки** — при любом отказе Telegram (таймаут 8 с, 5xx, 401, исчерпанный
   лимит) заявка пишется в `./data/undelivered-leads.jsonl` (переменная `LEADS_FALLBACK_FILE`)
   и в журнал с маркером `[LEAD NOT DELIVERED]`. Подключите том на `/app/data`, иначе файл
   пропадёт при перезапуске контейнера; журнал Coolify — страховка. Раз в день стоит
   проверять: `grep -c "LEAD NOT DELIVERED"` в журнале должно быть 0.
3. **`/_image`** — в приложении заглушка отдаёт 404; для надёжности добавьте правило на
   Traefik: `PathPrefix(`/\_image`)` → 404 (или rate limit), чтобы запросы не доходили до Node.
4. **Тело запроса** — приложение отвечает 413 на тело больше 16 КБ; на Traefik можно
   продублировать: `traefik.http.middlewares.gps24-body.buffering.maxRequestBodyBytes=16384`.
5. **Образ** — `node:22-alpine`, без dev-зависимостей; при первом деплое убедитесь, что
   сборка в Coolify прошла с новым базовым образом (sharp собирается под Alpine, как раньше).

---

## Порядок применения и проверка

1. Traefik-labels: заголовки (§1, CSP в режиме отчёта и HSTS на сутки) +
   сжатие (§2) + www-301 (§3) — один деплой.
2. Проверить:

   ```bash
   curl -sI https://gps24.uz/ | grep -iE 'strict-transport|content-security|x-frame|x-content-type|referrer'
   curl -sI -H 'Accept-Encoding: br,gzip' https://gps24.uz/ | grep -i content-encoding
   curl -sI https://www.gps24.uz/ | head -1
   ```

   Отдельно открыть в браузере главную, страницу контактов (карта) и
   отправить тестовую заявку — в консоли не должно быть сообщений
   `Content-Security-Policy`.

3. Через 1-2 дня без сообщений — переименовать заголовок CSP из
   `Content-Security-Policy-Report-Only` в `Content-Security-Policy`.
4. Через неделю устойчивого HTTPS — поднять `stsSeconds` с `86400` до
   `31536000`.
5. Поддомены (§4) — отдельно, силами администратора Wialon.
6. Через 2-4 недели проверить в Search Console: позиция по запросу «gps24»
   (была 13,4) и исчезновение поддоменов из отчёта «Страницы».
