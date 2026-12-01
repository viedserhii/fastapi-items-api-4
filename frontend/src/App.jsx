
import { useEffect, useState } from "react";
import "./App.css";

function App() {
    const [items, setItems] = useState([]);
    const [name, setName] = useState("");
    const [loading, setLoading] = useState(false);

    async function loadItems() {
        setLoading(true);

        try {
            const response = await fetch("/api/items");

            if (!response.ok) {
                throw new Error("Не вдалося отримати список");
            }

            const data = await response.json();
            setItems(data);
        } catch (error) {
            console.error(error);
            alert("Помилка отримання даних");
        } finally {
            setLoading(false);
        }
    }

    async function addItem() {
        if (!name.trim()) {
            return;
        }

        try {
            const response = await fetch("/api/items", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name: name
                })
            });

            if (!response.ok) {
                throw new Error("Помилка створення");
            }

            setName("");
            await loadItems();
        } catch (error) {
            console.error(error);
            alert("Помилка створення елемента");
        }
    }

    async function deleteItem(id) {
        try {
            const response = await fetch(`/api/items/${id}`, {
                method: "DELETE"
            });

            if (!response.ok) {
                throw new Error("Помилка видалення");
            }

            await loadItems();
        } catch (error) {
            console.error(error);
            alert("Помилка видалення");
        }
    }

    // Очищення всього списку
    async function clearItems() {
        if (items.length === 0) {
            return;
        }

        const confirmed = window.confirm(
            "Ви впевнені, що хочете видалити всі елементи?"
        );

        if (!confirmed) {
            return;
        }

        try {
            const response = await fetch("/api/items", {
                method: "DELETE"
            });

            if (!response.ok) {
                throw new Error("Помилка очищення списку");
            }

            setItems([]);
        } catch (error) {
            console.error(error);
            alert("Помилка очищення списку");
        }
    }

    useEffect(() => {
        loadItems();
    }, []);

    return (
        <div className="container">
            <h1>Web Application</h1>

            <div className="form">
                <input
                    type="text"
                    placeholder="Назва елемента"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                />

                <button onClick={addItem}>
                    Додати
                </button>
            </div>

            <div className="actions">
                <button onClick={loadItems}>
                    Оновити список
                </button>

                <button
                    className="delete"
                    onClick={clearItems}
                    disabled={items.length === 0}
                >
                    Очистити список
                </button>
            </div>

            {loading && <p>Завантаження...</p>}

            <div className="items">
                {items.map((item) => (
                    <div className="item" key={item.id}>
                        <span>
                            #{item.id} — {item.name}
                        </span>

                        <button
                            className="delete"
                            onClick={() => deleteItem(item.id)}
                        >
                            Видалити
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default App;
