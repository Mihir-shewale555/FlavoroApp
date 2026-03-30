import React, { useState } from "react";
import { IoMdClose } from "react-icons/io";
import ItemCart from "./ItemCart";
import { useSelector } from "react-redux";
import { FaShoppingCart } from "react-icons/fa";

const Cart = () => {
  const [isActive, setIsActive] = useState(true);

  const cartItem = useSelector((state) => state.cartStore.cart);
  const totalQty = cartItem.reduce((totalQty, item) => totalQty + item.qty, 0);
  const totalPrice = cartItem.reduce(
    (total, item) => total + item.qty * item.price,
    0,
  );

  return (
    <>
      <div
        className={`fixed right-0 top-0 w-full lg:w-[22vw] h-full bg-white p-5 ${isActive ? "translate-x-0" : "translate-x-full"} transition-all duration-500 z-10`}
      >
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-gray-700">My Order</span>
          <IoMdClose
            size={20}
            className={`w-[20px] h-[20px] border border-gray-7 rounded-md hover:text-red-400 cursor-pointer`}
            onClick={() => setIsActive(!isActive)}
          />
        </div>

        {cartItem.length > 0 ? (
          cartItem.map((item, index) => (
            <ItemCart
              id={item.id}
              name={item.name}
              price={item.price}
              img={item.img}
              qty={item.qty}
              key={item.id}
            />
          ))
        ) : (
          <>
            <h2 className="text-xl font-semibold text-center my-5 text-gray-500">
              Your Cart is Empty
            </h2>
          </>
        )}

        <div className="absolute bottom-0 bg-white">
          <h3 className="font-semibold text-gray-800">Items : {totalQty} </h3>
          <h3 className="font-semibold text-gray-800">
            Total Amount : {totalPrice}
          </h3>
          <hr className="w-[90vw] lg:w-[18vw] my-2" />
          <button className="bg-green-500 font-bold px-3 py-2 text-white rounded-lg lg:w-[18vw] w-[90vw] mb-5 justify-center items-center">
            Checkout
          </button>
        </div>
      </div>
      <FaShoppingCart
        className={`rounded-full bg-white shadow-md text-5xl p-3 fixed bottom-4 right-4 text-orange-400 ${totalQty > 0 && "animate-bounce delay-500 transition-all"}`}
        onClick={() => setIsActive(!isActive)}
      />
    </>
  );
};

export default Cart;
