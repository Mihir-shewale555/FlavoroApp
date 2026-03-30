import React from "react";
import { FaTrash } from "react-icons/fa6";
import { CiSquarePlus } from "react-icons/ci";
import { CiSquareMinus } from "react-icons/ci";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import {
  removeFromCart,
  incrementQty,
  decrementQty,
} from "../redux/slices/CartSlice";
import toast from "react-hot-toast";

const ItemCart = ({ id, name, price, img, qty }) => {
  const dispatch = useDispatch();
  return (
    <div className="flex w-full my-7 h-[85px] shadow-xl rounded-lg ">
      <img src={img} alt={name} className="w-[80px] h-[80px]" />
      <div>
        <div className="flex items-center gap-20">
          <div>
            <h2 className="font-normal text-sm text-gray-600 px-2">{name}</h2>
          </div>
          <div>
            <FaTrash
              size={20}
              className="cursor-pointer text-red-400"
              onClick={() => {
                dispatch(removeFromCart({ id, img, name, price, qty }));
                toast(`${name} removed from cart`, {
                  icon: "👋",
                });
              }}
            />
          </div>
        </div>
        <div className="flex items-center  justify-between my-2 px-2">
          <span className="text-green-400 font-bold">₹{price}</span>
          <div className="flex items-center gap-2">
            <CiSquareMinus
              size={21}
              className="cursor-pointer hover:text-green-500"
              onClick={() =>
                qty > 1 ? dispatch(decrementQty({ id })) : (qty = 0)
              }
            />
            <span className="text-sm text-green-500">{qty}</span>
            <CiSquarePlus
              size={21}
              className="cursor-pointer hover:text-green-500"
              onClick={() =>
                (qty = 1 ? dispatch(incrementQty({ id })) : (qty = 0))
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ItemCart;
