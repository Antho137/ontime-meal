import { useState } from "react";
import { categories, products } from "../data/products";

const Product = ({ addToCart }) => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filterFoods = () => {
    if (selectedCategory === "All") {
      return products;
    }
    return products.filter(product => product.category === selectedCategory);
  };

  return (
    <div>
      <div className="flex flex-wrap justify-center space-x-4 mb-6">
        {categories.map(category => (
          <button
            key={category.name}
            onClick={() => setSelectedCategory(category.name)}
            className={`px-3 pb-1 mb-2 rounded-lg flex justify-center items-center border ${selectedCategory === category.name
            ? "bg-orange-500 text-white" : "bg-white text-black"
            } hover:bg-orange-300 transition`}
          >
            <span>{category.name}</span>
          </button>
        ))}
      </div>
      <div className="mx-auto flex flex-col justify-center items-center sm:flex-row flex-wrap justify-around">
        {filterFoods().map((product) => (
          <div
            className="bg-[#F5DEB3] w-[220px] my-2 mx-2 p-4 text-center rounded-lg border border-gray-400"
            key={product.id}
          >
            <img src={product.image} alt="" className="w-3/3 h-auto mx-auto" />
            <p className="text-gray-900 font-medium mt-2 mb-1">{product.name}</p>
            <p className="text-gray-900 font-medium mb-2">${product.price}</p>
            <button
              onClick={() => addToCart(product)}
              className="bg-orange-600 text-white w-full pt-1 pb-2 rounded-md"
            >
              Add to cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Product;
