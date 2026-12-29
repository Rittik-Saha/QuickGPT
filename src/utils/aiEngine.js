import { assets, dummyPublishedImages } from "../assets/assets";

const isBengali = (text) => /[\u0980-\u09FF]/.test(text);

const IMAGE_CATALOG = [
  { keywords: ["water", "boy", "run", "running", "ocean", "lake", "পানি", "ছেলে"], url: dummyPublishedImages[0]?.imageUrl },
  { keywords: ["jungle", "forest", "wild", "animal", "tiger", "rainforest", "জঙ্গল", "বন", "বাঘ"], url: dummyPublishedImages[9]?.imageUrl },
  { keywords: ["gaming", "pc", "computer", "desk", "rgb", "setup", "room", "গেমিং", "কম্পিউটার"], url: dummyPublishedImages[8]?.imageUrl },
  { keywords: ["nature", "tree", "trees", "green", "park", "প্রকৃতি", "গাছ"], url: dummyPublishedImages[7]?.imageUrl },
  { keywords: ["stream", "streaming", "mic", "microphone", "studio", "podcast", "স্ট্রিম", "মাইক"], url: dummyPublishedImages[4]?.imageUrl },
  { keywords: ["talk", "talking", "people", "friend", "group", "কথা", "বন্ধু"], url: dummyPublishedImages[10]?.imageUrl },
  { keywords: ["mountain", "hill", "peak", "sky", "landscape", "পাহাড়", "পর্বত"], url: assets.mountain_img },
];

