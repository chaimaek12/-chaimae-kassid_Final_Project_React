import React from "react";

const Modal = ({ isOpen, onClose, productName }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
      <div className="bg-white w-[400px] rounded-xl p-8 text-center shadow-xl">
        
        {/* Check Icon */}
        <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center rounded-full border-2 border-teal-400">
          <span className="text-3xl text-teal-500">✓</span>
        </div>

        <h3 className="text-lg font-semibold text-gray-800">
          {productName}
        </h3>

        <p className="text-gray-500 mt-2">
          is added to cart !
        </p>

        <button
          onClick={onClose}
          className="mt-6 bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-full transition"
        >
          OK
        </button>
      </div>
    </div>
  );
};

export default Modal;
