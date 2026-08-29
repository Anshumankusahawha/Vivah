import React, { createContext, useContext, useState } from "react";
import { FaCheckCircle, FaExclamationCircle, FaInfoCircle, FaTimes } from "react-icons/fa";

const ToastContext = createContext();

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const showToast = (message, type = "info") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);

    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {/* Toast Overlay Container */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3 max-w-sm w-full px-4">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`flex items-center justify-between p-4 rounded-xl shadow-lg border text-white transition-all duration-300 transform translate-y-0 ${
              toast.type === "success"
                ? "bg-emerald-600 border-emerald-500"
                : toast.type === "error"
                ? "bg-rose-600 border-rose-500"
                : toast.type === "warning"
                ? "bg-amber-600 border-amber-500"
                : "bg-blue-600 border-blue-500"
            }`}
          >
            <div className="flex items-center gap-3">
              {toast.type === "success" && <FaCheckCircle className="text-xl shrink-0" />}
              {toast.type === "error" && <FaExclamationCircle className="text-xl shrink-0" />}
              {toast.type === "warning" && <FaExclamationCircle className="text-xl shrink-0" />}
              {toast.type === "info" && <FaInfoCircle className="text-xl shrink-0" />}
              <span className="text-sm font-medium">{toast.message}</span>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-white hover:text-gray-200 transition ml-2"
            >
              <FaTimes />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => useContext(ToastContext);
