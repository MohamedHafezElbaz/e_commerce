// import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

import testImage from "../../assets/img/banner_Hero1.jpg";
import testImage2 from "../../assets/img/banner_Hero2.jpg";
import testImage3 from "../../assets/img/banner_Hero3.jpg";

// import required modules
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import SliderTest from "./SliderTest";

function SliderSwiper() {
  return (
    <>
      <div className="hero-slider relative mt-7 mb-20 w-3/4 mx-auto">
        <div>
          <Swiper
            spaceBetween={30}
            centeredSlides={true}
            autoplay={{
              delay: 2000,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
            }}
            navigation={true}
            modules={[Autoplay, Pagination, Navigation]}
            className="mySwiper hero-swiper h-125"
          >
            <SwiperSlide>
              <SliderTest
                h4="Introducing The New"
                h3="microsoft Xbox " 
                p="Windows Xp/10/7/8 Ps3 , Tv Box"
                image={testImage}
              />
            </SwiperSlide>

            <SwiperSlide>
              <SliderTest
                h4="Introducing The New"
                h3="microsoft Xbox " 
                p="Windows Xp/10/7/8 Ps3 , Tv Box"
                image={testImage2}
              />
            </SwiperSlide>

            <SwiperSlide>
              <SliderTest
                h4="Introducing The New"
                h3="microsoft Xbox " 
                p="Windows Xp/10/7/8 Ps3 , Tv Box"
                image={testImage3}
              />
            </SwiperSlide>
          </Swiper>
        </div>

        {/* هنا انا عملت كومبوننت اسمه SliderTest وبقيت بستدعيه ومررت بروبس */}
      </div>
    </>
  );
}

export default SliderSwiper;
