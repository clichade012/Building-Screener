// controllers/screeningController.js
const axios = require("axios");
const pool = require("../config/db");

const API_KEY = "sk-live-k6th54PTb453RgZsCxkVVYpdB4NDlQJEHEj49J7q"; // 🔁 Replace with your actual Alpha Vantage API key

const screeningDBInsert = async (req, res) => {
  try {
    const stocks = req.body.stocks; // Array of { company, symbol }

    if (!stocks || !Array.isArray(stocks)) {
      return res.status(400).json({ message: "Invalid input" });
    }

    const results = [];

    for (const stock of stocks) {
      const url = `https://stock.indianapi.in/stock?name=${encodeURIComponent(stock.symbol)}`;
      console.log(`Fetching: ${stock.symbol}`);

      try {
       const response = await axios.get(url, {
          headers: { "X-Api-Key": API_KEY },
        });

        console.log(`Response for ${stock.symbol}:`, response.data.industry);
       if (response.status === 200) {
          // Insert into PostgreSQL
          await pool.query(
            `INSERT INTO stocks_financials (stock_name, symbol, data)
             VALUES ($1, $2, $3)`,
            [stock.symbol, stock.symbol || null, JSON.stringify(response.data.financials)]
          );

          results.push({ stock: stock.name, status: "saved" });
        } else {
          results.push({ stock: stock.name, status: "failed", code: response.status });
        }
      } catch (err) {
        console.error(`Error fetching ${stock.symbol}:`, err.message);
        results.push({ symbol: stock.symbol, status: "error" });
      }
    }

    res.status(200).json({ message: "Data inserted", results });
  } catch (error) {
    console.error("Error inserting screening data:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = { screeningDBInsert };
