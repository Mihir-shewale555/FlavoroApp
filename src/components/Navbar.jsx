import React from "react";

const Navbar = () => {
  return (
    <nav className="flex flex-col items-center justify-between lg:flex-row mx-6 py-3 mb-6">
      <div>
        <h3 className="text-xl font-bold text-gray-600">
          {new Date().toUTCString().slice(0, 16)}
        </h3>
        <h1 className="text-2xl font-bold text-amber-600">Flavoro Foods</h1>
      </div>
      <div className="">
        <input
          type="search"
          placeholder="Search Food Here..."
          name="search"
          autoComplete="off"
          className="border p-3 border-gray-400 text-sm rounded-lg outline-none w-full lg:w-[25vw] my-3"
        />
      </div>
    </nav>
  );
};

export default Navbar;
