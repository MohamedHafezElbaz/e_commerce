import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowLeft, FaHeart, FaTrash } from "react-icons/fa";
import { CartContext } from "../components/context/CartContextValue";
import PageTransition from "../components/PageTransition";
import CardProduct from "../components/section2/CardProduct";
import type { Product } from "../components/section2/SlideProduct";

const Favorite = () => {
  const { favoriteItems, RemoveFromFavorite } = useContext(CartContext);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const favoriteIds = favoriteItems.join(",");

  useEffect(() => {
    const controller = new AbortController();

    const fetchFavoriteProducts = async () => {
      if (!favoriteIds) {
        setProducts([]);
        setLoading(false);
        setError("");  
        return;
      }

      setLoading(true);
      setError("");

      try {
        const results = await Promise.all(
          favoriteIds.split(",").map(async (id) => {
            const response = await fetch(`https://dummyjson.com/products/${id}`, {
              signal: controller.signal,
            });
            if (!response.ok) throw new Error("Could not load favorite products");
            return (await response.json()) as Product;
          }),
        );

        if (!controller.signal.aborted) setProducts(results);
      } catch (fetchError) {
        if (controller.signal.aborted) return;
        console.error("Error fetching favorite products:", fetchError);
        setError("We couldn't load your favorites. Please try again.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    void fetchFavoriteProducts();
    return () => controller.abort();
  }, [favoriteIds]);

  return (
    <PageTransition>
      <main className="mx-auto min-h-[60vh] w-3/4 max-w-350 py-8 sm:py-10">
        <div className="relative border-b border-gray-300 pb-4 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-25 after:bg-primary">
          <h1 className="text-2xl font-bold text-primary">
            My Favorites : {favoriteItems.length}
          </h1>
          <p className="pt-2 text-gray-500">
            Products you have saved to your favorites.
          </p>
        </div>

        {loading ? (
          <p className="py-16 text-center text-gray-500" role="status">
            Loading favorites...
          </p>
        ) : error ? (
          <p className="py-16 text-center text-gray-500" role="alert">
            {error}
          </p>
        ) : products.length === 0 ? (
          <div className="flex min-h-64 flex-col items-center justify-center text-center">
            <FaHeart className="mb-4 text-4xl text-primary/30" />
            <h2 className="text-xl font-semibold text-primary">
              Your favorites are empty
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              Add a product using the heart button and it will appear here.
            </p>
            <Link to="/" className="btn_main mt-5">
              <FaArrowLeft /> Continue shopping
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {products.map((product) => (
              <div key={product.id} className="flex flex-col gap-2">
                <CardProduct product={product} />
                <button
                  type="button"
                  onClick={() => RemoveFromFavorite(product.id)}
                  aria-label={`Remove ${product.title} from favorites`}
                  className="flex items-center justify-center gap-2 rounded-md border border-primary/20 py-2 text-sm text-primary transition hover:bg-red-50 hover:text-red-600"
                >
                  <FaTrash /> Remove from favorites
                </button>
              </div>
            ))}
          </div>
        )}
      </main>
    </PageTransition>
  );
};

export default Favorite;
