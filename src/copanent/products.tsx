import React from "react";
import { ICartItem } from "../types";
import Counter from "./counter";

const products: ICartItem[] = [
  {
    _id: "1",
    imagePath:
      "https://c.dns-shop.ru/thumb/st4/fit/320/250/a82dd1cc081b281810353b4b743b990b/319ffeba03bdbd6c10d792eb34359052e53e5ac23fe64f914bc8fe29c246a7c3.jpg",
    name: "Ноутбук HONOR MagicBook X 16 2024 Born-F5651C серый",
    price: 1000,
  },
  {
    _id: "2",
    imagePath:
      "https://c.dns-shop.ru/thumb/st1/fit/320/250/4c2bef492c808dffa2fafab1533a898a/64f86860c4b4cc512c7e798d6b9eefb4ae7879f7632043b67194c213c02984f1.jpg",
    name: "Ноутбук Lenovo IdeaPad Slim 3 16IAH8 серый",
    price: 900,
  },
  {
    _id: "3",
    imagePath:
      "https://c.dns-shop.ru/thumb/st4/fit/200/200/15afff0e53a7b3f8c2f6cc2c222ec58f/92fe577b8836e56e24ed82b0e11bb3d42278ce078a63aed577e49ff6626ea2ae.jpg.webp",
    name: "Ноутбук HUAWEI MateBook D 16 2024 MCLG-X серый",
    price: 1100,
  },
  {
    _id: "4",
    imagePath:
      "https://c.dns-shop.ru/thumb/st1/fit/320/250/6c803c013e88f5d3620525aab55d7268/9286da569d27aabbc02281390acc90a90d1e3a3ae90d90f58510810c9e6870b3.jpg",
    name: "Смартфон Apple iPhone 16 Pro Max 256 ГБ черный",
    price: 1300,
  },
  {
    _id: "5",
    imagePath:
      "https://c.dns-shop.ru/thumb/st1/fit/320/250/5cbace062696b0104c9c2f01cf18cc33/2258685cc32bbd96de406852bd9b2d94916029658cd6fa120a9f97a4bc0af297.jpg",
    name: "Смартфон Apple iPhone 15 128 ГБ черный",
    price: 670,
  },
  {
    _id: "6",
    imagePath:
      "https://c.dns-shop.ru/thumb/st1/fit/320/250/f42c437e5268ca32d9e826a182fca4c6/3f07b1ffa9193a775d83d5a74fa818307037b9e0cf34e51a18ac31304fceefb9.jpg",
    name: "Смартфон Apple iPhone 17 Pro 256 ГБ серебристый",
    price: 1560,
  },
];

const Products = () => { 
  return (
    <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 it">
      {products.map((product) => (
        <div key={product._id} className="border rounded-lg p-4 shadow-lg">
          <img
            src={product.imagePath}
            alt={product.name}
            className="w-full h-auto rounded-md"
          />
          <h3 className="text-lg font-semibold mt-2 text-center">{product.name}</h3>
          <p className="text-gray-700 text-center">Цена: {product.price} $.</p>
            <Counter/>
          <button
            type="submit"
            className="mt-10 w-full bg-blue-500 text-white font-semibold py-2 rounded hover:bg-blue-600 transition duration-200"
            >
            в корзину
          </button>
        </div>
      ))}
    </div>
  );
};

export default Products
