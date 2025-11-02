import React, { useEffect, useRef, useState } from "react";
import "./sponsors.css"
const Sponsors = () => {
  const wrapperRef = useRef(null); // Reference for swiper-wrapper
  const sponsors = [
    { src: "assets/images/Sponsors/Sponsor-1.png", alt: "Sponsor-1" },
    { src: "assets/images/Sponsors/Sponsor-2.png", alt: "Sponsor-2" },
    { src: "assets/images/Sponsors/Sponsor-3.png", alt: "Sponsor-3" },
    { src: "assets/images/Sponsors/Sponsor-4.png", alt: "Sponsor-4" },
    { src: "assets/images/Sponsors/Sponsor-5.png", alt: "Sponsor-5" },
    { src: "assets/images/Sponsors/Sponsor-6.png", alt: "Sponsor-6" },
    { src: "assets/images/Sponsors/Sponsor-7.png", alt: "Sponsor-7" },
    { src: "assets/images/Sponsors/Sponsor-8.png", alt: "Sponsor-8" },
  ];
  const [currentIndex, setCurrentIndex] = useState(0); // Track current sponsor

  useEffect(() => {
    const interval = setInterval(() => {
      handleNext(); // Autoplay functionality
    }, 5000);

    return () => clearInterval(interval); // Clear interval on unmount
  }, [currentIndex]);

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % sponsors.length);
    updateSlidePosition((currentIndex + 1) % sponsors.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? sponsors.length - 1 : prevIndex - 1
    );
    updateSlidePosition(
      currentIndex === 0 ? sponsors.length - 1 : currentIndex - 1
    );
  };

  const updateSlidePosition = (index) => {
    if (wrapperRef.current) {
      const offset = -index * 100; // Calculate translateX value
      wrapperRef.current.style.transform = `translateX(${offset}%)`;
      wrapperRef.current.style.transition = "transform 0.5s ease-in-out"; // Smooth transition
    }
  };

  return (
    <section className="sponsors">
      <div className="box-container">
      <div className="swiper-container sponser-slider">
        <div className="swiper-wrapper" ref={wrapperRef}>
          {sponsors.map((sponsor, index) => (
            <div className="sponsor-item swiper-slide" key={index}>
              <img src={sponsor.src} alt={sponsor.alt} />
            </div>
          ))}
        </div>

        
      </div>
      </div>
    </section>
  );
};

export default Sponsors;
