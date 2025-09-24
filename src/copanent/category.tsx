import React, { useState } from "react";
import Badge from "@mui/material/Badge";
import SearchIcon from "@mui/icons-material/Search";
import ShoppingBasketIcon from "@mui/icons-material/ShoppingBasket";
import { CartItem } from "../types";

const cartItem: CartItem[] = [
  {
    imagePath:
      "https://c.dns-shop.ru/thumb/st4/fit/320/250/a82dd1cc081b281810353b4b743b990b/319ffeba03bdbd6c10d792eb34359052e53e5ac23fe64f914bc8fe29c246a7c3.jpg",
    name: "Ноутбук HONOR MagicBook X 16 2024 Born-F5651C серый",
    count: 4,
    price: 1000,
  },
   {
    imagePath:
      "https://c.dns-shop.ru/thumb/st4/fit/320/250/a82dd1cc081b281810353b4b743b990b/319ffeba03bdbd6c10d792eb34359052e53e5ac23fe64f914bc8fe29c246a7c3.jpg",
    name: "Ноутбук HONOR MagicBook X 16 2024 Born-F5651C серый",
    count: 2,
    price: 1000,
  },

];

const Сategory = () => {
  const total = cartItem.reduce((acc, item) => acc + item.count, 0);
  const totalPrice = cartItem.reduce((acc, item) => acc + item.count * item.price,0);

  const [showCart, setShowCart] = useState(false);
  

  return (
    <div className="flex items-center justify-around bg-white border border-gray-300 p-5 mt-3 rounded shadow-lg">
      <div className="flex items-center mx-4">
        <SearchIcon />
        <input
          type="text"
          placeholder="Поиск..."
          className="border rounded p-1 mr-20"
        />

        <label htmlFor="category">Категория:</label>
        <select id="category" className="border rounded p-1 mr-20">
          <option value="">Выберите категорию</option>
          <option value="все">Все</option>
          <option value="телефон">Телефон</option>
          <option value="компьютер">Компьютер</option>
        </select>
        <label htmlFor="price-from">Цена от:</label>
        <input
          type="number"
          placeholder="0"
          className="border rounded p-1 w-20"
        />
        <span className="mx-2">до:</span>
        <input
          type="number"
          placeholder="10000"
          className="border rounded p-1 w-20 mr-20"
        />

        {showCart && (
          <div className="absolute items-center justify-center bg-white border border-gray-300 p-3 rounded shadow-lg">
            {cartItem.map((item) => (
              <div
                key={`cart item ${item.name}`}
                className="flex items-center mb-2"
              >
                <img
                  src={item.imagePath}
                  alt={item.name}
                  width="55"
                  height="55"
                  className="mr-3"
                />
                <div>
                  <div>{item.name}</div>
                  <div>{`${item.count} * ${item.price}$`}</div>
                </div>
              </div>
            ))}
            <div className="text-lg">
              Total: <b>{total}</b>
            </div>
            <div className="text-lg">
              Total Price: <b>{totalPrice}$</b>
            </div>
            <button className="mt-5 w-full bg-blue-500 text-white font-semibold py-2 rounded hover:bg-blue-600 transition duration-200">
              заказать товар
            </button>
          </div>
        )}

        <Badge badgeContent={total} color="primary">
          <ShoppingBasketIcon
            fontSize="large"
            onClick={() => setShowCart(!showCart)}
          />
        </Badge>
      </div>
    </div>
  );
};

export default Сategory;
