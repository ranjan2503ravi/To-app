import React, { useState } from 'react'

const App = () => {
  const [Input, setInput] = useState("");
  const [list, setList] = useState([]);
  const [isEdit, setIsEdit] = useState(false); // edit mode check
  const [editIndex, setEditIndex] = useState(null); // kis item ko edit karna hai

  // Add new todo
  const listAdd = () => {
    if (Input.trim() === "") return;

    if (isEdit) {
      // Update existing item
      const updatedList = [...list];
      updatedList[editIndex] = Input;
      setList(updatedList);
      setIsEdit(false);
      setEditIndex(null);
    } else {
      // Add new item
      setList([...list, Input]);
    }
    setInput("");
  };

  // Delete todo
  const Delete = (indexItem) => {
    const newList = list.filter((_, index) => index !== indexItem);
    setList(newList);
  };

  // Edit todo
  const Edit = (index) => {
    setInput(list[index]); // input me old value bhar do
    setIsEdit(true);
    setEditIndex(index);
  };

  return (
    <div className='w-[100vw] h-[100vh] bg-gray-500 flex items-center justify-center '>
      <div className='w-[35vw] h-[50vh] bg-[#EDD6B6] shadow-md rounded-2xl p-4'>
        <h1 className='text-2xl font-bold text-gray-50 mb-5 text-center'>TODO APP</h1>

        <input
          onChange={(e) => setInput(e.target.value)}
          value={Input}
          className='p-2.5 rounded-[5px] text-gray-500 bg-pink-100 w-96 border-[1px] border-blue-500 outline-none'
          type="text"
          placeholder='Enter the value.......'
        />

        <button
          onClick={listAdd}
          className='p-2.5 rounded bg-blue-500 hover:bg-blue-600 active:scale-95 transition-all duration-100 mx-1'
        >
          {isEdit ? "Update" : "Add"}
        </button>

        <ul>
          {list.map((item, index) => (
            <li
              key={index}
              className='flex items-center justify-between shadow gap-3 p-2.5 mt-1.5'
            >
              <span className='font-bold'>{item}</span>
              <div className='flex gap-2'>
                <button
                  onClick={() => Edit(index)}
                  className='bg-green-500 p-1.5 rounded hover:bg-green-600 active:scale-95 text-gray-50'
                >
                  Edit
                </button>
                <button
                  onClick={() => Delete(index)}
                  className='bg-red-500 p-1.5 rounded hover:bg-red-600 active:scale-95 text-gray-50'
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default App;
