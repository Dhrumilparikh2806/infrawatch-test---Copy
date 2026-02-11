const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const GOOGLE_API_KEY = "AIzaSyB6UXL_2FZQZf0lXba5tATy72fff7vZ0BA";

app.post("/translate", async (req, res) => {
  const { text, target } = req.body;

  try {
    const response = await axios.post(
      `https://translation.googleapis.com/language/translate/v2?key=${GOOGLE_API_KEY}`,
      {
        q: text,
        target: target,
        format: "text",
      }
    );

    res.json({
      translatedText: response.data.data.translations[0].translatedText,
    });
  } catch (error) {
    console.error(error);
    res.status(500).send("Translation failed");
  }
});

app.listen(5000, () => {
  console.log("Translation server running on port 5000");
});
