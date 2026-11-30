import axios from "axios";
import { useEffect, useState } from "react";
import SliderSwiper from "../components/header/SliderSwiper";
import SlideProduct, {
  type Product,
} from "../components/section2/SlideProduct";
import PageTransition from "../components/PageTransition";

const categories = [
  { slug: "laptops", title: "Laptops" },
  { slug: "mens-watches", title: "Men's watches" },
  { slug: "sports-accessories", title: "Sports accessories" },
  { slug: "tablets", title: "Tablets" },
];

interface CategoryResponse {
  products: Product[];
}

function Home() {
  const [productsByCategory, setProductsByCategory] = useState<Product[][]>([]);

  useEffect(() => {
    const fetchProducts = async () => {
      // نطلب المنتجات لكل الفئات في نفس الوقت لتظهر الصفوف أسرع.
      const products = await Promise.all(
        categories.map(async (category) => {
          try {
            const response = await axios.get<CategoryResponse>(
              `https://dummyjson.com/products/category/${category.slug}`,
            );
            return response.data.products;
          } catch (error) {
            console.error(`Could not load ${category.title}:`, error);
            return [];
          }
        }),
      );

      setProductsByCategory(products);
    };

    fetchProducts();
  }, []);

  return (
    <PageTransition>
      <main className="space-y-14 py-10">
      <SliderSwiper />
      {/* كل صف يأخذ منتجات الفئة التي لها نفس ترتيبه في القائمة بالأعلى. */}
      {categories.map((category, index) => (
        <SlideProduct
          key={category.slug}
          title={category.title}
          products={productsByCategory[index] || []}
        />
      ))}
    </main>
    </PageTransition>
  );
}

export default Home;
