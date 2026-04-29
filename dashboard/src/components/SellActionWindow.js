import React, { useState } from "react";
import axios from "axios";
import "./BuyActionWindow.css";
const SellActionWindow = ({ uid, currentQty, closeSellWindow }) => {
  const [qty, setQty] = useState(1);

  const handleSellClick = async () => {
    try {
      const response = await axios.post("http://localhost:3002/sell", {
        name: uid,
        qty: Number(qty),
        price: 100,
      });

      alert(response.data);
      closeSellWindow();
      window.location.reload();

    } catch (error) {
      console.log("SELL ERROR:", error.response?.data || error.message);
      alert(error.response?.data || "Sell Failed");
    }
  };

  return (
    <div className="container">
      <h3>Sell {uid}</h3>

      <input
        type="number"
        min="1"
        max={currentQty}
        value={qty}
        onChange={(e) => setQty(e.target.value)}
      />

      <button onClick={handleSellClick}>Sell</button>
      <button onClick={closeSellWindow}>Cancel</button>
    </div>
  );
};

export default SellActionWindow;