import React, { useState, useEffect } from "react";
import AddUser from "./AddUser";

// Utilisation de la variable Docker si elle existe, sinon fallback local
const BACKEND_URL =
  process.env.REACT_APP_BACKEND_URL_LOCAL || process.env.REACT_APP_BACKEND_URL_DOCKER;

function App() {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    try {
      const res = await fetch(`${BACKEND_URL}/users`);
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      const data = await res.json();
      setUsers(data);
    } catch (err) {
      console.error(" Failed to fetch users:", err.message);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div>
      <h1>Ajouter un utilisateur</h1>
      <AddUser onAdd={fetchUsers} backendUrl={BACKEND_URL} />
      <ul>
        {users.map((u) => (
          <li key={u.id}>{u.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
