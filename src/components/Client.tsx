import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";

export default function Clients() {
  return (
    <section className="py-16 container-custom">
      <div className="bg-[#f4f5f6] p-8 rounded">
        <h2 className="mb-4 text-3xl font-bold text-[#254d4d] text-center">
          What Our Happy Client Say
        </h2>
        <p className="text-lg text-[#737373] text-center">
          Testimonials Highlighting Our Commitment to Quality, Exceptional
          Service, and Customer Satisfaction
        </p>

        <div className="mt-8">
          <Swiper
            modules={[Autoplay, Navigation, Pagination]}
            loop={true}
            spaceBetween={30}
            slidesPerView={1}
            autoplay={{
              delay: 3000, // 3s delay
              disableOnInteraction: false, // keep autoplay after manual scroll
            }}
            navigation
            pagination={{ clickable: true }}
          >
            <SwiperSlide>
              <div className="grid gap-4 max-w-3xl mx-auto text-center">
                <img
                  src="/assets/user-1.jpg"
                  alt="user"
                  className="mx-auto max-w-[250px]"
                />
                <p className="italic text-[#737373]">
                  Fugo.shop transformed my living space with their beautiful and
                  affordable furniture. The 5% cashback was a delightful bonus!
                </p>
                <h4 className="text-lg font-semibold">David Miller</h4>
                <h5 className="text-sm text-[#737373]">Real Estate Agent</h5>
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="grid gap-4 max-w-3xl mx-auto text-center">
                <img
                  src="/assets/user-2.jpg"
                  alt="user"
                  className="mx-auto max-w-[250px]"
                />
                <p className="italic text-[#737373]">
                  Exceptional quality and service! The furniture is stunning,
                  and the 30-day payment terms made it incredibly convenient.
                </p>
                <h4 className="text-lg font-semibold">Sarah Thompson</h4>
                <h5 className="text-sm text-[#737373]">Interior Designer</h5>
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="grid gap-4 max-w-3xl mx-auto text-center">
                <img
                  src="/assets/user-3.jpg"
                  alt="user"
                  className="mx-auto max-w-[250px]"
                />
                <p className="italic text-[#737373]">
                  The 30-day terms made it easy for us to furnish our new home
                  without financial stress. Highly recommended!
                </p>
                <h4 className="text-lg font-semibold">Michael Lee</h4>
                <h5 className="text-sm text-[#737373]">Entrepreneur</h5>
              </div>
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    </section>
  );
}
