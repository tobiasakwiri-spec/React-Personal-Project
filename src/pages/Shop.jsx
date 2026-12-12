import { useState } from 'react';

export default function Shop({ coffees = [] }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedOrigins, setSelectedOrigins] = useState([]);

  const origins = [...new Set(coffees.map((coffee) => coffee.origin))];

  const handleOriginChange = (origin) => {
    setSelectedOrigins((prev) =>
        prev.includes(origin) 
    ? prev.filter((item) => item !== origin) 
    : [...prev, origin]
    );
  };

  const filteredCoffees = coffees.filter((coffee) => {
    const matchesSearch =
    coffee.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    coffee.description?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesOrigin = 
    selectedOrigins.length === 0 || selectedOrigins.includes(coffee.origin);
    return matchesSearch && matchesOrigin;
  });

  return (
    <div className='shop-container'>
        <aside className='shop-sidebar'>
        <input
        type='text'
        placeholder='Search'
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className='search-input'
        />
        <div className='filter-group'>
            {origins.map((origin) => (
                <label key={origin} className='filter-label'>
                    <input 
                    type='checkbox'
                    checked={selectedOrigins.includes(origin)}
                    onChange={() => handleOriginChange(origin)}
                    />
                    {origin}
                    </label>
            ))}
        </div>
        </aside>

        <section className='product-grid'>
            {filteredCoffees.map((coffee) => (
            <article key={coffee.id} className='coffee-card'>
                <h3>{coffee.name}</h3>
                <p>{coffee.description}</p>
                <p className='coffee-origin'>{coffee.origin}</p>
                <p className='coffee-price'>${Number(coffee.price).toFixed(2)}</p>
            </article>
            ))}
        </section>
        </div>
  );
}