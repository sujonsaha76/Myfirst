import React, { useState } from "react";
import Todos from "./Components/Todos";
import Header from "./Components/Header";

const App = () => {
  const [task, setTask] = useState("");
  const [list, setList] = useState([]);

  const formHandler = (e) => {
    e.preventDefault();
    if (list.includes(task)) {
      alert("TODO already exist...");
      setTask("");
    } else if (task == task.trim()) {
      setList([...list, task]);
      setTask("");
    } else {
      alert("TODO already exist...");
      setTask("");
    }
  };
  const handleDelete = (index) => {
    const finalList = list.filter((_, i) => i !== index);
    setList(finalList);
  };
  return (
    <>
      <div className="m-auto w-[1100px] mt-5">
        <Header />
        <div className="mt-5 items-center justify-between ">
          <form onSubmit={(e) => formHandler(e)}>
            <input
              value={task}
              onChange={(e) => {
                setTask(e.target.value);
              }}
              className=" rounded py-2 w-[967px] text-xl font-medium placeholder:text-black p-2 border-2"
              type="text"
              placeholder="Add a Todo..."
            />
            <input
              className="bg-gray-900 py-2 px-5 ml-1 text-white text-xl font-medium rounded "
              type="submit"
              value="Add Todo"
            />
          </form>
        </div>
        <div
          id="todo"
          className="mt-5 overflow-auto bg-gray-300 h-90 font-medium rounded-2xl "
        >
          <Todos list={list} onDelete={handleDelete} />
        </div>
      </div>
    </>
  );
};

export default App;
