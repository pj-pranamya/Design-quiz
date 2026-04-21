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

app.post("/feedback", async (req, res) => {
  const { question, selected, correct, reason } = req.body;

  try {
    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "user",
          content: `
You are a design mentor.

Question: ${question}
User selected: ${selected}
Correct answer: ${correct}
User reasoning: ${reason}

Give short helpful feedback.
          `,
        },
      ],
    });

    res.json({
      feedback: completion.choices[0].message.content,
    });
  } catch (err) {
  console.error("FULL ERROR:", err); // 👈 ADD THIS
  res.status(500).json({ error: "AI failed" });
}
});

app.listen(5000, () => console.log("Server running on port 5000"));