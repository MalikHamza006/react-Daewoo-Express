import { useState } from "react";

export default function MyForm() {
  const [formData, setFormData] = useState({
    name: "",
    city: "Lahore"
  });

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    alert(`${formData.name} - ${formData.city}`);
  }

  return (
    <form onSubmit={handleSubmit} className="p-5 space-y-4">
      
      <input
        type="text"
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="Enter your name"
        className="border p-2 w-full"
      />

      <select
        name="city"
        value={formData.city}
        onChange={handleChange}
        className="border p-2 w-full"
      >
        <option value="Lahore">Lahore</option>
        <option value="Karachi">Karachi</option>
        <option value="Sargodha">Sargodha</option>
      </select>

      <button className="bg-blue-500 text-white px-4 py-2 rounded">
        Submit
      </button>
    </form>
  );
}