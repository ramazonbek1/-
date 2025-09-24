import React from "react";
import "../index.css";

const Entrance = () => {
  return (
    <div>
      <form className=" p-6 rounded-lg   w-full">
        <h3 className="text-center font-bold text-2xl mb-4">ВХОД</h3>

        <div className="mb-4">
          <label>
            Email
            <input
              type="email"
              placeholder="Введите ваш email"
              className="mt-1 block w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"/>
          </label>
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700">
            Пароль
            <input
              type="password"
              placeholder="Введите ваш пароль"
              className="mt-1 block w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </label>
        </div>

        <button
          type="submit"
          className="mt-5 w-full bg-blue-500 text-white font-semibold py-2 rounded hover:bg-blue-600 transition duration-200"
        >
          Войти
        </button>
      </form>
    </div>
  );
};

export default Entrance;
