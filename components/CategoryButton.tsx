
import React from 'react';

interface CategoryButtonProps {
  category: string;
  onClick: (category: string) => void;
}

const CategoryButton: React.FC<CategoryButtonProps> = ({ category, onClick }) => {
  return (
    <button
      onClick={() => onClick(category)}
      className="bg-gray-700 text-white text-sm font-medium py-2 px-4 rounded-full hover:bg-indigo-600 transition duration-300 ease-in-out border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
    >
      {category}
    </button>
  );
};

export default CategoryButton;
