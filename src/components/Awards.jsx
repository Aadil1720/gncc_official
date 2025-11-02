import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

const Awards = () => {
  const awards = [
    {
      image: 'assets/images/Awards/Award-1.png',
      title: 'Ashes Series',
      year: '2000',
    },
    {
      image: 'assets/images/Awards/Award-2.png',
      title: 'Bash League',
      year: '2004',
    },
    {
      image: 'assets/images/Awards/Award-3.png',
      title: 'Super League',
      year: '2008',
    },
    {
      image: 'assets/images/Awards/Award-4.png',
      title: 'Country League',
      year: '2012',
    },
    {
      image: 'assets/images/Awards/Award-5.png',
      title: 'Ashes Series',
      year: '2016',
    },
    {
      image: 'assets/images/Awards/Award-6.png',
      title: 'Super League',
      year: '2020',
    },
    {
      image: 'assets/images/Awards/Award-5.png',
      title: 'Ashes Series',
      year: '2016',
    },
    {
      image: 'assets/images/Awards/Award-6.png',
      title: 'Super League',
      year: '2020',
    },
  ];

  return (
    <section className="awards linear-bg">
      <div className="heading">
        <h2>Awards</h2>
        <p>
          <i className="fa-solid fa-trophy" />
          Honors &amp; Achievements
          <i className="fa-solid fa-trophy" />
        </p>
      </div>
      <Swiper
        className="swiper-container award-slider"
        modules={[Pagination, Autoplay]}
        pagination={{ clickable: true, el: '.swiper-pagination7' }}
        spaceBetween={30} // Ensure there is space between the images
        slidesPerView={4} // Show 4 slides at a time
        loop={true}
        autoplay={{
          delay: 3000, // Change slide every 3 seconds
          disableOnInteraction: false, // Keep autoplay even if user interacts
        }}
      >
        {awards.map((award, index) => (
          <SwiperSlide className="swiper-slide award-item" key={index}>
            <img src={award.image} alt={`Award-${index + 1}`} />
            <h4>{award.title}</h4>
            <p>{award.year}</p>
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="swiper-pagination swiper-pagination7" />
      <div className="image">
        <img src="assets/images/Logo/Logo.png" alt="logo" />
      </div>
    </section>
  );
};

export default Awards;
