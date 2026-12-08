"use client";
import { useEffect, useState } from "react";

type Food = { id: number; userId: string; name: string };

export default function FoodsPage() {
  const [foods, setFoods] = useState<Food[]>([]);
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/foods")
      .then((res) => {
        if (!res.ok) throw new Error("Please log in first");
        return res.json();
      })
      .then(setFoods)
      .catch((err) => setError(err.message));
  }, []);

  async function addFood(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    const res = await fetch("/api/foods", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });

    if (!res.ok) {
      const data = await res.json();
      setError(data.error ?? "Something went wrong");
      return;
    }

    const food: Food = await res.json();
    setFoods([...foods, food]);
    setName("");
  }

  return (
    <div>
      <h1>My favourite foods</h1>
      <ul>
        {foods.map((f) => (
          <li key={f.id}>{f.name}</li>
        ))}
      </ul>

      <form onSubmit={addFood}>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Add a food"
        />
        <button>Add</button>
      </form>

      {error && <p>{error}</p>}
    </div>
  );
}