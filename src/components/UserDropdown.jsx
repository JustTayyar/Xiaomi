import React from 'react';
import { Link } from 'react-router-dom';

function UserDropdown({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="absolute right-0 top-full w-25 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
      <Link 
        to="/login"
        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-orange-600 transition-colors duration-200"
        onClick={onClose}
      >
        Sign In
      </Link>
      <Link 
        to="/login?tab=signup"
        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-orange-600 transition-colors duration-200"
        onClick={onClose}
      >
        Sign Up
      </Link>
    </div>
  );
}

export default UserDropdown;
