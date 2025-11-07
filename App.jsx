import React from "react";
import { ShoppingCart, Search } from "lucide-react";

const products = [
  { id: 1, name: "Apple", price: "$1.00", image: "https://via.placeholder.com/150" },
  { id: 2, name: "Banana", price: "$0.50", image: "https://via.placeholder.com/150" },
  { id: 3, name: "Orange", price: "$0.75", image: "https://via.placeholder.com/150" }
];

export default function Supermarket() {
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="flex justify-between items-center mb-6 bg-white p-4 shadow rounded-lg">
        <h1 className="text-3xl font-bold text-gray-800">Supermarket</h1>
        <div className="flex gap-2">
          <input type="text" placeholder="Search..." className="p-2 border rounded-md w-60" />
          <button className="bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600 transition">
            <Search className="w-5 h-5" />
          </button>
        </div>
        <button className="bg-green-500 text-white p-2 rounded-md hover:bg-green-600 transition">
          <ShoppingCart className="w-5 h-5" />
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <div key={product.id} className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition">
            <img src={product.image} alt={product.name} className="w-full h-40 object-cover mb-4 rounded-md" />
            <h2 className="text-lg font-semibold text-gray-800">{product.name}</h2>
            <p className="text-gray-600">{product.price}</p>
            <button className="mt-3 w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition">
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
