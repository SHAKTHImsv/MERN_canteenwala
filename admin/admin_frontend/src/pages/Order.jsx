import React, { useState } from 'react';

function Order() {
  const [canteen, setCanteen] = useState('');
  const [item, setItem] = useState('');
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [quantity, setQuantity] = useState('');
  const [foodList, setFoodList] = useState([]); // food should be an array
  const apiUrl = "http://localhost:3300";

  // Menu items based on canteen
  const menuOptions = {
    'Main Canteen': ['Cinnamon cafe', 'Cucumber Cafe', 'Mustard Cafe', 'Womens canteen'],
    'Hostel Canteen': ['Himalayan House Mess', 'Neelagiri House Mess', 'Marina House Mess', 'Vivekanandha Hostel Mess'],
    'Food Court': ['Department Store', 'Food Court']
  };

  // Submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (name && item && price && quantity && canteen) {
      try {
        const res = await fetch(`${apiUrl}/items`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
  FoodName: name,
  FoodPrice: price,
  quantity,
  canteenname: canteen,
  subcanteenname: item
})
        });

        const newFood = await res.json();

        setFoodList(prev => [...prev, newFood]);

        // Reset form fields
        setName('');
        setPrice('');
        setQuantity('');
        setCanteen('');
        setItem('');
      } catch (error) {
        console.error("Failed to add order:", error);
      }
    } else {
      alert("Please fill in all fields.");
    }
  };

  return (
    <div className='flex items-center justify-center p-4'>
      <form
        className='flex flex-col w-[800px] p-4 bg-black text-white rounded-xl'
        onSubmit={handleSubmit}
      >
        <label htmlFor='FoodName' className='mt-2 mb-2 text-white'>Food Name:</label>
        <input
          type='text'
          className='bg-white border-1 rounded-xl p-2 text-black mt-2 mb-2'
          placeholder='Enter Food Name...'
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <label htmlFor='ItemName' className='mt-2 mb-2 text-white'>Food Price:</label>
        <input
          type='number'
          className='bg-white border-1 rounded-xl p-2 text-black mt-2 mb-2'
          placeholder='Enter Food Price...'
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <label htmlFor='quantity' className='mt-2 mb-2 text-white'>Quantity:</label>
        <input
          type='number'
          className='bg-white border-1 rounded-xl p-2 text-black mt-2 mb-2'
          placeholder='Enter Quantity...'
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />

        {/* First Dropdown - Canteen Name */}
        <label htmlFor='canteen' className='mt-2 mb-2 text-white'>Canteen Name:</label>
        <select
          className='bg-white border-1 rounded-xl p-2 text-black mt-2 mb-2'
          value={canteen}
          onChange={(e) => {
            setCanteen(e.target.value);
            setItem(''); // reset food item on canteen change
          }}
        >
          <option value="">-- Select Canteen --</option>
          <option value="Main Canteen">Main Canteen</option>
          <option value="Hostel Canteen">Hostel Canteen</option>
          <option value="Food Court">Food Court</option>
        </select>

        {/* Conditionally show second dropdown based on canteen */}
        {canteen && (
          <>
            <label htmlFor='item' className='mt-2 mb-2 text-white'>Select Sub Canteen:</label>
            <select
              className='bg-white border-1 rounded-xl p-2 text-black mt-2 mb-2'
              value={item}
              onChange={(e) => setItem(e.target.value)}
            >
              <option value="">-- Select Item --</option>
              {menuOptions[canteen].map((menuItem) => (
                <option key={menuItem} value={menuItem}>
                  {menuItem}
                </option>
              ))}
            </select>
          </>
        )}

        <button
          type="submit"
          className='bg-red-600 border-0 rounded-xl p-2 mt-2 mb-2 hover:bg-red-700 transition'
        >
          Add Item
        </button>
      </form>
    </div>
  );
}

export default Order;
