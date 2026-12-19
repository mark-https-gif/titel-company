# TITEL — сайт студии

Отдельный статический сайт компании: логотип, описание студии, направления,
разработки и экосистема EFE, контакты. Игра Escape From Eric живёт на отдельном
сайте — `https://titel-site.pages.dev/`.

## Структура

- `index.html` — единственная страница (лендинг).
- `styles.css` — тёмная тема в цветах логотипа TITEL (электрический зелёный).
- `script.js` — мобильное меню, появление блоков, подстановка ссылок на сайт игры.
- `img/` — `titel.png`, `titel-logo.png`, обложки игры.
- `favicon.ico`, `icon-192.png`, `apple-touch-icon.png`.
- `wrangler.toml` — конфиг Cloudflare Pages (проект `titel-company`).
- `.assetsignore` — что не загружать на хостинг (`.git`, README, конфиги).

## Ссылки на сайт игры

Все ссылки на игру помечены атрибутом `data-game="..."` (например,
`data-game="beta.html"`). Базовый адрес задан в `script.js`:

```js
var CONFIG = { gameSite: 'https://titel-site.pages.dev/' };
```

Если сайт игры переедет на другой домен — поменять здесь одну строку.
Локально (file:// или localhost) ссылки автоматически ведут на `../EfeGameSite/`.

## Локальный просмотр

```powershell
python -m http.server 8080 --directory C:\Projects\TitelCompanySite
```

Открыть `http://localhost:8080/`.

## Деплой (Cloudflare Pages)

Проект: `titel-company` → `https://titel-company.pages.dev`.

Вариант 1 (прямая загрузка через Wrangler, нужен вход Cloudflare):

```powershell
cd C:\Projects\TitelCompanySite
powershell -ExecutionPolicy Bypass -File .\deploy.ps1
```

или вручную:

```powershell
cmd /c "npx --yes wrangler pages deploy . --project-name=titel-company --branch=main"
```

Первый запуск потребует авторизации (`cmd /c "npx wrangler login"`) или
переменных `CLOUDFLARE_API_TOKEN` / `CLOUDFLARE_ACCOUNT_ID`.

Вариант 2 (Git-интеграция): создать репозиторий GitHub `titel-company`, запушить
эту папку и в Cloudflare Dashboard → Workers & Pages → Create → Pages →
Connect to Git выбрать репозиторий. Build command пустой, output directory `/`.

Функций и переменных окружения сайту не требуется.
