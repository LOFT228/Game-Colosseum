// server.js
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import bodyParser from 'body-parser';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: '*', // Дозволяємо запити з будь-якого джерела
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(bodyParser.json());

// Тимчасове сховище для зберігання даних в пам'яті (щоб не залежати від MongoDB)
const inMemoryLeaderboard = [];

// Спробуй підключитися до MongoDB, але якщо не вийде, використовуй in-memory даних
let useMongoDb = false;
let Leaderboard;

try {
  // MongoDB connection
  mongoose.connect('mongodb://localhost:27017/monadgames', { 
    useNewUrlParser: true, 
    useUnifiedTopology: true,
    serverSelectionTimeoutMS: 5000 // Зменшуємо час очікування підключення
  })
    .then(() => {
      console.log('MongoDB успішно підключено');
      useMongoDb = true;
      
      // Define a schema and model
      const leaderboardSchema = new mongoose.Schema({
        walletAddress: { type: String, required: true, unique: true },
        totalScore: { type: Number, default: 0 },
        gameScores: {
          type: Map,
          of: Number,
          default: {}
        }
      });

      Leaderboard = mongoose.model('Leaderboard', leaderboardSchema);
    })
    .catch(err => {
      console.error('Помилка підключення до MongoDB:', err);
      console.log('Використовуємо in-memory зберігання даних');
    });
} catch (error) {
  console.error('Помилка при спробі підключення до MongoDB:', error);
  console.log('Використовуємо in-memory зберігання даних');
}

// API routes
app.get('/api/leaderboard', async (req, res) => {
  try {
    let leaderboard = [];
    
    if (useMongoDb && Leaderboard) {
      leaderboard = await Leaderboard.find().sort({ totalScore: -1 }).limit(100);
    } else {
      // Використовуємо in-memory дані
      leaderboard = [...inMemoryLeaderboard].sort((a, b) => b.totalScore - a.totalScore).slice(0, 100);
    }
    
    res.json(leaderboard);
  } catch (error) {
    console.error('Помилка при отриманні таблиці лідерів:', error);
    res.status(500).json({ error: 'Failed to fetch leaderboard' });
  }
});

app.post('/api/leaderboard', async (req, res) => {
  try {
    const { walletAddress, score, game } = req.body;

    if (!walletAddress || typeof score !== 'number' || !game) {
      return res.status(400).json({ error: 'Invalid data' });
    }

    console.log(`Отримано дані: wallet=${walletAddress}, score=${score}, game=${game}`);

    if (useMongoDb && Leaderboard) {
      // Використовуємо MongoDB
      // Знаходимо поточний запис гравця
      let player = await Leaderboard.findOne({ walletAddress });

      if (!player) {
        // Якщо гравець не існує, створюємо новий запис
        player = new Leaderboard({ 
          walletAddress, 
          totalScore: score,
          gameScores: { [game]: score }
        });
      } else {
        // Отримуємо поточний рахунок для гри або 0, якщо його немає
        const currentGameScore = player.gameScores.get(game) || 0;
        
        // Оновлюємо загальний рахунок, тільки якщо новий рахунок більший
        if (score > currentGameScore) {
          player.totalScore = player.totalScore - currentGameScore + score;
          player.gameScores.set(game, score);
        }
      }

      await player.save();
      res.json(player);
    } else {
      // Використовуємо in-memory зберігання
      let playerIndex = inMemoryLeaderboard.findIndex(p => p.walletAddress === walletAddress);
      
      if (playerIndex === -1) {
        // Гравець не існує, додаємо його
        const newPlayer = {
          walletAddress,
          totalScore: score,
          gameScores: { [game]: score }
        };
        inMemoryLeaderboard.push(newPlayer);
        res.json(newPlayer);
      } else {
        // Гравець існує, оновлюємо його
        const player = inMemoryLeaderboard[playerIndex];
        const currentGameScore = player.gameScores[game] || 0;
        
        if (score > currentGameScore) {
          player.totalScore = player.totalScore - currentGameScore + score;
          player.gameScores[game] = score;
        }
        
        res.json(player);
      }
    }
  } catch (error) {
    console.error('Помилка при оновленні таблиці лідерів:', error);
    res.status(500).json({ error: 'Failed to update leaderboard' });
  }
});

// Додаємо маршрут для отримання списку доступних ігор
app.get('/api/games', async (req, res) => {
  try {
    // Поки що тільки гра 2048
    const games = [
      { id: '2048', name: '2048 Game' }
      // Інші ігри будуть додані пізніше
    ];
    res.json(games);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch games' });
  }
});

// Serve static files from the React app
app.use(express.static(path.join(__dirname, 'dist')));

// The "catchall" handler: for any request that doesn't
// match one above, send back React's index.html file.
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});