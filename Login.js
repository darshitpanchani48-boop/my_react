import './login.css'
import { useState } from "react";

export default function Login() {

  const [task, setTask] = useState("");//input value mate
  const [list, setList] = useState([]);//list item show karva mate

  const addTask = () => {
    setList([...list, task]);//ye task ki item ko line by line print karta he..
    setTask("");// ye input box ko empty karta he jab bhi button click hoo..
  };

  return (
    <>
      <h1>Todo List</h1>

      <input
        type="text"
        placeholder="Enter task"
        value={task}// ye value ko task me store karta he..
        onChange={(e) => setTask(e.target.value)}// task me value store karne keliye settask chahiye iske bina task empty hi rahega..
      />

      <button onClick={addTask}>Add</button>

      <ul>
        {
          list.map((item, index) => (
            <li key={index}>{item}</li>
          ))
        }
      </ul>
    </>
  );
}