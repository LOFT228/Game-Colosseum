# 🚀 Інструкція для деплою GameColosseum

## Крок 1: Завантаження на GitHub

### 1.1. Створення репозиторію на GitHub

1. Зайдіть на [github.com](https://github.com) і увійдіть в свій акаунт
2. Натисніть кнопку **"+"** в правому верхньому куті → **"New repository"**
3. Заповніть форму:
   - **Repository name**: `gamecolosseum` (або інша назва)
   - **Description**: "Gaming platform on Solana blockchain"
   - **Visibility**: Public (або Private, якщо хочете)
   - **НЕ** ставлять галочки на "Add a README file", "Add .gitignore", "Choose a license"
4. Натисніть **"Create repository"**

### 1.2. Ініціалізація Git в проекті

Відкрийте термінал в папці проекту (`GameColosseum`) і виконайте:

```bash
# Перевірте, що ви в правильній папці
cd GameColosseum

# Ініціалізуйте Git (якщо ще не зроблено)
git init

# Додайте всі файли
git add .

# Створіть перший коміт
git commit -m "Initial commit: GameColosseum - Solana gaming platform"

# Додайте remote репозиторій (замініть YOUR_USERNAME на ваш GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/gamecolosseum.git

# Завантажте код на GitHub
git branch -M main
git push -u origin main
```

**Якщо GitHub просить авторизацію:**
- Використайте Personal Access Token замість пароля
- Або налаштуйте SSH ключі

### 1.3. Перевірка

Перевірте на GitHub, що всі файли завантажені. **НЕ повинно бути:**
- ❌ `node_modules/`
- ❌ `.env`
- ❌ `dist/`
- ❌ `.vscode/`
- ❌ `package-lock.json`

## Крок 2: Деплой на Vercel

### 2.1. Підготовка

1. Переконайтеся, що проект збирається без помилок:
   ```bash
   cd GameColosseum
   npm install
   npm run build
   ```

2. Якщо є помилки - виправте їх перед деплоєм!

### 2.2. Деплой через Vercel Dashboard

1. Зайдіть на [vercel.com](https://vercel.com)
2. Увійдіть через GitHub (рекомендовано)
3. Натисніть **"Add New Project"**
4. Виберіть репозиторій `gamecolosseum`
5. Vercel автоматично визначить налаштування з `vercel.json`

### 2.3. Налаштування Environment Variables

**ВАЖЛИВО!** Після створення проекту:

1. Перейдіть в **Settings** → **Environment Variables**
2. Додайте змінну:
   - **Name**: `VITE_SOLANA_RPC_URL`
   - **Value**: `https://spring-intensive-friday.solana-mainnet.quiknode.pro/6855eaf7a5f5fb86258fd3848b9d83800cc521a5/`
   - **Environment**: Production, Preview, Development (всі три!)
3. Натисніть **"Save"**
4. Перейдіть в **Deployments** і натисніть **"Redeploy"** на останньому деплої

### 2.4. Перевірка деплою

1. Після деплою перевірте, що сайт відкривається
2. Перевірте консоль браузера (F12) - не повинно бути помилок
3. Протестуйте підключення гаманця
4. Протестуйте гру 2048

## Крок 3: Налаштування домену

### 3.1. Додавання кастомного домену

1. В Vercel Dashboard перейдіть в **Settings** → **Domains**
2. Введіть ваш домен (наприклад: `gamecolosseum.com`)
3. Дотримуйтесь інструкцій Vercel для налаштування DNS

### 3.2. Налаштування DNS

Для вашого домену потрібно додати DNS записи:

**Варіант A: CNAME запис (рекомендовано)**
```
Type: CNAME
Name: @ (або www)
Value: cname.vercel-dns.com
```

**Варіант B: A записи**
```
Type: A
Name: @
Value: 76.76.21.21
```

Детальні інструкції будуть показані в Vercel Dashboard.

## Крок 4: Фінальна перевірка

✅ Проект завантажений на GitHub  
✅ Проект задеплоєний на Vercel  
✅ Environment Variables налаштовані  
✅ Сайт працює без помилок  
✅ Домен налаштований (якщо потрібно)  

## Troubleshooting

### Помилка: "Build failed"
- Перевірте, що `npm run build` працює локально
- Перевірте логи в Vercel Dashboard

### Помилка: "Environment variable not found"
- Переконайтеся, що `VITE_SOLANA_RPC_URL` додано для всіх середовищ
- Перезбудуйте проект після додавання змінної

### Помилка: "404 on routes"
- Переконайтеся, що `vercel.json` містить правильні rewrites
- Перевірте, що `outputDirectory` вказує на `dist`

### Сайт не відкривається
- Перевірте DNS налаштування
- Зачекайте 5-10 хвилин після зміни DNS (може бути затримка)

## Важливі зауваження

⚠️ **УВАГА**: На mainnet використовуються реальні SOL. Переконайтеся, що:
- Користувачі розуміють, що платять реальні гроші
- Всі транзакції правильно налаштовані
- Ви маєте достатньо SOL для тестування

## Підтримка

Якщо виникли проблеми:
1. Перевірте логи в Vercel Dashboard
2. Перевірте консоль браузера (F12)
3. Переконайтеся, що всі Environment Variables налаштовані

