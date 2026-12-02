import { Link } from "react-router-dom"
import Logo from "../../assets/img/Hafez Store.jpg"
import { CiHeart } from "react-icons/ci";
import { FiShoppingCart } from "react-icons/fi";
import { CartContext } from "../context/CartContextValue";
import { useContext } from "react";
import SearchBox from "./SearchBox";

const TopHeader = () => {

        const { cartitems, favoriteItems } = useContext(CartContext);
  return (
    <header>

        <div className="site-header-inner">
            {/* container عشان يخلى فى مسافة من اليمين والشمال */}
            <Link className="site-logo" to="/"> <img src={Logo} alt="Hafez Store" /></Link>
            {/* ده كده اللوجو الى عالشمال */}

                <SearchBox/>           
            {/* ده الانبوت والايقون الى فى النص  */}

            <div className="flex gap-7">
                <Link to="/favorite" aria-label="Favorites" className="icon">
                    <CiHeart className="text-3xl" />
                    <span className="cart">{favoriteItems.length}</span>
                </Link>
                <div className="icon">
                    <Link to={"/cart"}>
                    <FiShoppingCart className="text-3xl"/>
                    <span className="cart">{cartitems.length}</span>
                    </Link>
                </div>
            </div>
            {/* الايقونز الى عاليمين */}
        </div>
      
    </header>
  )
}

export default TopHeader
