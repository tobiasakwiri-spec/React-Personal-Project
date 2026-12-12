import { useState, useRef, useEffect } from "react";

export default function AdminPortal({
    coffees,
    onAddCoffee,
    onUpdateCoffee,
    onDeleteCoffee,
}) {
    const nameInputRef = useRef(null);
    const [formData, setFormData] = useState({
        name: "",
        description: "",
        origin: "",
        price: "",
    });

    useEffect(() => {
        nameInputRef.current?.focus();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onAddCoffee({
            ...formData,
            price: parseFloat(formData.price),
        });
        setFormData({ name: "", description: "", origin: "", price: ""});
        nameInputRef.current?.focus();
    };

    return (
        <div className="admin-container">
            <form onSubmit={handleSubmit} className="admin-form">
                <h2>Add New Coffee</h2>
                <input
                ref={nameInputRef}
                name="name"
                placeholder="Coffee Name"
                value={formData.name}
                onChange={handleChange}
                required
                />
                <input
                name="description"
                placeholder="Description"
                value={formData.description}
                onChange={handleChange}
                required
                />
                <input
                name="origin"
                placeholder="Origin"
                value={formData.origin}
                onChange={handleChange}
                required
                />
                <input
                name="price"
                type="number"
                step="0.01"
                placeholder="Price"
                value={formData.price}
                onChange={handleChange}
                required
                />
                <button type="submit">Save</button>
            </form>

            <section className="admin-manage">
                <h3>manage Inventory</h3>
                {coffees.map((coffee) => (
                    <div key={coffee.id} className="admin-row">
                        <span>
                            <strong>{coffee.name}</strong> ({coffee.origin})
                        </span>
                        <input
                        type="number"
                        step="0.01"
                        aria-label = {`Price for ${coffee.name}`}
                        defaultValue = {coffee.price}
                        onBlur={(e) =>
                            onUpdateCoffee(coffee.id, { price: parseFloat(e.target.value) })
                        }
                        />
                        <button type="button" onClick={() => onDeleteCoffee(coffee.id)}>
                            Delete
                        </button>
                    </div>
                ))
                }
            </section>
        </div>
    );
}