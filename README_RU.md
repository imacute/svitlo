# Svitlo v0.2 — PWA + API starter

## Уже есть
- Интерфейс PWA для iPhone.
- Выбор очереди для Черкасс.
- Сохранение настроек, адаптивная тема.
- Явное состояние подключения API.
- Кнопка проверки сервера.
- Service Worker и офлайн-кэш оболочки.
- Cloudflare Worker starter с `/api/health` и `/api/status`.

## Пока не реализовано
- Автоматический парсинг/получение графика Черкасиобленерго.
- Фактическое определение наличия электричества.
- Web Push и отправка уведомлений.
- Виджет WidgetKit.

## Публикация PWA
1. Создай GitHub-репозиторий `svitlo`.
2. Загрузи файлы из корня архива в репозиторий.
3. В GitHub Pages выбери ветку `main`, каталог `/root`.
4. Открой опубликованный HTTPS URL в Safari.
5. Поделиться → На экран Домой.

## Развёртывание API
1. В Cloudflare Dashboard создай Worker `svitlo-api`.
2. Вставь `worker/index.js`, нажми Deploy.
3. Проверь `https://<worker-url>/api/health`.
4. В `config.js` укажи Worker URL в `apiBase`.
5. Заново опубликуй сайт.

`/api/status` пока намеренно отвечает 503 `source_not_integrated`. Это защита от ложных данных, а не ошибка интерфейса.

## Источники
Официальный поиск: https://www.cherkasyoblenergo.com/off
Перечни очередей: https://www.cherkasyoblenergo.com/static/perelik-gpv
Официальные пояснения: https://www.cherkasyoblenergo.com/faq
