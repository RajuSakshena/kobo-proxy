import express from "express";
import cors from "cors";
import fetch from "node-fetch";

const app = express();
app.use(cors());

const KOBO_URL =
  "https://kf.kobotoolbox.org/api/v2/assets/aq73WRndgwFS7davUZMkGU/data/?format=json";

app.get("/api/kobo", async (req, res) => {
  try {
    const response = await fetch(KOBO_URL, {
      headers: {
        Authorization: `Token ${process.env.KOBO_TOKEN}`,
      },
    });

    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error("Kobo API Error:", error);
    res.status(500).json({ error: "Failed to fetch Kobo data" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🔥 Kobo Proxy running on port ${PORT}`);
});
