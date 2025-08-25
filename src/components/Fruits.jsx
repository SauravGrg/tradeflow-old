export default function Fruits() {
  //const fruits = ["Apple", "Banana", "Mango", "Orange", "Pineapple"];
  const fruits = [
    {
      name: "Apple",
      price: 10,
      emoji: "(AP)",
    },
    {
      name: "Banana",
      price: 15,
      emoji: "(BA)",
    },
    {
      name: "Mango",
      price: 5,
      emoji: "(MA))",
    },
    {
      name: "Orange",
      price: 12,
      emoji: "(OR)",
    },
  ];

  return (
    <div>
      <ul>
        {fruits.map((fruit) => (
          <li key={fruit.name}>
            {fruit.emoji} {fruit.name} ${fruit.price}
          </li>
        ))}
      </ul>
    </div>
  );
}
