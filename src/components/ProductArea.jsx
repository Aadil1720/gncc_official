import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation } from 'swiper/modules';
import 'swiper/css/navigation';

const ProductArea = () => {
  const products = [
    { 
      src: "assets/images/Shop/Products/Product-1.jpg", 
      name: "Shoes", 
      price: "$35.00", 
      oldPrice: "$40.00" 
    },
    { 
      src: "assets/images/Shop/Products/Product-2.jpg", 
      name: "Bat", 
      price: "$35.00", 
      oldPrice: "$40.00" 
    },
    { 
      src: "assets/images/Shop/Products/Product-3.jpg", 
      name: "Helmet", 
      price: "$35.00", 
      oldPrice: "$40.00" 
    },
    { 
      src: "assets/images/Shop/Products/Product-4.jpg", 
      name: "Ball", 
      price: "$35.00", 
      oldPrice: "$40.00" 
    },
    { 
      src: "assets/images/Shop/Products/Product-5.jpg", 
      name: "Bottle", 
      price: "$35.00", 
      oldPrice: "$40.00" 
    },
    { 
      src: "assets/images/Shop/Products/Product-6.jpg", 
      name: "Wicket", 
      price: "$35.00", 
      oldPrice: "$40.00" 
    },
    { 
      src: "assets/images/Shop/Products/Product-7.jpg", 
      name: "Shoes", 
      price: "$35.00", 
      oldPrice: "$40.00" 
    },
    { 
      src: "assets/images/Shop/Products/Product-8.jpg", 
      name: "Wicket", 
      price: "$35.00", 
      oldPrice: "$40.00" 
    }
  ];

  return (
    <section className="products">
      <div className="heading">
        <h2>Our Products</h2>
        <p>
          <i className="fa-solid fa-baseball-bat-ball" />
          Gear & Merchandise
          <i className="fa-solid fa-baseball-bat-ball" />
        </p>
      </div>

      <div className="swiper-container product-slider">
        <Swiper
          modules={[Pagination, Navigation]}
          spaceBetween={30}
          slidesPerView={4}
          pagination={{ clickable: true, el: '.swiper-pagination' }}
          navigation={{
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev'
          }}
        >
          {products.map((product, index) => (
            <SwiperSlide className="swiper-slide product-item" key={index}>
              <div className="image">
                <div className="links-container">
                  <a href="pages/Shop/Cart.html">
                    <i className="cart fa-solid fa-cart-plus" />
                  </a>
                  <a href="pages/Shop/Wishlist.html">
                    <i className="fa-regular fa-heart" />
                  </a>
                  <a href="pages/Shop/Product-Details.html">
                    <i className="fa-solid fa-magnifying-glass" />
                  </a>
                </div>
                <img src={product.src} alt={`Product-${index + 1}`} />
              </div>
              <div className="content">
                <div className="price">
                  <a href="pages/Shop/Product-Details.html">
                    <h3>{product.name}</h3>
                  </a>
                  <p>{product.price} <span>{product.oldPrice}</span></p>
                </div>
                <div className="rating">
                  <i className="fa-solid fa-star" />
                  <i className="fa-solid fa-star" />
                  <i className="fa-solid fa-star" />
                  <i className="fa-solid fa-star" />
                  <i className="fa-regular fa-star" />
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="swiper-button-next"></div>
        <div className="swiper-button-prev"></div>
      </div>
    </section>
  );
};

export default ProductArea;
