// Uses Google Gemini 2.0 Flash — FREE tier: 1,500 requests/day
// Get your free API key at: https://aistudio.google.com/app/apikey

const GEMINI_URL = (key) =>
  `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-lite:generateContent?key=${key}`

const MODE_PROMPTS = {
  story:     `Explain this code as a creative, vivid story/narrative. Personify the functions, variables, and loops as characters. Use storytelling language like "Once upon a time", "The function embarked on a journey", "Two numbers met for the first time". Make it memorable and imaginative. Under 200 words.`,
  simple:    `Explain this code in extremely simple terms for a complete beginner. Use everyday analogies like cooking, Lego blocks, or recipes. Avoid all jargon. Imagine explaining to a curious 12-year-old who has never coded. Under 150 words.`,
  technical: `Give a precise technical breakdown: what the code does, time and space complexity, design patterns or paradigms used, potential edge cases, and one improvement suggestion. Be concise but thorough. Under 200 words.`
}

function extractJSON(raw) {
  // Strategy 1: parse directly
  try { return JSON.parse(raw.trim()) } catch {}

  // Strategy 2: strip markdown fences  ```json ... ``` or ``` ... ```
  const fenceMatch = raw.match(/```(?:json)?\s*([\s\S]*?)```/)
  if (fenceMatch) {
    try { return JSON.parse(fenceMatch[1].trim()) } catch {}
  }

  // Strategy 3: find the first { ... } block in the response
  const start = raw.indexOf('{')
  const end = raw.lastIndexOf('}')
  if (start !== -1 && end !== -1 && end > start) {
    try { return JSON.parse(raw.slice(start, end + 1)) } catch {}
  }

  return null
}

export async function explainCode({ code, language, mode, apiKey }) {
  const prompt = `You are CodeMorph, an AI that explains code in creative and educational ways.

The user has shared the following ${language} code:

\`\`\`
${code}
\`\`\`

Respond with ONLY a valid JSON object. No explanation before or after. No markdown fences. Just the raw JSON.

The JSON must follow this exact structure:
{
  "title": "A poetic evocative title for this code, max 8 words",
  "explanation": "Your explanation based on the mode below",
  "concepts": ["concept1", "concept2", "concept3"],
  "lineNarratives": [
    { "line": "a line of code", "narrative": "one sentence about this line" }
  ],
  "quiz": {
    "question": "A conceptual question about this code",
    "options": ["Option A", "Option B", "Option C", "Option D"],
    "correct": 0,
    "explanation": "Why this answer is correct"
  }
}

Mode: ${MODE_PROMPTS[mode]}

Rules:
- concepts: 3-5 key programming concepts in the code
- lineNarratives: 4-6 of the most important non-empty lines only
- quiz correct: 0-based index of the correct option
- Output ONLY the JSON. Nothing else.`

  const response = await fetch(GEMINI_URL(apiKey), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 1500,
        responseMimeType: 'application/json'
      }
    })
  })

  if (!response.ok) {
    const err = await response.json().catch(() => ({}))
    const msg = err?.error?.message || `API error ${response.status}`
    if (response.status === 400) throw new Error('Invalid API key. Please check your Gemini key.')
    if (response.status === 429) throw new Error('Rate limit hit. Please wait a moment and try again.')
    throw new Error(msg)
  }

  const data = await response.json()

  // Gemini can return multiple parts — join all text parts
  const parts = data?.candidates?.[0]?.content?.parts || []
  const raw = parts.map(p => p.text || '').join('')

  if (!raw) throw new Error('Empty response from Gemini. Please try again.')

  const parsed = extractJSON(raw)
  if (!parsed) throw new Error('Could not parse AI response. Please try again.')

  return parsed
}
