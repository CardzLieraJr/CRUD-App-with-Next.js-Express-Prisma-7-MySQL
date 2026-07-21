"use client";

export default function ProductTable({
  products,
  onEdit,
  onDelete,
}) {
  return (
    <table className="w-full border">

      <thead className="bg-gray-200">

        <tr>

          <th className="border p-2">ID</th>

          <th className="border p-2">Name</th>

          <th className="border p-2">Price</th>

          <th className="border p-2">
            Description
          </th>

          <th className="border p-2">
            Action
          </th>

        </tr>

      </thead>

      <tbody className="text-white">

        {products.map((item) => (

          <tr key={item.id}>

            <td className="border p-2">
              {item.id}
            </td>

            <td className="border p-2">
              {item.name}
            </td>

            <td className="border p-2">
              {item.price}
            </td>

            <td className="border p-2">
              {item.description}
            </td>

            <td className="border p-2 space-x-2">

              <button
                onClick={() => onEdit(item)}
                className="bg-yellow-500 text-white px-3 py-1 rounded"
              >
                Edit
              </button>

              <button
                onClick={() => onDelete(item.id)}
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Delete
              </button>

            </td>

          </tr>

        ))}

      </tbody>

    </table>
  );
}