import {
  FaStar,
  FaStarHalfAlt,
  FaCartPlus,
  FaRegHeart,
  FaHeart,
  FaShare,
  FaCheck,
} from "react-icons/fa";
import type { Product } from "./SlideProduct";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContextValue";
import { useContext } from "react";
import toast from "react-hot-toast";
import PageTransition from "../PageTransition";

export interface CardProductProps {
  product: Product;
  
}


const CardProduct = ({ product }: CardProductProps) => {
  const originalPrice = product.discountPercentage
    ? product.price / (1 - product.discountPercentage / 100)
    : null;
  // بنحسب السعر الأصلي بقسمة السعر الحالي على النسبة المتبقية بعد الخصم.

  const fullStars = Math.floor(product.rating);
  const hasHalfStar = product.rating - fullStars >= 0.25;
  // مثلًا تقييم 4.5 يعرض 4 نجوم كاملة ونصف نجمة.

  const { AddToCard, cartitems, AddToFavorite, favoriteItems } = useContext(CartContext);

  const isInCart = cartitems.some((item) => item.id === product.id);
  const isInFavorites = favoriteItems.includes(product.id);

  return (
    <PageTransition>
      <article className={`product ${isInCart ? "in-cart " : ""} group relative h-full w-full overflow-hidden rounded-md border border-gray-200 bg-white px-3 pt-4 pb-5 text-left transition duration-300 hover:border-primary hover:shadow-lg`} >

      <Link to={`/products/${product.id}`}> 

        <span
          className={`absolute left-[30%] flex gap-2 text-sm ${
            isInCart ? "top-6 duration-300" : "top-[-30%]"
          }`}
        >
          <FaCheck className="text-green-500" /> in Cart 
        </span>


        <div className="flex h-48 items-center justify-center">
          <img
            className="h-full! w-full! object-contain"
            src={product.thumbnail}
            alt={product.title}
            loading="lazy"
          />
        </div>
        <p className="mt-3 overflow-hidden text-ellipsis whitespace-nowrap text-base text-heading-color">
          {product.title}
        </p>
        <div
          className="flex items-center gap-0.5 py-2 text-yellow-400"
          aria-label={`Rating: ${product.rating} out of 5`}
        >
          {Array.from({ length: 5 }, (_, index) => {
            if (index < fullStars) return <FaStar key={index} />;
            if (index === fullStars && hasHalfStar)
              return <FaStarHalfAlt key={index} />;
            return <FaStar key={index} className="text-gray-300" />;
          })}
        </div>
        <div className="flex items-baseline gap-2">
          <strong className="text-xl text-primary">
            ${product.price.toFixed(2)}
          </strong>
          {originalPrice && (
            <del className="text-xs text-gray-500">
              ${originalPrice.toFixed(2)}
            </del>
          )}
        </div>
      </Link>

      <div className="absolute top-1/3 -right-12 flex flex-col gap-3 text-lg text-yellow-500 transition-all duration-300 group-hover:right-4 ">
        <button
          type="button"
          aria-label={isInCart ? "Already in cart" : "Add to cart"}
          title={isInCart ? "Already in cart" : "Add to cart"}
          disabled={isInCart}
          className="disabled:cursor-not-allowed"
          onClick={() => {
            if (isInCart) return;
            AddToCard(product);
            toast.custom(
              (t) => (
                <div
                  role="status"
                  className={`flex w-[min(22rem,calc(100vw-2rem))] items-center gap-3 rounded-xl border border-border-color bg-white p-4 shadow-xl transition-all duration-300 ${
                    t.visible ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
                  }`}
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <FaCheck aria-hidden="true" />
                  </span>
                  <img
                    src={product.thumbnail}
                    alt=""
                    className="h-12 w-12 shrink-0 rounded-md object-contain"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-primary">
                      {product.title}
                    </p>
                    <p className="text-sm text-gray-600">Added to cart</p>
                    <Link
                      to="/cart"
                      onClick={() => toast.dismiss(t.id)}
                      className="mt-2 inline-flex rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-heading-color hover:text-primary"
                    >
                      View Cart
                    </Link>
                  </div>
                  <button
                    type="button"
                    aria-label="Dismiss notification"
                    onClick={() => toast.dismiss(t.id)}
                    className="self-start text-xl leading-none text-gray-400 hover:text-primary"
                  >
                    ×
                  </button>
                </div>
              ),
              { duration: 4500 },
            );
          }}
        >
          {isInCart ? (
            <FaCheck className="cursor-not-allowed rounded-full bg-green-100 p-0.5 text-green-600" />
          ) : (
            <FaCartPlus className="cursor-pointer" />
          )}
        </button>
        <button
          type="button"
          aria-label={isInFavorites ? "Already in favorites" : "Add to favorites"}
          title={isInFavorites ? "Already in favorites" : "Add to favorites"}
          disabled={isInFavorites}
          onClick={() => AddToFavorite(product)}
          className="disabled:cursor-not-allowed"
        >
          {isInFavorites ? (
            <FaHeart className="cursor-not-allowed text-red-500" />
          ) : (
            <FaRegHeart className="cursor-pointer" />
          )}
        </button>
        <button type="button" aria-label="Share product">
          <FaShare className="cursor-pointer" />
        </button>
      </div>
    </article>
    </PageTransition>
  );
};

// الشرح: CartContext هو الـContext الذي نمرره إلى useContext، أما CartProvider فهو
// المكوّن الذي يحيط بالتطبيق؛ لذلك نصدر CartContext باسم مستقل ونستورد الاسم الصحيح هنا.
// كما أن البطاقة تستقبل product بالفعل، فنمرره للسلة مباشرةً بدل prop item غير المرسل.

export default CardProduct;
