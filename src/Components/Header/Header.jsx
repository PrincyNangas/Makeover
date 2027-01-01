import LogoSection from "./LogoSection";
import SearchSection from "./SearchSection";
import HeaderAction from "./HeaderAction";
import "./Header.css";

const Header = () => {
  return (
    <header className="header">
      <LogoSection />
      <SearchSection />
      <HeaderAction />
    </header>
  );
};

export default Header;