import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginSuccess, logout } from "./features/authSlice";
import { fetchNotes, addNote } from "./features/notesSlice";

export default function App() {
  const dispatch = useDispatch();

  const { user, token, isLoggedIn } = useSelector((state) => state.auth);
  const notesState = useSelector((state) => state.notes);

  const [username, setUsername] = useState("prabesh");
  const [password, setPassword] = useState("1234");
  const [noteText, setNoteText] = useState("");

  const handleLogin = async () => {
    const res = await fetch("http://localhost:5001/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    if (!res.ok) {
      alert("Login failed");
      return;
    }

    const data = await res.json();
    dispatch(loginSuccess(data)); // dispatch action
  };

  const handleLogout = () => {
    dispatch(logout());
  };

  const handleLoadNotes = () => {
    dispatch(fetchNotes(token));
  };

  const handleAddNote = () => {
    if (!noteText.trim()) return;
    dispatch(addNote({ token, text: noteText }));
    setNoteText("");
  };

  return (
    <div style={{ fontFamily: "sans-serif", padding: 20, maxWidth: 600 }}>
      <h1>COMP3123 Lab 10 — Redux + JWT Demo</h1>

      {!isLoggedIn ? (
        <div>
          <h2>Login</h2>
          <input
            placeholder="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <br />
          <br />
          <input
            placeholder="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <br />
          <br />
          <button onClick={handleLogin}>Login (get JWT)</button>
          <p>
            <b>Demo account:</b> prabesh / 1234
          </p>
        </div>
      ) : (
        <div>
          <h2>Welcome, {user.username}</h2>
          <button onClick={handleLogout}>Logout</button>

          <hr />

          <button onClick={handleLoadNotes}>
            Load Protected Notes (JWT required)
          </button>

          {notesState.status === "loading" && <p>Loading...</p>}
          {notesState.error && (
            <p style={{ color: "red" }}>{notesState.error}</p>
          )}

          <ul>
            {notesState.list.map((n) => (
              <li key={n.id}>{n.text}</li>
            ))}
          </ul>

          <input
            placeholder="new note"
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
          />
          <button onClick={handleAddNote}>Add Note</button>
        </div>
      )}
    </div>
  );
}
