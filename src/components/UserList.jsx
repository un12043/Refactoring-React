export default function UserList({ users }) {
  return (
    <div>
      {users.map((user) => (
        <div key={user.id} className="user">
          <p>{user.name}</p>
        </div>
      ))}
    </div>
  );
}