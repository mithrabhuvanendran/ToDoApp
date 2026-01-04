import React, { useContext, useState } from "react";
import { GlobalContext } from "../Context/Context";

const filters = ["all", "pending", "completed"];

const FilterButtons = () => {
  const {filter, setFilter} = useContext(GlobalContext)

  return (
    <div className="flex justify-center mb-6 space-x-2">
      {filters.map((type) => (
        <div className="flex justify-center mb-6 space-x-2">
          <button onClick={() => setFilter(type)}
            className={`p-4 rounded-lg font-medium transition duration-200 capitalize ${filter === type ? "bg-linear-to-r from-green-600 to-emerald-600 text-white shadow-lg" : "bg-gray-800 border border-gray-700 text-gray-300 hover:bg-gray-700 hover:border-gray-600"}`}
          >
            {type}
          </button>
        </div>
      ))}
    </div>
  );
};

export default FilterButtons;
