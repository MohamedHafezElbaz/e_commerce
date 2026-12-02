import { useContext, useEffect, useState } from "react";

import { FaStarHalfAlt, FaStar, FaCheck } from "react-icons/fa";
import { FaCartPlus, FaRegHeart, FaHeart, FaShare } from "react-icons/fa6";

import { Link, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import SlideProduct from "../components/section2/SlideProduct";
import { CartContext } from "../components/context/CartContextValue";
import PageTransition from "../components/PageTransition";

type Product = {
  id: number;
  thumbnail: string;
  discountPercentage: number;
  title: string;
  description: string;
  images: string[];
  rating: number;
  price: number;
  availabilityStatus: string;
  brand: string;
  category: string;
  relatedProducts: string;
  products: Product[];
};

const ProductDetails = () => {
  const { id } = useParams();
  // useParams بتخلينى اوصل لل id بتاعة العنصر وبعدين اعمل الى انا عايزه بقى
  console.log(id);

  const { AddToCard, cartitems, AddToFavorite, favoriteItems } = useContext(CartContext);

  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);

  // أثناء تحميل بيانات المنتج تكون product تساوي null، لذلك نتحقق منها قبل قراءة id.
  const isInCart = product
    ? cartitems.some((item) => item.id === product.id)
    : false;
  const isInFavorites = product ? favoriteItems.includes(product.id) : false;

  useEffect(() => {
    const FetchProduct = async () => {
      try {
        const response = await fetch(`https://dummyjson.com/products/${id}`);
        const data = await response.json();
        setProduct(data);
      } catch (error) {
        console.error("Error fetching product:", error);
      }
    };
    FetchProduct();
  }, [id]);

  useEffect(() => {
    const fetchProduct = async () => {
      if (!product) return; // لو المنتج موجود بالفعل، متعملش fetch تاني
      try {
        const response = await fetch(
          `https://dummyjson.com/products/category/${product.category}`,
        );
        const data = await response.json();
        setRelatedProducts(data.products);
      } catch (error) {
        console.error("Error fetching product:", error);
      }
    };
    fetchProduct();
  }, [product]);
  console.log(relatedProducts);

  if (!product) {
    return (
      <p className="text-3xl flex items-center justify-center  ">
        Product not found
      </p>
    );
  }

  const fullStars = Math.floor(product.rating);
  const hasHalfStar = product.rating - fullStars >= 0.25;
  // مثلًا تقييم 4.5 يعرض 4 نجوم كاملة ونصف نجمة.

  return (
    <PageTransition key={product.id}>
      <div>
        <article className="product-details-layout mx-auto grid w-3/4 max-w-350 items-center gap-10 py-10">
          <div className="product-gallery">
            <img src={product.images[0]} id="bigImage" alt={product.title} />
            <div className="flex content-between  ">
              {product.images.map((image, index) => (
                <img
                  className="w-[35%] mt-10  coursor-pointer rounded-md border border-gray-200 transition duration-300 hover:border-primary hover:shadow-lg "
                  key={index}
                  src={image}
                  alt={`${product.title} ${index + 1}`}
                  onClick={() =>
                    document
                      .getElementById("bigImage")
                      ?.setAttribute("src", image)
                  }
                  // اخر سطر ده بيخلى لما اضغط على صورة مصغرة تتغير الصورة الكبيرة الى الصورة المصغرة اللى ضغطت عليها
                />
              ))}
            </div>
          </div>

          <div className="product-info text-primary">
            <h1 className="text-2xl font-bold">{product.title}</h1>

            <div
              className="flex items-center my-2 gap-0.5 py-2 text-yellow-400"
              aria-label={`Rating: ${product.rating} out of 5`}
            >
              {Array.from({ length: 5 }, (_, index) => {
                if (index < fullStars) return <FaStar key={index} />;
                if (index === fullStars && hasHalfStar)
                  return <FaStarHalfAlt key={index} />;
                return <FaStar key={index} className="text-gray-300" />;
              })}
            </div>
            <div>
              <p className="text-2xl font-bold">${product.price}</p>

              <h4 className="my-2.5">
                availability :{" "}
                <span className="text-text-color">
                  {product.availabilityStatus}
                </span>
              </h4>
              <h4>
                Brand : <span className="text-text-color">{product.brand}</span>
              </h4>
              <p className="my-5">{product.description}</p>
            </div>

            <button
              className={
                isInCart
                  ? " btn_main  py-2.5 px-4.5 rounded-3xl cursor-not-allowed bg-gray-400 text-white flex gap-2.5 items-center opacity-60 "
                  : " btn_main"
              }
              type="button"
              aria-label="Add to cart"
              disabled={isInCart}
              onClick={() => {
                if (isInCart) return;
                AddToCard(product);
                toast.custom(
                  (t) => (
                    <div
                      role="status"
                      className={`flex w-[min(22rem,calc(100vw-2rem))] items-center gap-3 rounded-xl border border-border-color bg-white p-4 shadow-xl transition-all duration-300 ${
                        t.visible
                          ? "translate-y-0 opacity-100"
                          : "translate-y-2 opacity-0"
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
              {isInCart ? <FaCheck /> : <FaCartPlus />}
              {isInCart ? "Item in Cart" : "Add to Cart"}
            </button>
            {/* زرار ال add to cart */}

            <button
              type="button"
              aria-label={isInFavorites ? "Already in favorites" : "Add to favorites"}
              title={isInFavorites ? "Already in favorites" : "Add to favorites"}
              disabled={isInFavorites}
              onClick={() => AddToFavorite(product)}
              className="mt-5 mr-7 disabled:cursor-not-allowed"
            >
              {isInFavorites ? (
                <FaHeart className="h-6 w-6 cursor-not-allowed text-red-500" />
              ) : (
                <FaRegHeart className="h-6 w-6 cursor-pointer transition hover:scale-125" />
              )}
            </button>
            <button type="button" aria-label="Share product">
              <FaShare className="cursor-pointer mt-5 hover:scale-125 transition rounded-full w-6 h-6 " />
            </button>
          </div>
        </article>

        <br />

        <br />

        <SlideProduct title={product.category} products={relatedProducts} />
      </div>
    </PageTransition>
  );
};

export default ProductDetails;
