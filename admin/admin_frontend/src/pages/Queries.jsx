import React, { useEffect, useState } from 'react';

function Queries() {
  const [todo, setTodo] = useState([]);
  const apiUrl = "http://localhost:3000";

  
  useEffect(() => {
    fetch(`${apiUrl}/contact`)
      .then((res) => res.json())
      .then((data) => setTodo(data))
      .catch((err) => console.error("Fetch error:", err));
  }, []);

  
  const deleteContact = async (id) => {
    try {
      const res = await fetch(`${apiUrl}/contact/${id}`, {
        method: 'DELETE',
      });

      if (res.ok) {
        const updated = todo.filter((i) => i._id !== id);
        setTodo(updated);
      } else {
        console.error("Failed to delete contact:", res.statusText);
      }
    } catch (error) {
      console.error("Error deleting contact:", error);
    }
  };

  return (
    <div className="grid grid-cols-3 gap-4">
      {todo.map((item) => (
        <div
          key={item._id}
          className="bg-slate-900 text-white p-4 border-0 rounded-xl flex items-center justify-center flex-col"
        >
          <h1>{item.name}</h1>
          <h3>{item.email}</h3>
          <h3>{item.message}</h3>
          <button
            onClick={() => deleteContact(item._id)}
            className="bg-red-600 text-white p-2 border-0 rounded-xl mt-2"
          >
            Delete Query
          </button>
        </div>
      ))}
    </div>
  );
}

export default Queries;
