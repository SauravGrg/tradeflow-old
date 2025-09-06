import React, { useState, useEffect } from "react";

function ProfilePage() {
  const [ownStocks, setOwnStocks] = useState([]);

  const stocks = [
    { symbol: "AAPL", stockQty: 10, buyPrice: 210 },
    { symbol: "GOOGL", stockQty: 20, buyPrice: 150 },
    { symbol: "TSLA", stockQty: 15, buyPrice: 200 },
  ];

  console.log("hello");

  useEffect(() => {
    setOwnStocks(stocks);
  }, []);

  function currentValue(stockList) {
    if (!stockList || !Array.isArray(stockList)) {
      console.log("StockList is empty");
      return { totalValueOfStocks: 0, currentValueOfStock: [] };
    }

    let totalValueOfStocks = 0;
    let currentValueOfStock = [];

    stockList.forEach((stock) => {
      const totalIndividualValue = stock.stockQty * stock.buyPrice;

      currentValueOfStock.push({
        symbol: stock.symbol,
        totalIndividualValue,
      });

      totalValueOfStocks += totalIndividualValue;
    });

    console.log(totalValueOfStocks);
    return { totalValueOfStocks, currentValueOfStock };
  }

  //   function profit() {}

  //   function loss() {}

  return (
    <>
      <h1>Profile Page</h1>
      <div>Total: {currentValue(ownStocks).totalValueOfStocks}</div>
      <div>
        <table border="5">
          <thead>
            <tr>
              <th>Stocks</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            {currentValue(ownStocks).currentValueOfStock.map((stock) => (
              <tr key={stock.symbol}>
                <td>{stock.symbol}</td>
                <td>{stock.totalIndividualValue}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default ProfilePage;
