function UserList({ users, deleteUser, setEditingUser, sortConfig, setSortConfig }) {
  const handleSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full mt-6 border-collapse">
        <thead>
          <tr className="bg-gray-200 text-left">
            {["ID", "First Name", "Last Name", "Email", "Department"].map((col, i) => (
              <th
                key={i}
                onClick={() => handleSort(col.replace(" ", "").toLowerCase())}
                className="p-3 cursor-pointer"
              >
                {col}
                {sortConfig.key === col.replace(" ", "").toLowerCase() &&
                  (sortConfig.direction === "asc" ? " ▲" : " ▼")}
              </th>
            ))}
            <th className="p-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => {
            const [first, last] = user.name?.split(" ") || ["", ""];
            return (
              <tr key={user.id} className="border-b hover:bg-gray-50">
                <td className="p-3">{user.id}</td>
                <td className="p-3">{first}</td>
                <td className="p-3">{last}</td>
                <td className="p-3">{user.email}</td>
                <td className="p-3">{user.company?.name || "General"}</td>
                <td className="p-3 space-x-2">
                  <button
                    onClick={() => setEditingUser(user)}
                    className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteUser(user.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
export default UserList;
