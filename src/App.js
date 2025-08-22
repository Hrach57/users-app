import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addUser, deleteUser } from "./userSlice";

function App() {
  const users = useSelector((state) => state.users);
  const [names, setNames] = useState("");
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (names && /^[a-zA-Z\s]+$/.test(names)) {
      dispatch(addUser({ id: Date.now(), name: names }));

      localStorage.setItem(
        "users",
        JSON.stringify([...users, { id: Date.now(), name: names }])
      );
      setNames("");
    } else {
      alert("Please enter a valid name");
      setNames("");
    }
  };

  const handleDelete = (id) => {
    dispatch(deleteUser(id));
  };

  return (
    <div className="d-flex mb-3 flex-column align-items-center">
      <h1>Users: {users.length}</h1>
      {users.length === 0 && <p>No users found</p>}
      <input
        className="form-control w-25"
        value={names}
        onChange={(e) => setNames(e.target.value)}
        placeholder="Enter the name"
      />
      <button className="btn btn-outline-info mt-2 mb-2" onClick={handleAdd}>
        Add user
      </button>

      <table className="table table-striped table-info">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDelete(user.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
