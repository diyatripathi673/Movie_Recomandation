import express from "express";
import axios from "axios";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const API_KEY = process.env.OMDB_API_KEY;

console.log("OMDB API KEY:", API_KEY); // 🔴 DEBUG LINE

app.get("/api/movies", async (req, res) => {
  try {
    const query = req.query.query;

    if (!query) {
      return res.status(400).json({ message: "Query is required" });
    }

    const url = `https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`;
    console.log("Calling OMDb:", url); // 🔴 DEBUG LINE

    const response = await axios.get(url);

    // 🔴 OMDb error handling
    if (response.data.Response === "False") {
      return res.status(404).json({
        message: response.data.Error,
      });
    }

    res.json(response.data);
  } catch (error) {
    console.error("Backend Error:", error.message);
    res.status(500).json({ message: "Server error" });
  }
});

app.listen(5000, () => console.log("Backend running on http://localhost:5000"));
