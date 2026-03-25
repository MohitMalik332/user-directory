
function SearchBar({ setSearch }) {
  return (
    <input 
      className="search-box"
      type="text" 
      placeholder="Search by name or email..."
      onChange={(e) => setSearch(e.target.value)}
    />
  )
}

export default SearchBar;