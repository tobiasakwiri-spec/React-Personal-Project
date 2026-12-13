import { useState, useEffect } from 'react';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export function useCoffeeData() {
  const [coffees, setCoffees] = useState([]);
  const [storeInfo, setStoreInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  //READ (GET): Load stote info and coffee products from the server when the component mounts
  useEffect(() => {
    Promise.all([
        fetch(`${BASE_URL}/coffee`).then ((response) => {
            if (!response.ok) throw new Error('Failed to fetch coffee data');
            return response.json();
        }),
        fetch(`${BASE_URL}/store_info`).then ((response) => {
            if (!response.ok) throw new Error('Failed to fetch store info');
            return response.json();
        }),
    ])
    .then(([coffeeData, storeData]) => {
        setCoffees(coffeeData);
        setStoreInfo(Array.isArray(storeData) ? storeData[0] : storeData);
        setLoading(false);
    })
    .catch((err) => {
        setError(err.message);
        setLoading(false);
    });
}, []);

const addCoffee = async (newCoffee) => {
    const response = await fetch('${BASE_URL}/coffee', {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newCoffee),
    });

    const savedCoffee = await response.json();
    setCoffees((prev) => [...prev, savedCoffee]);
    return savedCoffee; 
};

// UPDATE (PATCH): Edit existing product fields (e.g., name, price, description, image) and update the server
const updateCoffee = async (id, updatedFields) => {
    const response = await fetch(`${BASE_URL}/coffee/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedFields),
    });

    const updatedCoffee = await response.json();
    setCoffees((prevCoffees) =>
        prevCoffees.map((item) => (item.id === id ? updatedCoffee : item))
    );
    return updatedCoffee;   
};

// DELETE (DELETE): Remove a product from the server and update the local state
const deleteCoffee = async (id) => {
    await fetch(`${BASE_URL}/coffee/${id}`, {
        method: 'DELETE',
    });
    setCoffees((prevCoffees) => prevCoffees.filter((item) => item.id !== id));
};  

return { coffees, storeInfo, loading, error, addCoffee, updateCoffee, deleteCoffee };
}