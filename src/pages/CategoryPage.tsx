import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import PageTransition from "../components/PageTransition";
import CardProduct from "../components/section2/CardProduct";
import type { Product } from "../components/section2/SlideProduct";

type CategoryResponse = {
  products: Product[];
  total: number;
};

const CategoryPage = () => {
  const { category = "" } = useParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    const getCategoryProducts = async () => {
      setIsLoading(true);
      setHasError(false);

      try {
        const response = await fetch(
          `https://dummyjson.com/products/category/${encodeURIComponent(category)}`,
          { signal: controller.signal },
        );

        if (!response.ok) throw new Error("Could not load category products");

        const data: CategoryResponse = await response.json();
        setProducts(data.products);
      } catch (error) {
        if (controller.signal.aborted) return;
        console.error("Error fetching category products:", error);
        setProducts([]);
        setHasError(true);
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    };

    getCategoryProducts();
    return () => controller.abort();
  }, [category]);

  const categoryTitle = category
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  return (
    <PageTransition>
      <main className="mx-auto min-h-[60vh] w-3/4 max-w-350 py-8 sm:py-10">
        <div className="relative border-b border-gray-300 pb-4 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-25 after:bg-primary">
          <h1 className="text-2xl font-bold text-primary">
            {categoryTitle} : {isLoading ? "…" : products.length}
          </h1>
          <p className="pt-2 text-gray-500">
            Explore our {categoryTitle.toLowerCase()} collection and find the right product for you.
          </p>
        </div>

        {isLoading ? (
          <p className="py-16 text-center text-gray-500" role="status">
            Loading products…
          </p>
        ) : hasError ? (
          <p className="py-16 text-center text-gray-500" role="alert">
            We couldn’t load these products. Please try again.
          </p>
        ) : products.length === 0 ? (
          <p className="py-16 text-center text-gray-500">
            No products were found in this category.
          </p>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {products.map((product) => (
              <CardProduct key={product.id} product={product} />
            ))}
          </div>
        )}
      </main>
    </PageTransition>
  );
};

export default CategoryPage;
