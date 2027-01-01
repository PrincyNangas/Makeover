
import Logosection from "./LogoSection"
import "./Header.css";
import SearchSection from "./SearchSection";

const Header = () => {
  return (
    <header className="header">
      <Logosection />
      <SearchSection />
    </header>
  )
}

export default Header

