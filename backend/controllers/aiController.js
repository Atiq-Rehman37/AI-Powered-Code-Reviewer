const { askAI } = require("../services/ai_service");

const generateResponse = async (req, res) => {
  try {
    const code = req.body.code;
    if (!code) {
      return res.status(400).json({ error: "Code is required" });
    }
    const result = await askAI(code);

    res.json(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "AI generation failed" });
  }
};

module.exports = { generateResponse };
