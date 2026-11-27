const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Quantex Server Chal Raha Hai!');
});

app.get('/api/balance', (req, res) => {
  res.json({ balance: 1000, coins: 500 });
});

app.post('/api/login', (req, res) => {
  res.json({ success: true, message: 'Login Ho Gaya' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Server chal gaya PORT ' + PORT));
