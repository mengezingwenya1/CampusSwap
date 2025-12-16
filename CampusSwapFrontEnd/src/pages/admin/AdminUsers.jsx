import React, { useEffect, useState } from "react";
import { getAllUsers, updateUser } from "../../api/userApi";
import "../../css/Admin.css";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getAllUsers();
      setUsers(data || []);
    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const changeRole = async (u, role) => {
    try {
      const updated = { ...u, role: role === "USER" ? null : role };
      await updateUser(updated);
      setUsers((prev) => prev.map((x) => (x.id === u.id ? updated : x)));
    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to update user");
    }
  };

  return (
    <div className="admin-users">
      <h2>Manage Users</h2>
      {loading ? <div>Loading...</div> : error ? <div className="error">{error}</div> : (
        <table className="admin-table">
          <thead><tr><th>ID</th><th>Name</th><th>Email</th><th>Role</th><th>Actions</th></tr></thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td>{u.firstName ? `${u.firstName} ${u.lastName || ""}` : u.fullname || "-"}</td>
                <td>{u.email}</td>
                <td>
                  <select value={u.role || "USER"} onChange={(e) => changeRole(u, e.target.value)}>
                    <option value="USER">USER</option>
                    <option value="SUPER_ADMIN">SUPER_ADMIN</option>
                    <option value="MODERATOR">MODERATOR</option>
                    <option value="SUPPORT">SUPPORT</option>
                  </select>
                </td>
                <td>
                  <button onClick={() => changeRole(u, u.role ? "USER" : "MODERATOR")}>Toggle Moderator</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
