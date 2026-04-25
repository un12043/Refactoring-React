export default function SearchInput({ value, onChange }) {
  return (
    <input
      className="input"
      placeholder="Поиск пользователя..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}