# Інструкція для деплою на Vercel

## Крок 1: Підготовка проекту

1. Переконайтеся, що проект зібраний без помилок:
   ```bash
   npm run build
   ```

2. Перевірте, що файл `vercel.json` існує і правильно налаштований.

## Крок 2: Налаштування Vercel

### Варіант A: Через Vercel Dashboard

1. Зайдіть на [vercel.com](https://vercel.com) і увійдіть через GitHub/GitLab/Bitbucket
2. Натисніть "Add New Project"
3. Імпортуйте репозиторій з проектом
4. Vercel автоматично визначить налаштування з `vercel.json`

### Варіант B: Через Vercel CLI

1. Встановіть Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Увійдіть в Vercel:
   ```bash
   vercel login
   ```

3. Деплой проекту:
   ```bash
   cd GameColosseum
   vercel
   ```

4. Для продакшену:
   ```bash
   vercel --prod
   ```

## Крок 3: Налаштування Environment Variables

**ВАЖЛИВО!** Потрібно додати змінну оточення в Vercel:

1. Зайдіть в налаштування проекту на Vercel
2. Перейдіть в розділ "Environment Variables"
3. Додайте змінну:
   - **Name**: `VITE_SOLANA_RPC_URL`
   - **Value**: `https://spring-intensive-friday.solana-mainnet.quiknode.pro/6855eaf7a5f5fb86258fd3848b9d83800cc521a5/`
   - **Environment**: Production, Preview, Development (всі)

### Рекомендовані RPC провайдери для mainnet:

- **QuickNode**: https://quicknode.com
- **Alchemy**: https://www.alchemy.com
- **Helius**: https://www.helius.dev
- **Triton**: https://triton.one

**Примітка**: Безкоштовний endpoint `https://api.mainnet-beta.solana.com` може бути повільним. Для продакшену рекомендовано використовувати платний RPC.

## Крок 4: Перевірка деплою

1. Після деплою перевірте, що сайт відкривається
2. Перевірте підключення до Solana mainnet через консоль браузера
3. Протестуйте підключення гаманця
4. Протестуйте оплату гри (переконайтеся, що використовуються реальні SOL!)

## Важливі зауваження

⚠️ **УВАГА**: На mainnet використовуються реальні SOL. Переконайтеся, що:
- Користувачі розуміють, що платять реальні гроші
- Всі транзакції правильно налаштовані
- Ви маєте достатньо SOL для тестування

## Структура проекту для Vercel

```
GameColosseum/
├── vercel.json          # Конфігурація Vercel
├── dist/                # Зібраний проект (генерується автоматично)
├── src/
├── package.json
└── vite.config.ts
```

## Troubleshooting

### Проблема: Environment variables не працюють
**Рішення**: Переконайтеся, що змінні додані для всіх середовищ (Production, Preview, Development) і перезбудуйте проект.

### Проблема: Сайт не відкривається
**Рішення**: Перевірте `vercel.json` і переконайтеся, що `outputDirectory` вказує на `dist`.

### Проблема: Помилки з Solana RPC
**Рішення**: Перевірте, що `VITE_SOLANA_RPC_URL` правильно налаштований і RPC endpoint доступний.

