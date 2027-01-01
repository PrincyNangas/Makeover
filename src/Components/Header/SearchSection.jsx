const SearchSection = () => {
  return (
    <div className="Search-section">
      <div className="Search-Box">
        <input type="search" placeholder="Search products by name..." aria-label="Search products" />
      </div>
      <button className="Search-btn" type="button" aria-label="Search">
        <i className="fa fa-search" aria-hidden="true" />
      </button>
    </div>
  )
}

export default SearchSection
