import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import PageTransition from "../components/PageTransition";
import CardProduct from "../components/section2/CardProduct";
import type { Product } from "../components/section2/SlideProduct";

type SearchResponse = {
  products: Product[];
  total: number;
};

const SearchBar = () => {
  const [searchParams] = useSearchParams();
  const query = (searchParams.get("q") ?? searchParams.get("query") ?? "").trim();
  const [searchState, setSearchState] = useState<{
    query: string;
    products: Product[];
    hasError: boolean;
  }>({ query: "", products: [], hasError: false });

  useEffect(() => {
    if (!query) return;

    const controller = new AbortController();

    const getSearchResults = async () => {
      try {
        const response = await fetch(
          `https://dummyjson.com/products/search?q=${encodeURIComponent(query)}`,
          { signal: controller.signal },
        );

        if (!response.ok) throw new Error("Could not load search results");

        const data: SearchResponse = await response.json();
        setSearchState({
          query,
          products: data.products ?? [],
          hasError: false,
        });
      } catch (error) {
        if (controller.signal.aborted) return;
        console.error("Error fetching search results:", error);
        setSearchState({ query, products: [], hasError: true });
      }
    };

    getSearchResults();
    return () => controller.abort();
  }, [query]);

  const isLoading = Boolean(query) && searchState.query !== query;
  const hasError = searchState.query === query && searchState.hasError;
  const products = searchState.query === query ? searchState.products : [];

  return (
    <PageTransition>
      <main className="mx-auto min-h-[60vh] w-3/4 max-w-350 py-8 sm:py-10">
        <div className="relative border-b border-gray-300 pb-4 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-25 after:bg-primary">
          <h1 className="text-2xl font-bold text-primary">
            Search results{query ? ` for "${query}"` : ""}
            {query && !isLoading && !hasError ? ` : ${products.length}` : ""}
          </h1>
          <p className="pt-2 text-gray-500">
            {query
              ? `Products matching "${query}".`
              : "Enter a product name in the search box to find what you need."}
          </p>
        </div>

        {isLoading ? (
          <p className="py-16 text-center text-primary text-2xl" role="status">
            Loading products...
          </p>
        ) : hasError ? (
          <p className="py-16 text-center text-primary text-2xl" role="alert">
            We couldn’t load these products. Please try again.
          </p>
        ) : !query ? null : products.length === 0 ? (
          <p className="py-16 text-center text-primary text-2xl font-bold"  role="alert">
            No products matched your search.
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

export default SearchBar;
