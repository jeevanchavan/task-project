import React, { useEffect, useState } from "react";
import API from "../api.js";

function Dashboard() {

  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [editId, setEditId] = useState(null);

  // Fetch tasks
  const getTasks = async () => {
    const res = await API.get("/tasks");
    setTasks(res.data);
  };

  // Create or Update
  const saveTask = async () => {
    if (editId) {
      await API.put(`/tasks/${editId}`, { title });
      setEditId(null);
    } else {
      await API.post("/tasks", { title });
    }

    setTitle("");
    getTasks();
  };

  // Delete
  const deleteTask = async (id) => {
    await API.delete(`/tasks/${id}`);
    getTasks();
  };

  // Load for edit
  const editTask = (task) => {
    setTitle(task.title);
    setEditId(task._id);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    getTasks();
  }, []);

  return (
    <div className="h-screen w-screen bg-black p-10">
        <h2 className="font-bold text-5xl justify-self-center">Task Dashboard</h2>
    <div className="overflow-auto flex items-start mt-20 justify-center ">
      <div className="flex  items-center justify-center">
        

        <input className="p-2 border rounded mr-5"
            placeholder="Enter task"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
        />

        <button className="rounded bg-blue-600 px-5 py-2 outline-none cursor-pointer font-medium active:scale-95 border-none"
         onClick={saveTask}>
            {editId ? "Update" : "Add"}
        </button>
      </div>
      </div>

      <div className="overflow-auto flex flex-row flex-nowrap mt-10">
      {tasks.map((task) => (
            <div className="flex flex-col mb-5  w-fit bg-gray-800 p-5 rounded-xl  gap-3 ml-10" key={task._id}>
                <h1 className="text-2xl">All Tasks</h1>
            <span>{task.title}</span>

          <div className="flex gap-2">
            <button className="rounded bg-yellow-600 px-5 py-2 outline-none cursor-pointer font-medium active:scale-95 border-none" onClick={() => editTask(task)}>Edit</button>
            <button className="rounded bg-red-600 px-5 py-2 outline-none cursor-pointer font-medium active:scale-95 border-none" onClick={() => deleteTask(task._id)}>Delete</button>
          </div>
        </div>
      ))}
      </div>
    </div>
    // </div>
  );
}

export default Dashboard;
