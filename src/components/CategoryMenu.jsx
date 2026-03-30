import React, { useState } from "react";

const CategoryMenu = () => {
  return (
    <div>
      <h3 className="mx-6 text-xl font-semibold">Find the best food</h3>
      <div className="flex overflow-x-scroll scroll-smooth lg:overflow-x-hidden gap-5 mx-6">
        {["All", "Lunch", "Breakfast", "Dinner", "Snacks"].map(
          (item, index) => (
            <button
              key={index}
              className={`border border-gray-100 px-3 py-1 rounded-lg my-4 hover:bg-green-500 hover:text-white font-bold bg-gray-200`}
            >
              {item}
            </button>
          ),
        )}
      </div>
    </div>
  );
};

export default CategoryMenu;
