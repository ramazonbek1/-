import React from "react";
import "../index.css";

const Registration = () => {
  return (
    <div className="max-w-md mx-auto p-6 bg-white  rounded-lg">
      <h3 className="text-center font-bold text-2xl mb-6">Регистрация</h3>
      <form>
        <div className="mb-4">
          <label className="block mb-1">
            Имя
            <input
              type="text"
              placeholder="Введите ваше имя"
              className="mt-1 block w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"/>
          </label>
        </div>

        <div className="mb-4">
          <label className="block mb-1">
            Фамилия
            <input
              type="text"
              placeholder="Введите вашу фамилию"
              className="mt-1 block w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"/>
          </label>
        </div>

        <div className="mb-4">
          <label className="block mb-1">
            Отчество
            <input
              type="text"
              placeholder="Введите ваше отчество"
              className="mt-1 block w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"/>
          </label>
        </div>

        <div className="mb-4">
          <label className="block mb-1">
            Номер телефона
            <input
              type="tel"
              id="phone"
              placeholder="Введите номер телефона"
              className="mt-1 block w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"/>
          </label>
        </div>

        <div className="mb-4">
          <label className="block mb-1">
            Email
            <input
              type="email"
              placeholder="Введите ваш email"
              className="mt-1 block w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </label>
        </div>

        <div className="mb-4">
          <label className="block mb-1">
            Password
            <input
              type="password"
              placeholder="Пароль"
              className="mt-1 block w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"/>
          </label>
        </div>

        <div className="mb-4">
          <label className="block mb-1">
            Password
          <input
            type="password"
            placeholder="Подтвердите пароль"
            className="mt-1 block w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"/>
          </label>
        </div>

        <button
          type="submit"
          className="mt-5 w-full bg-blue-500 text-white font-semibold py-2 rounded hover:bg-blue-600 transition duration-200">
          Зарегистрироваться
        </button>
      </form>
    </div>
  );
};

export default Registration;
