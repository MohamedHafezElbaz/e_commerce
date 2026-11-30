import CardProduct from "./CardProduct";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

export interface Product {
  id: number;
  title: string;
  thumbnail: string;
  price: number;
  rating: number;
  discountPercentage: number;
}

interface SlideProductProps {
  title: string;
  products: Product[];
}

const SlideProduct = ({ title, products }: SlideProductProps) => {
  return (
    <section className="mx-auto w-3/4 max-w-350 mb-10">
      <div className="relative border-b border-gray-300 pb-3 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-25 after:bg-primary">
        <h2 className="text-2xl font-bold text-primary">{title}</h2>
        <p className="pt-2">Add bestselling products to weekly line up</p>
      </div>

      <Swiper
        slidesPerView={1}
        spaceBetween={16}
        navigation
        modules={[Navigation]}
        breakpoints={{
          480: { slidesPerView: 2 },
          720: { slidesPerView: 3 },
          960: { slidesPerView: 4 },
          1200: { slidesPerView: 5 },
        }}
        className="pt-5!"
      >
        {products.map((product) => (
          <SwiperSlide key={product.id} className="h-auto! items-stretch!">
            <CardProduct product={product} />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default SlideProduct;
