import React from "react";

const CartModal = ({
  cartItems,
  closeModal,
  removeFromCart,
  updateQuantity,
}) => {
  const totalPrice = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-100 p-4">
      <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[85vh] overflow-hidden flex flex-col shadow-2xl">
        <div className="p-6 border-b flex justify-between items-center bg-gray-50">
          <h2 className="text-2xl font-bold text-gray-800">
            Your Cart ({cartItems.length})
          </h2>
          <button
            onClick={closeModal}
            className="text-gray-500 hover:text-black text-3xl"
          >
            &times;
          </button>
        </div>

        <div className="grow overflow-y-auto p-6">
          {cartItems.length === 0 ? (
            <div className="text-center py-10 text-gray-500">
              Your cart is empty!
            </div>
          ) : (
            <div className="space-y-6">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-4 bg-gray-50 p-4 rounded-xl border border-gray-100"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-16 h-16 object-contain bg-white p-1 rounded-md"
                  />

                  <div className="grow">
                    <h4 className="font-semibold text-gray-800 line-clamp-1">
                      {item.title}
                    </h4>
                    <p className="text-blue-600 font-bold">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 bg-white border rounded-lg px-2 py-1">
                    <button
                      onClick={() => updateQuantity(item.id, -1)}
                      className="text-gray-600 hover:text-red-500 font-bold px-1"
                    >
                      -
                    </button>
                    <span className="font-bold min-w-5 text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, 1)}
                      className="text-gray-600 hover:text-green-500 font-bold px-1"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500 hover:bg-red-50 p-2 rounded-lg transition"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="p-6 border-t bg-gray-50 flex justify-between items-center">
          <div className="text-lg font-bold">
            Total:{" "}
            <span className="text-blue-600">${totalPrice.toFixed(2)}</span>
          </div>
          <button
            onClick={closeModal}
            className="bg-gray-800 text-white px-6 py-2 rounded-lg hover:bg-black"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartModal;
