export default function SearchBar({ value, onChange }) {
  return (
    <div className="search-bar">
      <label className="search-bar__label" htmlFor="search-input">
        Search notifications
      </label>
      <input
        id="search-input"
        className="search-bar__input"
        type="search"
        placeholder="Search by name, type, or message"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  )
}
