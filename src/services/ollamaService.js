const OLLAMA_URL = 'http://localhost:11434/api';

export async function chatWithOllama(message, context = '') {
  try {
    const res = await fetch(`${OLLAMA_URL}/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'phi3',
        messages: [
          { role: 'system', content: 'You are a productivity assistant analyzing screen recordings. Be concise and helpful.' },
          { role: 'user', content: context ? `${context}\n\n${message}` : message }
        ],
        stream: false
      })
    });
    if (!res.ok) throw new Error('Ollama error');
    const data = await res.json();
    return data.message?.content || 'No response';
  } catch (err) {
    console.error('Ollama error:', err);
    return "Ollama offline. Install: `ollama serve` and `ollama pull phi3`";
  }
}

export async function analyzeVideo(sessionData) {
  const prompt = `Analyze this recording session:
- Duration: ${sessionData.duration}s
- Productivity: ${sessionData.productivity}%
- Time: ${sessionData.start_time}

Provide 2-3 bullet points on productivity insights.`;
  
  return chatWithOllama(prompt);
}
