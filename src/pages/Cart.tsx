import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaArrowLeft,
  FaMinus,
  FaPlus,
  FaShoppingBag,
  FaTrash,
} from "react-icons/fa";
import type { Product } from "../components/section2/SlideProduct";
import { CartContext } from "../components/context/CartContextValue";
import PageTransition from "../components/PageTransition";

const Cart = () => {
  const { cartitems, RemoveFromCart, UpdateCartQuantity } = useContext(CartContext);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const cartIds = cartitems.map((item) => item.id).join(",");

  useEffect(() => {
    let isCurrent = true;

    const fetchCartProducts = async () => {
      if (!cartIds) {
        setProducts([]);
        setLoading(false);
        setError("");
        return;
      }

      setLoading(true);
      setError("");

      try {
        // نطلب تفاصيل المنتجات الموجودة في السلة فقط باستخدام الـ IDs المحفوظة.
        const results = await Promise.all(
          cartIds.split(",").map(async (id) => {
            const response = await fetch(`https://dummyjson.com/products/${id}`);
            if (!response.ok) throw new Error("Could not load cart products");
            return (await response.json()) as Product;
          }),
        );

        if (isCurrent) setProducts(results);
      } catch {
        if (isCurrent) setError("We couldn't load your cart. Please try again.");
      } finally {
        if (isCurrent) setLoading(false);
      }
    };

    void fetchCartProducts();
    return () => {
      isCurrent = false;
    };
  }, [cartIds]);

  const total = products.reduce((sum, product) => {
    const quantity = cartitems.find((item) => item.id === product.id)?.quantity ?? 1;
    return sum + product.price * quantity;
  }, 0);

  return (
    <PageTransition>
      <main className="min-h-[calc(100vh-150px)] px-4 py-10 sm:py-14">
      <section className="mx-auto max-w-4xl rounded-md border border-primary/15 bg-white p-5 shadow-lg shadow-primary/10 sm:p-7">
        <div className="mb-6 flex items-center gap-3 border-b border-primary/10 pb-5">
          <span className="grid size-12 place-items-center rounded-full bg-primary text-xl text-text-color">
            <FaShoppingBag />
          </span>
          <div>
            <h1 className="text-2xl font-bold text-primary sm:text-3xl">Order Summary</h1>
            <p className="mt-1 text-sm text-gray-500">
              {cartitems.length} {cartitems.length === 1 ? "item" : "items"} in your cart
            </p>
          </div>
        </div>

        {/* ده الجزءالثابت فوق  */}

        {loading ? (
          <div className="grid min-h-52 place-items-center text-primary">
            Loading your cart...
          </div>
        
        ) : error ? (
          <div role="alert" className="rounded-xl bg-red-50 p-5 text-center text-red-700">
            {error}
          </div>
            // الجزء ده بتاع لو فى ايرور 
        ) : products.length === 0 ? (
          <div className="flex min-h-64 flex-col items-center justify-center text-center">
            <FaShoppingBag className="mb-4 text-4xl text-primary/30" />
            <h2 className="text-xl font-semibold text-primary">Your cart is empty</h2>
            <p className="mt-2 text-sm text-gray-500">Add a product and it will appear here.</p>
            <Link to="/" className="btn_main mt-5">
              <FaArrowLeft /> Continue shopping
            </Link>
            {/* الزرار ده بيرجعنى للهوم تانى  */}
          </div>
        //   لو السلة فاضية خالص 
        ) : (

          <>
            <div className="max-h-87.5 divide-y divide-primary/10 overflow-y-auto pr-1">
              {products.map((product) => (
                <article key={product.id} className="flex min-h-28 items-center gap-4 py-3 sm:gap-6">
                  <Link
                    to={`/products/${product.id}`}
                    className="grid size-20 shrink-0 place-items-center bg-bg-color p-2 sm:size-24"
                  >
                    <img
                      src={product.thumbnail}
                      alt={product.title}
                      className="h-full w-full object-contain"
                      loading="lazy"
                    />
                  </Link>
                                      {/* // دى الصورة المنتج بتودى على صفحة المنتج */}

                  <div className="min-w-0 flex-1">
                    <Link
                      to={`/products/${product.id}`}
                      className="line-clamp-2 font-semibold text-primary hover:text-heading-color sm:text-lg"
                    >
                      {product.title}
                    </Link>
                    {/* اسم العنصر ولو ضغط عليه يودينى صفحة المنتج */}
                    <p className="mt-2 font-bold text-primary">${product.price.toFixed(2)}</p>
                    <div className="mt-2 inline-flex items-center gap-2 rounded border border-primary/10 bg-bg-color p-1">
                      <button
                        type="button"
                        onClick={() =>
                          UpdateCartQuantity(
                            product.id,
                            (cartitems.find((item) => item.id === product.id)?.quantity ?? 1) - 1,
                          )
                        }
                        disabled={(cartitems.find((item) => item.id === product.id)?.quantity ?? 1) <= 1}
                        aria-label={`Decrease ${product.title} quantity`}
                        className="grid size-7 place-items-center rounded text-primary transition hover:bg-primary hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <FaMinus className="text-xs" />
                      </button>
                      {/* ده زرار طرح المنتج  */}
                      <span className="min-w-6 text-center font-semibold text-primary">
                        {cartitems.find((item) => item.id === product.id)?.quantity ?? 1}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          UpdateCartQuantity(
                            product.id,
                            (cartitems.find((item) => item.id === product.id)?.quantity ?? 1) + 1,
                          )
                        }
                        aria-label={`Increase ${product.title} quantity`}
                        className="grid size-7 place-items-center rounded text-primary transition hover:bg-primary hover:text-white"
                      >
                        <FaPlus className="text-xs" />
                      </button>
                      {/* ده زرار جمع المنتج  */}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => RemoveFromCart(product.id)}
                    aria-label={`Remove ${product.title} from cart`}
                    className="grid size-10 shrink-0 place-items-center rounded-lg text-primary/60 transition hover:bg-red-50 hover:text-red-600"
                  >
                    <FaTrash />
                  </button>
                  {/* ده زرار مسح المنتج من السلة */}
                </article>
              ))}
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-primary/15 pt-5 text-lg">
              <span className="font-medium text-gray-600">Total</span>
              <strong className="text-2xl text-primary">${total.toFixed(2)}</strong>
            </div>
            <button
              type="button"
              className="mt-6 w-full cursor-pointer rounded-md bg-primary py-4 text-lg font-bold text-white transition hover:bg-heading-color hover:text-primary"
            >
              Place order
            </button>
          </>
        )}
      </section>
    </main>
    </PageTransition>
  );
};

export default Cart;
