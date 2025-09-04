const express = require("express");
const cors = require("cors")
const quotes = require("../quotes.json");

const app = express();
const PORT = process.env.PORT || 5000;


//Enable CORS for all domains
app.use(cors());

// Root route
app.get("/", (req, res) => {
  res.json({
     message: "💖 Welcome to Love Quotes API by Pokah Dev!",
    endpoints: ["/quotes", "/quotes/:id", "/quotes/random", "/quotes/search", "/about"]
  })
})


// Get all quotes
app.get("/quotes", (req, res) => {
  res.json(quotes);
});

// Get random quote
app.get("/quotes/random", (req, res) => {
  const random = quotes[Math.floor(Math.random() * quotes.length)];
  res.json(random);
});

// Get quote by ID
app.get("/quotes/:id", (req, res) => {
  const quote = quotes.find(q => q.id === parseInt(req.params.id));
  if (quote) {
    res.json(quote);
  } else {
    res.status(404).json({ error: "Quote not found" });
  }
});

// Search & filter
app.get("/quotes/search", (req, res) => {
  const { author, search } = req.query;
  let results = quotes;

  if (author) {
    results = results.filter(q =>
      q.author.toLowerCase().includes(author.toLowerCase())
    );
  }
  if (search) {
    results = results.filter(q =>
      q.quote.toLowerCase().includes(search.toLowerCase())
    );
  }

  res.json(results);
});

// About
app.get("/about", (req, res) => {
  res.json({
    name: "Love Quotes API",
    version: "1.0.0",
    author: "Pokah Dev",
    endpoints: ["/quotes", "/quotes/:id", "/quotes/random", "/quotes/search", "/about"]
  });
});

// ✅ Local development (Vercel will ignore this)
if (require.main === module) {
  app.listen(PORT, () =>
    console.log(`🚀 Server running at http://localhost:${PORT}`)
  );
}

// ✅ Export for Vercel
module.exports = app;
