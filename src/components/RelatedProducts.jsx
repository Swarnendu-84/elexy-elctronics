import { useParams } from "react-router";
import { UseData } from "../api/AllproductsContext";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import ProductCard from "./ProductCard";

function RelatedProducts() {
  const { products } = UseData();
  const { id } = useParams();
  const productId = parseInt(id, 10);

  const product = products.find((p) => p.id === productId);

  const relatedProduct = products.filter(
    (p) => p.name === product.name && p.id !== product.id
  );

  return (
    <>
      {relatedProduct.length > 0 && (
        <div className="max-w-[1140px] mx-auto my-5 px-4">
          <div className="flex flex-row justify-between items-center mb-8">
            <div className="heading">
              <h2 className="text-2xl sm:text-3xl md:text-3xl font-bold text-left uppercase">
                Similar Products
              </h2>
            </div>
          </div>

          <Swiper
            modules={[Autoplay]}
            spaceBetween={30}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            loop={true}
            breakpoints={{
              0: {
                slidesPerView: 2,
              },
              640: {
                slidesPerView: 3,
              },
              1024: {
                slidesPerView: 4,
              },
            }}
          >
            {relatedProduct.map((product, index) => (
              <SwiperSlide key={index}>
                <ProductCard product={product} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      )}
    </>
  );
}

export default RelatedProducts;
