"use client";

import { useState, useEffect } from "react";

export default function ProductForm({
  onSave,
  editing,
}) {
  const [form, setForm] = useState({
    name: "",
    price: "",
    description: "",
  });

  useEffect(() => {
    if (editing) {
      setForm(editing);
    }
  }, [editing]);

  const submit = (e) => {
    e.preventDefault();

    onSave(form);

    setForm({
      name: "",
      price: "",
      description: "",
    });
  };

  return (
    <form
      onSubmit={submit}
      className="bg-white shadow rounded p-5 mb-6"
    >
      <h2 className="text-xl font-bold mb-4 text-black">
        Product Form
      </h2>

      <input
        className="border w-full p-2 mb-3 rounded text-black"
        placeholder="Name"
        value={form.name}
        onChange={(e) =>
          setForm({
            ...form,
            name: e.target.value,
          })
        }
      />

      <input
        type="number"
        className="border w-full p-2 mb-3 rounded text-black"
        placeholder="Price"
        value={form.price}
        onChange={(e) =>
          setForm({
            ...form,
            price: Number(e.target.value),
          })
        }
      />

      <textarea
        className="border w-full p-2 mb-3 rounded text-black"
        placeholder="Description"
        value={form.description}
        onChange={(e) =>
          setForm({
            ...form,
            description: e.target.value,
          })
        }
      />

      <button className="bg-blue-600 text-white px-5 py-2 rounded">
        Save
      </button>
    </form>
  );
}