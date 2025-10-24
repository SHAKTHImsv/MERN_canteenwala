import React, { useEffect, useState } from 'react';

function Vivekanandha() {
  const apiUrl = "http://localhost:3300";
  const [todo, setTodo] = useState([]);

  useEffect(() => {
  fetch(`${apiUrl}/items`)
    .then((res) => res.json())
    .then((res) => {
      const filtered = res.filter(
        (item) =>
          item.canteenname === "Hostel Canteen" &&
          item.subcanteenname === "Vivekanandha Hostel Mess"
      );
      setTodo(filtered);
    })
    .catch((err) => console.error("Error fetching items:", err));
}, []);


  return (
    <>
      <h1 className='text-center font-bold text-2xl mt-4'>Vivekanandha House Mess Food Items</h1>
      <div className='grid grid-cols-3 gap-4 p-4'>
        {todo.length > 0 ? (
          todo.map((item) => (
            <div
              key={item.id || item.FoodName}
              className='bg-slate-900 text-white p-4 border-0 rounded-xl flex flex-col items-center'
            >
              <h1 className='text-lg font-semibold'>{item.FoodName}</h1>
              <h3>Price: {item.FoodPrice}</h3>
              <h3>Quantity: {item.quantity}</h3>
              <button className='mt-2 w-full p-2 bg-red-600 border-0 rounded-xl hover:bg-red-700'>
                Delete
              </button>
            </div>
          ))
        ) : (
          <p className='col-span-3 text-center text-black'>Loading items...</p>
        )}
      </div>
    </>
  );
}

export default Vivekanandha;
