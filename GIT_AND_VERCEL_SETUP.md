# 📋 Швидка інструкція: Git → Vercel

## ✅ Перевірка перед початком

1. Переконайтеся, що проект збирається:
   ```bash
   cd GameColosseum
   npm run build
   ```
   Якщо є помилки - виправте їх!

2. Перевірте `.gitignore` - він має містити:
   - `node_modules/`
   - `.env`
   - `dist/`
   - `package-lock.json`
   - `.vscode/`

---

## 🐙 КРОК 1: Завантаження на GitHub

### 1. Створіть репозиторій на GitHub

1. Зайдіть на [github.com](https://github.com) → увійдіть
2. Натисніть **"+"** → **"New repository"**
3. Назва: `gamecolosseum` (або інша)
4. **НЕ** ставлять галочки на README, .gitignore, license
5. Натисніть **"Create repository"**

### 2. Завантажте код

Відкрийте термінал в папці `GameColosseum`:

```bash
# Перевірте, що ви в правильній папці
pwd  # має показати шлях до GameColosseum

# Ініціалізуйте Git (якщо ще не зроблено)
git init

# Перевірте статус
git status

# Додайте всі файли
git add .

# Створіть коміт
git commit -m "Initial commit: GameColosseum platform"

# Додайте remote (замініть YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/gamecolosseum.git

# Завантажте на GitHub
git branch -M main
git push -u origin main
```

**Якщо GitHub просить пароль:**
- Використайте **Personal Access Token** (не пароль!)
- Або налаштуйте SSH ключі

### 3. Перевірка

Зайдіть на GitHub і перевірте:
- ✅ Всі файли завантажені
- ❌ НЕ має бути: `node_modules/`, `.env`, `dist/`, `package-lock.json`

---

## 🚀 КРОК 2: Деплой на Vercel

### 1. Створіть проект на Vercel

1. Зайдіть на [vercel.com](https://vercel.com)
2. Увійдіть через **GitHub** (рекомендовано)
3. Натисніть **"Add New Project"**
4. Виберіть репозиторій `gamecolosseum`
5. Vercel автоматично визначить налаштування
6. Натисніть **"Deploy"**

### 2. Налаштуйте Environment Variables

**ПІСЛЯ** створення проекту:

1. Перейдіть в **Settings** → **Environment Variables**
2. Додайте:
   ```
   Name: VITE_SOLANA_RPC_URL
   Value: https://spring-intensive-friday.solana-mainnet.quiknode.pro/6855eaf7a5f5fb86258fd3848b9d83800cc521a5/
   Environment: Production, Preview, Development (всі три!)
   ```
3. Натисніть **"Save"**
4. Перейдіть в **Deployments** → натисніть **"Redeploy"** на останньому деплої

### 3. Перевірка

1. Відкрийте сайт (URL буде показано в Vercel)
2. Натисніть F12 → Console - не повинно бути помилок
3. Протестуйте підключення гаманця
4. Протестуйте гру 2048

---

## 🌐 КРОК 3: Налаштування домену

### 1. Додайте домен в Vercel

1. В Vercel Dashboard → **Settings** → **Domains**
2. Введіть ваш домен (наприклад: `gamecolosseum.com`)
3. Дотримуйтесь інструкцій Vercel

### 2. Налаштуйте DNS

У вашому DNS провайдера додайте:

**Варіант A: CNAME (рекомендовано)**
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

Детальні інструкції будуть в Vercel Dashboard.

---

## ✅ Фінальна перевірка

- [ ] Проект завантажений на GitHub
- [ ] Проект задеплоєний на Vercel
- [ ] Environment Variables налаштовані
- [ ] Сайт працює без помилок
- [ ] Домен налаштований (якщо потрібно)

---

## 🆘 Troubleshooting

### Помилка при `git push`
- Перевірте, що ви увійшли в GitHub
- Використайте Personal Access Token замість пароля

### Build failed на Vercel
- Перевірте, що `npm run build` працює локально
- Перевірте логи в Vercel Dashboard

### Environment variable не працює
- Переконайтеся, що додано для всіх середовищ (Production, Preview, Development)
- Перезбудуйте проект після додавання

### 404 на routes
- Перевірте `vercel.json` - має містити rewrites
- Переконайтеся, що `outputDirectory` = `dist`

---

## 📝 Важливо

⚠️ **На mainnet використовуються реальні SOL!**
- Переконайтеся, що користувачі розуміють це
- Протестуйте все перед публікацією

🎯 **Проект готовий до показу!**
- Всі "нубські" файли в `.gitignore`
- Код виглядає професійно
- README оновлений

