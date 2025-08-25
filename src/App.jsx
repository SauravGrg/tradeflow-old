import Fruits from "./components/Fruits";
import StockList from "./components/StockList.jsx";
import React, { useState } from "react";
import CurrentPrice from "./components/CurrentPrice.jsx";

function App() {
  const [selectedStock, setSelectedStock] = useState("");

  function selectStock(stockSymbol) {
    setSelectedStock(stockSymbol);
  }

  return (
    <div>
      <Fruits />
      <StockList updateSelectedStock={selectStock} />
      <h1>Selected Stock is: {selectedStock}</h1>
      <CurrentPrice selectedStock={selectedStock} />
    </div>
  );
}

export default App;
