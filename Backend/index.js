require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");

const bodyParser = require("body-parser");
const cors = require("cors");

const { HoldingsModel } = require("./model/HoldingsModel");
const { PositionsModel } = require("./model/PositionsModel");
const { OrdersModel } = require("./model/OrdersModel");
const UserModel = require("./model/UserModel");

const PORT = process.env.PORT || 3002;
const uri = process.env.MONGO_URL;

const app = express();

/* -------------------- MIDDLEWARE -------------------- */
app.use(cors());
app.use(bodyParser.json());

/* =====================================================
   SIGNUP
===================================================== */
app.post("/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const oldUser = await UserModel.findOne({ email });

    if (oldUser) {
      return res.status(400).send("User Already Exists");
    }

    const newUser = new UserModel({
      name,
      email,
      password,
    });

    await newUser.save();

    res.send("Signup Successful");
  } catch (err) {
    console.log(err);
    res.status(500).send("Signup Failed");
  }
});

/* =====================================================
   LOGIN
===================================================== */
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await UserModel.findOne({
      email,
      password,
    });

    if (!user) {
      return res.status(400).send("Invalid Credentials");
    }

    res.send("Login Successful");
  } catch (err) {
    console.log(err);
    res.status(500).send("Login Failed");
  }
});

/* =====================================================
   ADD HOLDINGS DATA
===================================================== */
app.get("/addHolding", async (req, res) => {
  try {
    let tempHolding = [
      {
        name: "BHARTIARTL",
        qty: 4,
        avg: 538.05,
        price: 541.15,
        net: "+0.58%",
        day: "+2.99%",
      },
      {
        name: "HDFCBANK",
        qty: 6,
        avg: 1383.4,
        price: 1522.35,
        net: "+10.04%",
        day: "+0.11%",
      },
      {
        name: "INFY",
        qty: 5,
        avg: 1350.5,
        price: 1555.45,
        net: "+15.18%",
        day: "-1.60%",
      },
      {
        name: "ITC",
        qty: 7,
        avg: 202,
        price: 207.9,
        net: "+2.92%",
        day: "+0.80%",
      },
      {
        name: "RELIANCE",
        qty: 10,
        avg: 2193.7,
        price: 2112.4,
        net: "-3.71%",
        day: "+1.44%",
      },
      {
        name: "TCS",
        qty: 10,
        avg: 3041.7,
        price: 3194.8,
        net: "+5.03%",
        day: "-0.25%",
      },
      {
        name: "WIPRO",
        qty: 4,
        avg: 489.3,
        price: 577.75,
        net: "+18.08%",
        day: "+0.32%",
      },
    ];

    await HoldingsModel.insertMany(tempHolding);
    res.send("Holdings Added Successfully!");
  } catch (err) {
    res.status(500).send("Error adding holdings");
  }
});

/* =====================================================
   ADD POSITIONS DATA
===================================================== */
app.get("/addPosition", async (req, res) => {
  try {
    let tempPosition = [
      {
        product: "CNC",
        name: "EVEREADY",
        qty: 2,
        avg: 316.27,
        price: 312.35,
        net: "+0.58%",
        day: "-1.24%",
        isLoss: true,
      },
      {
        product: "CNC",
        name: "JUBLFOOD",
        qty: 1,
        avg: 3124.75,
        price: 3082.65,
        net: "+10.04%",
        day: "-1.35%",
        isLoss: true,
      },
    ];

    await PositionsModel.insertMany(tempPosition);
    res.send("Positions Added Successfully!");
  } catch (err) {
    res.status(500).send("Error adding positions");
  }
});

/* =====================================================
   GET HOLDINGS
===================================================== */
app.get("/allHoldings", async (req, res) => {
  try {
    const data = await HoldingsModel.find({});
    res.json(data);
  } catch (err) {
    res.status(500).send("Error fetching holdings");
  }
});

/* =====================================================
   GET POSITIONS
===================================================== */
app.get("/allPositions", async (req, res) => {
  try {
    const data = await PositionsModel.find({});
    res.json(data);
  } catch (err) {
    res.status(500).send("Error fetching positions");
  }
});

/* =====================================================
   GET ORDERS
===================================================== */
app.get("/orders", async (req, res) => {
  try {
    const data = await OrdersModel.find({});
    res.json(data);
  } catch (err) {
    res.status(500).send("Error fetching orders");
  }
});

/* =====================================================
   BUY STOCK
===================================================== */
app.post("/buy", async (req, res) => {
  try {
    let { name, qty, price } = req.body;

    qty = Number(qty);
    price = Number(price);

    let holding = await HoldingsModel.findOne({ name });

    if (holding) {
      const totalQty = holding.qty + qty;

      const newAvg =
        (holding.avg * holding.qty + price * qty) / totalQty;

      holding.qty = totalQty;
      holding.avg = newAvg;
      holding.price = price;

      await holding.save();
    } else {
      const newHolding = new HoldingsModel({
        name,
        qty,
        avg: price,
        price,
        net: "0%",
        day: "0%",
      });

      await newHolding.save();
    }

    const newOrder = new OrdersModel({
      name,
      qty,
      price,
      mode: "BUY",
    });

    await newOrder.save();

    res.send("Buy Order Successful");
  } catch (err) {
    console.log(err);
    res.status(500).send("Buy Failed");
  }
});

/* =====================================================
   SELL STOCK
===================================================== */
app.post("/sell", async (req, res) => {
  try {
    let { name, qty, price } = req.body;

    qty = Number(qty);

    const holding = await HoldingsModel.findOne({ name });

    if (!holding) {
      return res.status(400).send("Stock Not Found");
    }

    if (holding.qty < qty) {
      return res.status(400).send("Not Enough Quantity");
    }

    holding.qty = holding.qty - qty;

    if (holding.qty === 0) {
      await HoldingsModel.deleteOne({ _id: holding._id });
    } else {
      await holding.save();
    }

    const newOrder = new OrdersModel({
      name,
      qty,
      price,
      mode: "SELL",
    });

    await newOrder.save();

    res.send("Sell Order Successful");

  } catch (error) {
    console.log(error);
    res.status(500).send("Sell Failed");
  }
});

/* =====================================================
   SERVER START
===================================================== */
mongoose
  .connect(uri)
  .then(() => {
    console.log("MongoDB Connected Successfully!");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.log("DB Connection Error", err);
  });