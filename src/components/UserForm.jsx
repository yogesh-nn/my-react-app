import { useEffect, useState } from "react";

function UserForm({ addUser, updateUser, editingUser }) {
  const [form, setForm] = useState({ id: null, firstName: "", lastName: "", email: "", department: "" });

  useEffect(() => {
    if (editingUser) {
      const [first, last] = editingUser.name?.split(" ") || ["", ""];
      setForm({
        id: editingUser.id,
        firstName: first,
        lastName: last,
        email: editingUser.email,
        department: editingUser.company?.name || ""
      });
    }
  }, [editingUser]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.id) {
      updateUser({ id: form.id, name: `${form.firstName} ${form.lastName}`, email: form.email, company: { name: form.department } });
    } else {
      addUser({ id: Date.now(), name: `${form.firstName} ${form.lastName}`, email: form.email, company: { name: form.department } });
    }
    setForm({ id: null, firstName: "", lastName: "", email: "", department: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-wrap gap-3 mb-6">
      <input
        type="text"
        name="firstName"
        placeholder="First Name"
        value={form.firstName}
        onChange={handleChange}
        className="border p-2 rounded w-40"
        required
      />
      <input
        type="text"
        name="lastName"
        placeholder="Last Name"
        value={form.lastName}
        onChange={handleChange}
        className="border p-2 rounded w-40"
        required
      />
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
        className="border p-2 rounded w-60"
        required
      />
      <input
        type="text"
        name="department"
        placeholder="Department"
        value={form.department}
        onChange={handleChange}
        className="border p-2 rounded w-40"
        required
      />
      <button
        type="submit"
        className={`px-4 py-2 rounded text-white ${form.id ? "bg-green-500 hover:bg-green-600" : "bg-blue-500 hover:bg-blue-600"}`}
      >
        {form.id ? "Update User" : "Add User"}
      </button>
    </form>
  );
}
export default UserForm;
