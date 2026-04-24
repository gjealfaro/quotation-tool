"use client";
import { useState } from "react";
import jsPDF from "jspdf";

type Item = {
  description: string;
  qty: number;
  price: number;
};

export default function Home() {
  const [items, setItems] = useState([
    { description: "", qty: 1, price: 0 },
  ]);

  const handleChange = (
    index: number,
    field: keyof Item,
    value: string
  ) => {
    const newItems = [...items];

    if (field === "description") {
      newItems[index][field] = value;
    } else {
      newItems[index][field] = Number(value);
    }

    setItems(newItems);
  };

  const addItem = () => {
    setItems([...items, { description: "", qty: 1, price: 0 }]);
  };

  const total = items.reduce((sum, item) => {
    return sum + item.qty * item.price;
  }, 0);

  const generatePDF = () => {
    const doc = new jsPDF();

    doc.text("Quotation", 10, 10);

    items.forEach((item, i) => {
      doc.text(
        `${item.description} - ${item.qty} x £${item.price}`,
        10,
        20 + i * 10
      );
    });

    doc.text(`Total: £${total}`, 10, 50);

    doc.save("quotation.pdf");
  };

  return (
    <main className="p-10">
      <h1 className="text-2xl font-bold mb-4">Quotation Tool</h1>

      {items.map((item, index) => (
        <div key={index} className="flex gap-2 mb-2">
          <input
            placeholder="Description"
            className="border p-2"
            onChange={(e) =>
              handleChange(index, "description", e.target.value)
            }
          />
          <input
            type="number"
            className="border p-2"
            placeholder="Qty"
            value={item.qty}
            onChange={(e) => handleChange(index, "qty", e.target.value)}
          />
          <input
            type="number"
            className="border p-2"
            placeholder="Price"
            onChange={(e) => handleChange(index, "price", e.target.value)}
          />
        </div>
      ))}

      <button onClick={addItem} className="bg-blue-500 text-white px-4 py-2">
        Add Item
      </button>

      <button
        onClick={generatePDF}
        className="bg-green-500 text-white px-4 py-2 mt-4"
      >
        Download PDF
      </button>

      <h2 className="mt-4 text-xl">Total: £{total}</h2>
    </main>
  );
}