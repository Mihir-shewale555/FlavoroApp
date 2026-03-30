import React from "react";
import FoodCard from "./FoodCard";
import FoodData from "../FoodData";
import toast, { Toaster } from "react-hot-toast";

const handleToast = (name) => {
  toast.success(`Added ${name} to cart`);
};

const FoodItems = () => {
  return (
    <>
      <Toaster position="top-center" reverseOrder={false} />
      <div className="mx-auto my-5 flex flex-wrap gap-15 justify-center items-center">
        {FoodData.map((item, index) => (
          <FoodCard item={item} key={index} handleToast={handleToast} />
        ))}
      </div>
    </>
  );
};

export default FoodItems;
