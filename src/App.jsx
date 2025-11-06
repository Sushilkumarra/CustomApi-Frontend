import React, { useEffect, useState } from "react";
import api from "./api";
import UserForm from "./components/UserForm";
import UserList from "./components/UserList";

function App() {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);

  // Fetch users
  const fetchUsers = async () => {
    const res = await api.get("/users");
    setUsers(res.data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Add or Update User
  const handleSubmit = async (formData) => {
    if (selectedUser) {
      await api.put(`/users/${selectedUser._id}`, formData);
    } else {
      await api.post("/users", formData);
    }
    fetchUsers();
    setSelectedUser(null);
  };

  // Delete user
  const handleDelete = async (id) => {
    await api.delete(`/users/${id}`);
    fetchUsers();
  };

  // Edit user
  const handleEdit = (user) => {
    setSelectedUser(user);
  };

  const clearSelection = () => setSelectedUser(null);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Custom API - User Management</h1>
      <UserForm
        onSubmit={handleSubmit}
        selectedUser={selectedUser}
        clearSelection={clearSelection}
      />
      <UserList users={users} onEdit={handleEdit} onDelete={handleDelete} />
    </div>
  );
}

export default App;
