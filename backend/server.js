const express = require('express');
const path = require('path');
const cors = require('cors');
const fetch = require('node-fetch');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3001;

// Serve frontend static assets (css, js, data, html pages)
app.use(express.static(path.join(__dirname, '..', 'frontend')));

// Root -> serve main HTML
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'frontend', 'html', 'index.html'));
});

// Serve the static rights JSON from the frontend folder
app.get('/rights', (req, res) => {
  const dataPath = path.join(__dirname, '..', 'frontend', 'data', 'rights.json');
  res.sendFile(dataPath);
});

// AI proxy endpoint - requires OPENAI_API_KEY env var
app.post('/ai', async (req, res) => {
  const key = process.env.OPENAI_API_KEY;
  const devMock = process.env.DEV_AI_MOCK === 'true';
  if (!key && devMock) {
    console.log('⚠️  OPENAI_API_KEY not set. Using DEV_AI_MOCK canned response.');
    const prompt = req.body.prompt || req.body.question || '';
    // Enhanced mock response with brief explanation and real examples
    const mockAnswer = `Based on your question about "${prompt}":\n\n**Brief Explanation:**\nYou have important legal protections under citizen rights laws. These rights ensure your safety, dignity, and fair treatment in various situations.\n\n**Real-Life Examples:**\n• Example 1: If you face workplace discrimination, you can file a complaint with labor authorities and seek compensation.\n• Example 2: If your consumer product is defective, you can receive a refund or replacement within the warranty period.\n• Example 3: If authorities arrest you without proper cause, you can approach the legal system for habeas corpus protection.\n\n**What You Can Do:**\nContact local authorities, legal aid organizations, or relevant government departments for assistance with your specific situation.`;
    const mock = {
      answer: mockAnswer,
      choices: [ { message: { content: mockAnswer } } ]
    };
    return res.json(mock);
  }
  if (!key) {
    console.warn('⚠️  OPENAI_API_KEY not set. Set it with: $env:OPENAI_API_KEY = "sk-..."');
    return res.status(500).json({ error: 'OPENAI_API_KEY not set' });
  }
  
  const prompt = req.body.prompt || req.body.question || '';
  if (!prompt) return res.status(400).json({ error: 'prompt required' });

  try {
    const r = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${key}`
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { 
            role: 'system', 
            content: `You are a helpful legal rights assistant. Provide clear, practical answers about citizen rights, protections, and legal guidance. Follow this format:\n\n1. **Brief Explanation** (2-3 sentences max): Explain the right or protection clearly and concisely.\n2. **Real-Life Examples** (2-3 bullet points): Provide specific, realistic examples showing how this applies in everyday situations.\n3. **What You Can Do** (2-3 action steps): Give practical steps the person can take immediately.\n\nKeep answers brief, actionable, and focused on citizen safety and rights.` 
          },
          { role: 'user', content: prompt }
        ],
        max_tokens: 600,
        temperature: 0.7
      })
    });
    const data = await r.json();
    if (!r.ok) {
      console.error('OpenAI API error:', data);
      return res.status(r.status).json({ error: data.error?.message || 'OpenAI API error' });
    }
    return res.json(data);
  } catch (err) {
    console.error('AI proxy error', err.message);
    return res.status(500).json({ error: 'AI request failed: ' + err.message });
  }
});

app.listen(PORT, () => {
  const apiKey = process.env.OPENAI_API_KEY ? '✓ Set' : '✗ Not set';
  console.log(`\n🚀 Backend running on http://localhost:${PORT}`);
  console.log(`📦 Frontend: http://localhost:${PORT}/`);
  console.log(`🤖 AI API: ${apiKey}`);
  console.log(`\n`);
});
