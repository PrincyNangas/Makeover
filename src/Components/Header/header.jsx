import LogoSection from "./LogoSection";
import SearchSection from "./SearchSection";
import "./Header.css";

const Header = () => {
  return (
    <header className="header">
      <LogoSection />
      <SearchSection />
    </header>
  );
};

export default Header;