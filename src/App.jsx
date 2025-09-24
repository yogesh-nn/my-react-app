import { useEffect, useState } from "react";
import UserList from "./components/UserList";
import UserForm from "./components/UserForm";

function App() {
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);

  // search, filters, pagination
  const [search, setSearch] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });
  const [filters, setFilters] = useState({});
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  const addUser = (user) => setUsers([...users, { ...user, id: Date.now() }]);
  const updateUser = (updatedUser) => {
    setUsers(users.map((u) => (u.id === updatedUser.id ? updatedUser : u)));
    setEditingUser(null);
  };
  const deleteUser = (id) => setUsers(users.filter((u) => u.id !== id));

  // Filtering + Search
  const filteredUsers = users.filter((u) => {
    const nameParts = u.name?.split(" ") || [];
    const first = nameParts[0] || "";
    const last = nameParts[1] || "";

    return (
      (!filters.firstName || first.toLowerCase().includes(filters.firstName.toLowerCase())) &&
      (!filters.lastName || last.toLowerCase().includes(filters.lastName.toLowerCase())) &&
      (!filters.email || u.email.toLowerCase().includes(filters.email.toLowerCase())) &&
      (!filters.department || u.company?.name.toLowerCase().includes(filters.department.toLowerCase())) &&
      (u.name?.toLowerCase().includes(search.toLowerCase()) ||
        u.email.toLowerCase().includes(search.toLowerCase()))
    );
  });

  // Sorting
  const sortedUsers = [...filteredUsers].sort((a, b) => {
    if (!sortConfig.key) return 0;
    let valA = a[sortConfig.key];
    let valB = b[sortConfig.key];
    if (sortConfig.key === "firstName") {
      valA = a.name?.split(" ")[0] || "";
      valB = b.name?.split(" ")[0] || "";
    }
    if (sortConfig.key === "lastName") {
      valA = a.name?.split(" ")[1] || "";
      valB = b.name?.split(" ")[1] || "";
    }
    if (typeof valA === "string") valA = valA.toLowerCase();
    if (typeof valB === "string") valB = valB.toLowerCase();
    if (valA < valB) return sortConfig.direction === "asc" ? -1 : 1;
    if (valA > valB) return sortConfig.direction === "asc" ? 1 : -1;
    return 0;
  });

  // Pagination
  const start = (page - 1) * limit;
  const paginatedUsers = sortedUsers.slice(start, start + limit);
  const totalPages = Math.ceil(sortedUsers.length / limit);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
      <h1 className="text-3xl font-bold mb-6 text-blue-600">User Management Dashboard</h1>
      
      <div className="w-full max-w-6xl bg-white shadow-md rounded-lg p-6">
        {/* Search + Filter */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border p-2 rounded w-full md:w-1/3"
          />
          <button
            onClick={() => {
              const f = {};
              f.firstName = prompt("Filter by First Name:") || "";
              f.lastName = prompt("Filter by Last Name:") || "";
              f.email = prompt("Filter by Email:") || "";
              f.department = prompt("Filter by Department:") || "";
              setFilters(f);
            }}
            className="bg-gray-700 text-white px-4 py-2 rounded hover:bg-gray-800"
          >
            Filters
          </button>
        </div>

        <UserForm addUser={addUser} updateUser={updateUser} editingUser={editingUser} />

        <UserList
          users={paginatedUsers}
          deleteUser={deleteUser}
          setEditingUser={setEditingUser}
          sortConfig={sortConfig}
          setSortConfig={setSortConfig}
        />

        {/* Pagination Controls */}
        <div className="flex justify-between items-center mt-4">
          <div>
            <label>Rows per page: </label>
            <select
              value={limit}
              onChange={(e) => {
                setLimit(Number(e.target.value));
                setPage(1);
              }}
              className="border p-1 rounded"
            >
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
            </select>
          </div>

          <div className="space-x-2">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-3 py-1 border rounded disabled:opacity-50"
            >
              Prev
            </button>
            <span>
              Page {page} of {totalPages}
            </span>
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="px-3 py-1 border rounded disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
