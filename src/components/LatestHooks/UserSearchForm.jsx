import { useState, useTransition } from "react";

function UserSearchForm({ users }) {
  const [query, setQuery] = useState("");
  const [filtered, setFiltered] = useState(users);
  const [isPending, startTransition] = useTransition();

  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);

    startTransition(() => {
      setFiltered(
        users.filter(u =>
          u.name.toLowerCase().includes(value.toLowerCase())
        )
      );
    });
  };

  return (
    <>
      <input
        placeholder="Search user"
        value={query}
        onChange={handleChange}
      />

      {isPending && <p>Filtering...</p>}

      {filtered.map(user => (
        <div key={user.id}>{user.name}</div>
      ))}
    </>
  );
}
export default UserSearchForm;