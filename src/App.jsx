import { Routes, Route } from "react-router-dom";
import Login from "./Login";
import Admin from "./Admin/admin";
import { useState } from "react";
import Register from "./Registration/registration";
function App() {
  const [users, setUsers] = useState([]);

  const addUser = (user) => {
    setUsers([...users, user]); // add new user to users array
  };

  const deleteUser = (id) => {
    setUsers(users.filter((user) => user.id !== id)); // remove user by id
  };

  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register addUser={addUser} />} />
      <Route
        path="/admin"
        element={<Admin users={users} deleteUser={deleteUser} />}
      />
    </Routes>
  );
}

export default App;
