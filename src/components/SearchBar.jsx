export default function SearchBar({ search, onSearch }) {
  return (
    <input
      type="text"
      placeholder="Search Projects"
      value={search}
      onChange={(e) => onSearch(e.target.value)}
    />
  );
}