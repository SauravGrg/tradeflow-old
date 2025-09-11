import { useState, useEffect } from "react";
import axios from "axios";

function HomePage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const stockList = ["AAPL", "GOOGL", "TSLA"];
        const stockRequests = stockList.map((stock) =>
          axios.get(
            `https://finnhub.io/api/v1/quote?symbol=${stock}&token=d2p7f6hr01qnhrapugp0d2p7f6hr01qnhrapugpg`
          )
        );
        const responses = await Promise.all(stockRequests);
        const result = {};
        stockList.forEach((symbol, index) => {
          result[symbol] = responses[index].data;
        });
        setData(result);
        console.log("hello");
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return <p>Loading....</p>;
  }

  return (
    <>
      <div>
        <div>
          <table className="nav">
            <thead>
              <tr>
                <th>Symbols</th>
                <th>Prices</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(data).map(([symbol, stockData]) => (
                <tr key={symbol}>
                  <td>{symbol}</td>
                  <td>${stockData.c.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <h1>Home Page</h1>
    </>
  );
}

export default HomePage;
