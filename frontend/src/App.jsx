import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState("");

  const API_URL = "http://localhost:5000/api/notes";

  // Fetch notes
  useEffect(() => {
    axios.get(API_URL).then(res => setNotes(res.data));
  }, []);

  // Add note
  const addNote = async () => {
    if (!text) return;
    const res = await axios.post(API_URL, { text });
    setNotes([...notes, res.data]);
    setText("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Notes App</h2>

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter note"
      />
      <button onClick={addNote}>Add</button>

      <ul>
        {notes.map((note) => (
          <li key={note._id}>{note.text}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;