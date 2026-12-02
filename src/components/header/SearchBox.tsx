import { useEffect, useRef, useState } from "react";
import { FaSearch } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

type SearchSuggestion = {
  id: number;
  title: string;
};

type SearchResponse = {
  products: SearchSuggestion[];
};

const SearchBox = () => {
  const [search, setSearch] = useState("");
  const [suggestionState, setSuggestionState] = useState<{
    query: string;
    products: SearchSuggestion[];
  }>({ query: "", products: [] });
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const requestId = useRef(0);

  useEffect(() => {
    const query = search.trim();
    if (query.length < 2) return;

    const controller = new AbortController();
    const currentRequest = ++requestId.current;
    const timeoutId = window.setTimeout(async () => {
      try {
        const response = await fetch(
          `https://dummyjson.com/products/search?q=${encodeURIComponent(query)}&limit=5`,
          { signal: controller.signal },
        );
        if (!response.ok) throw new Error("Could not load suggestions");

        const data: SearchResponse = await response.json();
        if (currentRequest === requestId.current) {
          setSuggestionState({ query, products: data.products ?? [] });
          setIsOpen(true);
        }
      } catch (error) {
        if (controller.signal.aborted) return;
        console.error("Error fetching search suggestions:", error);
        setSuggestionState({ query, products: [] });
        setIsOpen(false);
      }
    }, 300);

    return () => {
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, [search]);

  const suggestions =
    suggestionState.query === search.trim() ? suggestionState.products : [];

  const goToSearch = (term = search) => {
    const query = term.trim();
    if (!query) return;
    setSearch(query);
    setIsOpen(false);
    navigate(`/search?q=${encodeURIComponent(query)}`);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    goToSearch();
  };

  return (
    <div className="search-box relative">
      <form onSubmit={handleSubmit} className="form flex">
        <input
          type="search"
          id="search"
          name="search"
          placeholder="Search for products..."
          className="h-11 w-110 py-1.5 pr-4 pl-5 text-primary"
          value={search}
          autoComplete="off"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={isOpen && suggestions.length > 0}
          aria-controls="product-search-suggestions"
          onFocus={() => suggestions.length > 0 && setIsOpen(true)}
          onChange={(event) => setSearch(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Escape") setIsOpen(false);
          }}
        />
        <button
          type="submit"
          aria-label="Search products"
          className="flex h-11 w-15 cursor-pointer items-center justify-center rounded-[0_30px_30px_0] bg-primary text-white"
        >
          <FaSearch />
        </button>
      </form>

      {isOpen && suggestions.length > 0 && (
        <ul
          id="product-search-suggestions"
          role="listbox"
          className="absolute left-0 right-0 top-full z-60 mt-1 max-h-80 overflow-y-auto rounded-md border border-gray-200 bg-white py-1 shadow-lg"
        >
          {suggestions.map((product) => (
            <li key={product.id} role="option" aria-selected="false">
              <button
                type="button"
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => goToSearch(product.title)}
              className="w-full px-4 py-2 text-left text-sm text-yellow-600 hover:bg-gray-100"
              >
                <span className="block truncate">
                  {product.title}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SearchBox;
