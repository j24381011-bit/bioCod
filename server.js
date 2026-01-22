require("dotenv").config();
const express = require("express");
const cors = require("cors");
const OpenAI = require("openai");

const app = express();
app.use(cors());
app.use(express.json());

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// نقطة استقبال أسئلة الطالبات
app.post("/api/chat", async (req, res) => {
  try {
    const messagesFromClient = req.body.messages || [];

    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "أنت معلمة أحياء للمرحلة الثانوية، تشرحين المفاهيم بلغة سهلة، وتستخدمين أمثلة من المناهج السعودية ورؤية 2030",
        },
        ...messagesFromClient,
      ],
      temperature: 0.4,
    });

    const reply = completion.choices[0].message;

    res.json({ reply });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "حدث خطأ في الخادم. حاولي مرة أخرى.",
    });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`BioChat server running on http://localhost:${PORT}`);
});