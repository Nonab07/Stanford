# STANFORD · Заявки в Telegram через Vercel

Сайт (HTML/CSS/JS) и серверная функция `api/lead.js` размещаются в одном проекте Vercel. Обе формы передают имя, телефон, курс, источник заявки и комментарий (если есть) в личный чат администратора с ботом. Дизайн сайта не изменён.

## 1. Подключить Telegram

1. Создайте отдельного бота через [@BotFather](https://t.me/BotFather) командой /newbot. Сохраните токен в тайне.
2. Распакуйте архив. В терминале Mac перейдите в папку Stanford-Vercel (там, где package.json). Установите Node.js 24 LTS, если Node.js отсутствует.
3. Выполните `node setup.mjs`. Введите токен в скрытое поле терминала. Скрипт покажет одноразовую ссылку для подтверждения получателя.
4. Откройте ссылку с аккаунта @stanford_admin1, нажмите Start и нажмите Enter в терминале. Скрипт выведет числовой TELEGRAM_CHAT_ID только после проверки аккаунта и кода. Сохраните ID. Используйте нового бота без webhook и без другого обработчика getUpdates.

## 2. Разместить сайт на Vercel

Перед публичным запуском проверьте контактные данные и право на публикацию имён и оценок выпускников. SEO настроено для https://www.stanfordbekobod.uz/. После Deploy отправьте https://www.stanfordbekobod.uz/sitemap.xml в Google Search Console. Для коммерческого сайта учебного центра проверьте условия тарифа Vercel; план Pro предназначен для бизнеса.

### Вариант A — через GitHub (рекомендуется)

1. Загрузите **содержимое всей папки** Stanford-Vercel в свой репозиторий GitHub (не только public).
2. Откройте https://vercel.com/new, импортируйте репозиторий.
3. Framework Preset: Other. Root Directory: папка с vercel.json. Выходная папка public и конфигурация API уже заданы в vercel.json.
4. В Environment Variables добавьте две переменные для Production:
   - TELEGRAM_BOT_TOKEN — токен от BotFather;
   - TELEGRAM_CHAT_ID — числовой ID, полученный в первом разделе.
5. Нажмите Deploy. Vercel выдаст адрес вида имя-проекта.vercel.app. Собственный домен не нужен.

### Вариант B — через терминал, без GitHub

В корне распакованной папки выполните:

```sh
npx vercel login
npx vercel link
npx vercel env add TELEGRAM_BOT_TOKEN production
npx vercel env add TELEGRAM_CHAT_ID production
npx vercel --prod
```

Вводите значения только в приглашениях CLI. Не передавайте токен аргументом командной строки. Если меняете переменные через Settings → Environment Variables после публикации, выполните Redeploy.

## 3. Проверить и защитить от спама

- В настройках проекта Vercel откройте Firewall → Configure. Добавьте правило Rate Limit API Requests (или создайте custom rule с условием Request Path equals /api/lead и методом POST, ключ IP, порог 5 запросов за 60 секунд, действие Rate Limit с блокировкой). Сохраните и опубликуйте правило. Счётчики могут быть раздельными по регионам.
- Проверьте обе формы на опубликованном HTTPS-адресе со своим номером. Сообщение об успехе появляется только после подтверждения от Telegram. Не отправляйте реальные заявки в тестовый бот.
- В `api/lead.js` также есть ограничение частоты в памяти каждого экземпляра функции, но оно не является общим между экземплярами и сбрасывается при перезапуске. Firewall требуется для устойчивой защиты. Origin проверяется для запросов браузера, но не заменяет антиспам.
- `npm test` выполняет локальные тесты с имитацией Telegram. Реальный токен и развёртывание не проверялись.
- Открытый с диска index.html не отправляет заявки. Для разработки используйте Vercel CLI (`npx vercel dev`), задав переменные для Development. Шаблон .env.example не содержит секретов; реальные .env и .env.local исключены из Git и загрузки. В production используйте Environment Variables Vercel.
- Данные заявки передаются в Telegram, не сохраняются в базе и не выводятся приложением в журналы. При ошибке введённые данные остаются в форме. При таймауте проверьте чат перед повторной отправкой. Очереди и резервного хранения нет.
- При смене администратора получите новый ID и обновите переменную. При утечке токена перевыпустите его в BotFather.

Документация: https://vercel.com/docs/functions/functions-api-reference , https://vercel.com/docs/environment-variables/managing-environment-variables , https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting .
