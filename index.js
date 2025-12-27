const cors = require("cors");
const express = require("express");
const dotenv = require("dotenv");

// Load .env file
dotenv.config();

// Initialize Stripe with the key from your .env file
const stripe = require("stripe")(process.env.STRIPE_KEY);

const app = express();
app.use(cors({ origin: true }));
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({ message: "success!" });
});

app.post("/payment/create", async (req, res) => {
  const total = parseInt(req.query.total);

  if (total > 0) {
    try {
      console.log("Creating Payment Intent for:", total);
      const paymentIntent = await stripe.paymentIntents.create({
        amount: total,
        currency: "usd",
      });

      res.status(201).json({
        clientSecret: paymentIntent.client_secret,
      });
    } catch (error) {
      console.error("Stripe Error:", error.message); // Changed logger to console
      res.status(500).json({ message: error.message });
    }
  } else {
    res.status(403).json({
      message: "total must be greater than 0",
    });
  }
});

// FIXED PORT: Changed from 500 to 5000
const PORT = 5000;
app.listen(PORT, (err) => {
  if (err) {
    console.error("Failed to start server:", err);
    return;
  }
  console.log(`Amazon server running on: http://localhost:${PORT}`);
});
