import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import axios from 'axios';

const app = express();
const SUNO_BASE_URL = 'https://api.sunoapi.org/api/v1';
const PORT = process.env.PORT || 4000;

app.use(cors({ origin: '*' }));
app.use(express.json());
app.use(morgan('dev'));

function sunoHeaders() {
  const apiKey = process.env.SUNO_API_KEY;
  if (!apiKey) {
    throw new Error('Missing SUNO_API_KEY');
  }

  return { Authorization: `Bearer ${apiKey}` };
}

app.post('/api/suno/generate', async (req, res) => {
  try {
    const response = await axios.post(`${SUNO_BASE_URL}/generate`, req.body, {
      headers: sunoHeaders()
    });
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create generation', details: error.message });
  }
});

app.post('/api/suno/vocal-removal', async (req, res) => {
  try {
    const response = await axios.post(`${SUNO_BASE_URL}/vocal-removal`, req.body, {
      headers: sunoHeaders()
    });
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to split stems', details: error.message });
  }
});

app.get('/api/suno/record-info', async (req, res) => {
  const { taskId } = req.query;
  try {
    const response = await axios.get(`${SUNO_BASE_URL}/generate/record-info`, {
      params: { taskId },
      headers: sunoHeaders()
    });
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch task', details: error.message });
  }
});

app.get('/api/suno/get_credits', async (_req, res) => {
  try {
    const response = await axios.get(`${SUNO_BASE_URL}/get_credits`, { headers: sunoHeaders() });
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch credits', details: error.message });
  }
});

app.get('/api/proxy-audio', async (req, res) => {
  const { url } = req.query;
  if (!url || typeof url !== 'string') {
    res.status(400).send('Missing url parameter');
    return;
  }

  try {
    const response = await axios.get(url, { responseType: 'stream' });
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Content-Type', response.headers['content-type'] || 'audio/mpeg');
    response.data.pipe(res);
  } catch (error) {
    res.status(500).json({ error: 'Failed to proxy audio', details: error.message });
  }
});

app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Proxy server listening on http://localhost:${PORT}`);
});
