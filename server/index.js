const express = require('express');
const fetch = require('node-fetch');
require('dotenv').config();
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

const OPENAI_API_KEY = process.env.OPENAI_API_KEY || '';

app.post('/api/chat', async (req, res) => {
  try {
    const { model, messages, persona } = req.body;
    const systemPrompt = `أنت ${persona}، أجب بدقّة وبأسلوب ودّي ومباشر.`;

    const payload = {
      model: model || 'gpt-4o',
      messages: [
        { role: 'system', content: systemPrompt },
        ...messages.filter(m => m.role !== 'system').map(m => ({ role: m.role, content: m.content }))
      ],
      max_tokens: 800
    };

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENAI_API_KEY}`
      },
      body: JSON.stringify(payload)
    });

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content || 'لم أتلقَّ ردًا.';
    res.json({ reply });
  } catch (err) {
    console.error('Error in /api/chat', err);
    res.status(500).json({ error: 'Server error' });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, ()=> console.log(`Server running on http://localhost:${PORT}`));
