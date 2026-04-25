import { useState, useMemo } from "react";
import useFetch from "./hooks/useFetch";
import { getUsers } from "./services/userService";
import UserList from "./components/UserList";
import SearchInput from "./components/SearchInput";
import "./styles.css";

export default function Users() {
  const { data, loading, error } = useFetch(getUsers);
  const [search, setSearch] = useState("");

  const filteredUsers = useMemo(() => {
    return data.filter((user) =>
      user.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [data, search]);

  if (loading) return <p>Загрузка...</p>;
  if (error) return <p>Ошибка: {error}</p>;

  return (
    <div className="container">
      <h2 className="title">Список пользователей</h2>

      <SearchInput value={search} onChange={setSearch} />

      <UserList users={filteredUsers} />
    </div>
  );
}