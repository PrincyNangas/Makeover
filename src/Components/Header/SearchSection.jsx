import Icons from "../../Common/Icons"

const SearchSection = () => {
  return (
    <div className="Search-section">
      <div className="Search-Box">
        <input type="search" placeholder="Search..." aria-label="Search" />
      </div>
      <button className="Search-btn" type="button" aria-label="Search">
        <Icons name="search" size={18} />
      </button>
    </div>
  )
}

export default SearchSection