export const generateTextResponse = (prompt) => {
  const clean = String(prompt || "").trim();
  const lower = clean.toLowerCase();
  const bn = isBengali(clean);

  // Greetings
  if (/^(hi|hello|hey|assalamu|salam|হাই|হ্যালো|নমস্কার|সালাম|কেমন আছো)/i.test(lower)) {
    return bn
      ? `হ্যালো! আমি **QuickGPT** 😊\n\nআজ আপনাকে কীভাবে সাহায্য করতে পারি? আপনি চাইলে:\n- কোডিং বা টেকনিক্যাল প্রশ্ন করতে পারেন\n- যেকোনো বিষয়ের ব্যাখ্যা চাইতে পারেন\n- **Image** মোডে গিয়ে ছবি তৈরি করতে পারেন`
      : `Hello! I'm **QuickGPT** 😊\n\nHow can I help you today? You can:\n- Ask coding or technical questions\n- Request explanations, summaries, or prompt ideas\n- Switch to **Image** mode to generate images`;
  }

  // React / Frontend code
  if (/(react|component|jsx|useeffect|usestate)/i.test(lower)) {
    return `Here's a clean React component example for **"${clean}"**:\n\n\`\`\`javascript\nimport { useState } from 'react';\n\nexport default function CounterCard() {\n  const [count, setCount] = useState(0);\n\n  return (\n    <div className="p-4 rounded-lg border">\n      <h2 className="text-lg font-semibold">Count: {count}</h2>\n      <button\n        onClick={() => setCount((c) => c + 1)}\n        className="mt-2 px-4 py-2 rounded bg-purple-600 text-white"\n      >\n        Increment\n      </button>\n    </div>\n  );\n}\n\`\`\`\n\nLet me know if you want state persistence, API integration, or TypeScript types added!`;
  }

  // Express / Node / Backend code
  if (/(express|node|api|server|backend|rest)/i.test(lower)) {
    return `Here's a starter **Express.js** API example:\n\n\`\`\`javascript\nimport express from 'express';\n\nconst app = express();\napp.use(express.json());\n\napp.get('/api/health', (req, res) => {\n  res.json({ status: 'ok', timestamp: new Date().toISOString() });\n});\n\napp.post('/api/chat', (req, res) => {\n  const { prompt } = req.body;\n  if (!prompt) return res.status(400).json({ error: 'Prompt is required' });\n  res.json({ reply: \`Received: \${prompt}\` });\n});\n\nconst PORT = process.env.PORT || 5000;\napp.listen(PORT, () => console.log(\`Server running on http://localhost:\${PORT}\`));\n\`\`\`\n\nRun it with \`node server.js\` after installing \`express\`.`;
  }

  // Python code
  if (/(python|flask|fastapi|script|পাইথন)/i.test(lower)) {
    return `Here's a concise **Python** example:\n\n\`\`\`python\ndef greet_user(name: str) -> str:\n    return f"Hello, {name}! Welcome to QuickGPT."\n\nif __name__ == "__main__":\n    print(greet_user("Developer"))\n\`\`\`\n\nWould you like this adapted into a FastAPI route or CLI tool?`;
  }

  // General code / JS
  if (/(code|javascript|js|function|html|css|কোড|ফাংশন)/i.test(lower)) {
    return `Here's a helpful JavaScript snippet related to your request:\n\n\`\`\`javascript\nconst formatMessage = (text) => {\n  return text.trim().replace(/\\s+/g, ' ');\n};\n\nconst result = formatMessage("${clean.replace(/"/g, "'")}");\nconsole.log(result);\n\`\`\`\n\nAsk me to expand this with validation, error handling, or tests!`;
  }

  // Image prompt help
  if (/(prompt|image prompt|প্রম্পট)/i.test(lower)) {
    return `Here is a structured image prompt you can paste into **Image** mode:\n\n> *"Ultra-detailed, cinematic rendering of ${clean}. Balanced natural lighting, crisp textures, rich color depth, balanced composition, shallow depth of field, high resolution."*\n\n**Tip:** Switch the dropdown in the input box from **Text** to **Image** and tick *Publish Generated Image to Community* to showcase it!`;
  }

  // Default helpful response
  if (bn) {
    return `আপনার প্রশ্নটি ছিল: **"${clean}"**\n\n### সংক্ষিপ্ত উত্তর\nQuickGPT এখন লোকাল ডেমো মোডে চালু আছে, তাই আপনি ফ্রন্টএন্ডে সব ফিচার (চ্যাট তৈরি, সার্চ, ডিলিট, ক্রেডিট কেনা, ইমেজ তৈরি ও কমিউনিটি গ্যালারি) কোনো API key ছাড়াই ব্যবহার করতে পারবেন।\n\n### আপনি এরপর কী করতে পারেন\n- আরও বিস্তারিত কোডিং উদাহরণ চাইলে \`React\`, \`Express\`, \`JavaScript\`, বা \`Python\` উল্লেখ করে লিখুন\n- **Image** মোড বেছে নিয়ে ছবি তৈরি করুন এবং কমিউনিটিতে প্রকাশ করুন\n- রিয়েল AI উত্তর পেতে চাইলে পরবর্তীতে ব্যাকএন্ড API সংযুক্ত করতে পারবেন`;
  }

  return `Here's a quick response to **"${clean}"**:\n\n### Key Takeaways\n1. **Understand the goal** — Break your request down into smaller, actionable steps.\n2. **Iterate quickly** — Test the simplest working version first, then refine details.\n3. **Verify edge cases** — Check empty states, mobile layout, and error handling.\n\n> **Note:** QuickGPT is currently running in local demo mode with zero setup required. Try asking for \`React\`, \`Express\`, \`JavaScript\`, or \`Python\` code, or switch to **Image** mode to generate visuals!`;
};

export const generateImageResponse = (prompt, seedIndex = 0) => {
  const lower = String(prompt || "").toLowerCase();

  const matched = IMAGE_CATALOG.find((entry) =>
    entry.keywords.some((kw) => lower.includes(kw))
  );

  if (matched?.url) return matched.url;

  const fallbackPool = [
    ...dummyPublishedImages.map((img) => img.imageUrl),
    assets.mountain_img,
  ].filter(Boolean);

  return fallbackPool[seedIndex % fallbackPool.length] || assets.mountain_img;
};
