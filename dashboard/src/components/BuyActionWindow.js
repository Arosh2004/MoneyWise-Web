import React, { useState } from "react";
import axios from "axios";

const BuyActionWindow = ({ uid, closeBuyWindow }) => {
  const [qty, setQty] = useState(1);

  const stockName = uid.name;
  const stockPrice = uid.price;

  const handleBuyClick = async () => {
    try {
      const response = await axios.post("http://localhost:3002/buy", {
        name: stockName,
        qty: Number(qty),
        price: Number(stockPrice),
      });

      alert(response.data);
      closeBuyWindow();
      window.location.reload();

    } catch (error) {
      console.log("BUY ERROR:", error.response?.data || error.message);
      alert(error.response?.data || "Buy Failed");
    }
  };

  return (
    <div className="container">
      <h3>Buy {stockName}</h3>

      <input
        type="number"
        value={qty}
        min="1"
        onChange={(e) => setQty(e.target.value)}
      />

      <input
        type="number"
        value={stockPrice}
        readOnly
      />

      <button onClick={handleBuyClick}>Buy</button>
      <button onClick={closeBuyWindow}>Cancel</button>
    </div>
  );
};

export default BuyActionWindow;