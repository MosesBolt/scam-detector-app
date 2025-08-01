import React from "react";

export default function FaeLogin({ onExit }) {
  return (
    <div className="bg-gray-900 text-white rounded-lg shadow-lg w-full max-w-md p-6 mx-auto">
      <div className="h-10 bg-gray-800 rounded-t flex items-center px-4 text-sm">
        <span>www.gmail.com</span>
      </div>
      <div className="mt-4 text-center">
        <h2 className="text-xl font-bold red-500 mb-2">⚠️ Security Warning</h2>
        <p className="text-gray-300 mb-6">This is a simulated scam login page. Never enter credentials!</p>
        <form className="flex flex-col gap-3">
          <input type="text" placeholder="Email or Phone" className="bg-gray-800 border border-gray-700 p-2 rounded" disabled />
          <input type="password" placeholder="Password" className="bg-gray-800 border border-gray-700 p-2 rounded" disabled />
          <button className="bg-gray-600 text-gray-200 py-2 rounded cursor-not-allowed" disabled>Log In</button>
        </form>
        <button onClick={onExit} className="mt-6 text-blue-400 hover:text-blue-300">Return</button>
      </div>
    </div>
  );
}
