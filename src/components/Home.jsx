import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation,Autoplay } from 'swiper/modules';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import './Home.css'
const Home = () => {
  const slides = [
    {
      image: "assets/images/Home/home4.jpg",
      heading: "Excellence Through Unity!",
      description:
        "GNCC stands as a beacon of talent and skill in the cricketing world. Established to nurture and enhance the abilities of young cricketers, we are committed to excellence on and off the field.",
    },
    {
      image: "assets/images/Home/Home2.jpg",
      heading: "Passion, Precision, Performance!",
      description:
        "At GNCC, our mission is to foster a love for cricket while honing the skills of our players. Join us in our journey to become the most formidable team in the tournament.",
    },
    {
      image: "assets/images/Home/home3.jpg",
      heading: "Inspiring Greatness Together!",
      description:
        "GNCC is dedicated to providing a platform where young cricketers can thrive. Our goal is to bring out the best in each player, fostering a spirit of teamwork and excellence.",
    },
  ];

  return (
    <section className="home">
      <div className="swiper-container home-slider">
        <Swiper
          modules={[Navigation,Autoplay]}
          pagination={{ clickable: true, el: '.swiper-pagination1' }}
          spaceBetween={0} // Adjusted for one slide per frame
          slidesPerView={1} // One slide per frame
          navigation={true}
          nextEl=".swiper-button-next"
          prevEl=".swiper-button-prev"

          autoplay={{
            delay: 3500, // Slide transition interval in milliseconds
            disableOnInteraction: false, // Keep autoplay even after interaction
          }}
        >
          {slides.map((slide, index) => (
            <SwiperSlide className="swiper-slide home-item" key={index}>
              <img src={slide.image} alt={`Home Image ${index + 1}`} />
              <div className="content">
                <div className="text">
                  <h3>{slide.heading}</h3>
                  <p>{slide.description}</p>
                  <a href="pages/Contact/contact.html" className="btn-2">contact us</a>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="swiper-pagination swiper-pagination1" />
      </div>
    </section>
  );
};

export default Home;

