import React from "react";

const Navbar = ({ cartCount, openModal }) => {
  return (
    <nav className="bg-white shadow-md p-4 sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-600">Thugi Store</h1>

        <button
          onClick={openModal}
          className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-2 px-6 rounded-lg transition duration-300 flex items-center gap-2"
        >
          Cart ({cartCount})
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
