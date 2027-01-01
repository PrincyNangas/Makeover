import {
  FiSearch,
  FiShoppingBag,
  FiUser,
  FiHeart,
  FiMenu,
  FiX,
  FiChevronDown,
  FiChevronRight,
  FiChevronLeft,
  FiSliders,
  FiShare2,
  FiEye,
  FiCamera,
  FiPlayCircle,
  FiTag,
  FiGift,
  FiTruck,
  FiRotateCcw,
  FiPackage,
  FiMapPin,
  FiBell,
  FiHelpCircle,
  FiPlus,
  FiMinus,
  FiTrash2,
  FiCheckCircle,
  FiShield,
  FiAward,
  FiStar,
  FiSun,
  FiMoon,
  FiDroplet,
  FiInstagram,
  FiYoutube
} from "react-icons/fi";

import { HiOutlineSparkles } from "react-icons/hi2";
import { LuLeaf, LuRecycle } from "react-icons/lu";

import {
  GiLipstick,
  GiPerfumeBottle,
  GiNailPolish,
  GiMirrorMirror,
  GiHairStrands,
  GiEyeMakeup,
  GiSoap,
  GiCream,
  GiFlowerPot
} from "react-icons/gi";

import { PiHairDryer } from "react-icons/pi";


const Icons = ({name ,size=24}) => {
  const Iconlist = {
  // Navigation & Core E-Commerce
  search: FiSearch,
  bag: FiShoppingBag,
  profile: FiUser,
  wishlist: FiHeart,
  menu: FiMenu,
  close: FiX,
  chevronDown: FiChevronDown,
  chevronRight: FiChevronRight,
  chevronLeft: FiChevronLeft,
  filterSliders: FiSliders,

  // Beauty Categories (Menu & Category Cards)
  lipstick: GiLipstick,
  perfume: GiPerfumeBottle,
  nailPolish: GiNailPolish,
  mirror: GiMirrorMirror,
  hairCare: GiHairStrands,
  hairDryer: PiHairDryer,
  eyeMakeup: GiEyeMakeup,
  skincareCream: GiCream,
  cleanserSoap: GiSoap,
  botanicals: GiFlowerPot,

  // Skincare Routines & Claims
  sparkles: HiOutlineSparkles, // Best sellers, glow, new arrivals
  serum: FiDroplet,            // Hydration, serums, oils
  spf: FiSun,                  // Sun care, morning routine
  nightCare: FiMoon,           // Night creams, evening routine
  organic: LuLeaf,             // Vegan, clean beauty
  refillable: LuRecycle,       // Sustainable packaging
  dermatologistTested: FiShield,
  verified: FiCheckCircle,
  award: FiAward,

  // Product Page & Cart Actions
  star: FiStar,
  plus: FiPlus,
  minus: FiMinus,
  remove: FiTrash2,
  share: FiShare2,
  quickView: FiEye,
  virtualTryOn: FiCamera,
  tutorial: FiPlayCircle,
  promo: FiTag,
  giftSet: FiGift,

  // Shipping, Support & Socials
  shipping: FiTruck,
  returns: FiRotateCcw,
  subscription: FiPackage,
  storeLocator: FiMapPin,
  notify: FiBell,
  quizHelp: FiHelpCircle,
  instagram: FiInstagram,
  youtube: FiYoutube,
};
  const IconSelection = Iconlist[name] ;

  if (!IconComponent) {
    return null;
  }


  return (
    <div>
      <IconSelection size={size}/>
    </div>
  )
}

export default Icons
