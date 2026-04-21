import React from "react";

const Todos = (props) => {
  return (
    <ul>
      {props.list.map((value, idx) => (
        <li
          key={idx}
          className="flex pl-10 pr-3 py-5  text-black rounded justify-between items-center"
        >
          <span className="text-2xl font-medium">{value}</span>
          <button
            onClick={() => {
              props.onDelete(idx)
            }}
            className="bg-gray-700 text-xl text-white  rounded px-4 py-1"
          >
            Remove
          </button>
        </li>
      ))}
    </ul>
  );
};

export default Todos;
