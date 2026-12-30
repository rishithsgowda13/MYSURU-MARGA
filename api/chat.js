import { GoogleGenerativeAI } from '@google/generative-ai';

// Vercel Serverless Function: keeps GEMINI_API_KEY secure on the server-side
export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
        return res.status(500).json({ error: 'Server AI key is not configured' });
    }

    try {
        const { messages } = req.body || {};

        if (!messages || !Array.isArray(messages) || messages.length === 0) {
            return res.status(400).json({ error: 'Invalid request: messages array required' });
        }

        if (messages.length > 20) {
            return res.status(400).json({ error: 'Too many messages in conversation' });
        }

        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

        const conversationText = messages
            .map((m) => `${m.role === 'assistant' ? 'Guide' : 'Traveler'}: ${String(m.content || '')}`)
            .join('\n');

        const prompt = `You are a knowledgeable and friendly travel assistant specializing in Mysuru (Mysore), India. Help users discover hidden gems, local culture, authentic food experiences, heritage sites, and travel tips. Be concise and helpful.\n\n${conversationText}`;

        const result = await model.generateContent(prompt);
        const text = result.response.text();

        return res.status(200).json({ message: text });
    } catch (error) {
        console.error('Gemini API Error:', error);
        return res.status(500).json({ error: 'Failed to process your request' });
    }
}
