function CurrentPrice({ selectedStock }) {
  if (selectedStock === "APPL") {
    return <p>AAPL: $150.25</p>;
  } else {
    return <p>Select a stock to see price</p>;
  }
}

export default CurrentPrice;
