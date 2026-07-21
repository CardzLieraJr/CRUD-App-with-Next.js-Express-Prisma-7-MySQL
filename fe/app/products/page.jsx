"use client";

import { useEffect, useState } from "react";

import ProductForm from "@/components/ProductForm";
import ProductTable from "@/components/ProductTable";

import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from "@/services/productApi";

export default function Products() {

  const [products, setProducts] = useState([]);

  const [editing, setEditing] = useState(null);

  const loadProducts = async () => {
    const res = await getProducts();
    setProducts(res.data);
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const save = async (data) => {

    if (editing) {

      await updateProduct(editing.id, data);

      setEditing(null);

    } else {

      await createProduct(data);

    }

    loadProducts();
  };

  const remove = async (id) => {

    if (confirm("Delete product?")) {

      await deleteProduct(id);

      loadProducts();

    }

  };

  return (

<div className="min-h-screen bg-gray-900 py-10 text-black">
  <div className="max-w-6xl mx-auto px-6">

    <h1 className="text-4xl font-bold text-white">
      Product Management
    </h1>

    <p className="text-gray-400 mt-2 mb-8">
      Manage your products with Create, Read, Update, and Delete operations.
    </p>

    <ProductForm
      onSave={save}
      editing={editing}
    />

    <div className="mt-8">
      <ProductTable
        products={products}
        onEdit={setEditing}
        onDelete={remove}
      />
    </div>

  </div>
</div>

  );
}