import { useDeferredValue, useState } from "react";

export default function UserDeferedValue({ users }) {
  const [username, setUsername] = useState("");
  const deferredUsername = useDeferredValue(username);

  const isTaken = users.includes(deferredUsername);
  console.log("Rendering with username:", deferredUsername, "Taken:", isTaken, users.includes(deferredUsername));
  return (
    <>
      <input
        placeholder="Username"
        onChange={e => setUsername(e.target.value)}
      />

      {deferredUsername && (
        <p>
          {isTaken ? "❌ Username taken" : "✅ Available"}
        </p>
      )}
    </>
  );
}
