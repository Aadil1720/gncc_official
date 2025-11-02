import React from 'react'

const ProductDetails = () => {
  return (
    <section className="product-details">
    {/* ========== Product-Description Area (Start) ========== */}
    <div className="product-des">
      <div className="box-container">
        <div className="content">
          <div className="text">
            <div className="rating">
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
              <i className="fa-regular fa-star" />
            </div>
            <div className="intro">
              <div className="intro-info">
                <h3>cap</h3>
                <span>(4.5)10</span>
              </div>
              <div className="price">
                $35.00/- <span>$40.00</span>
              </div>
            </div>
            <p>
              Experience Ultimate Comfort And Style With Our Premium Unisex Cap.
              Crafted From High-Quality Cotton, This Cap Is Designed To Keep You
              Cool And Comfortable During All Your Outdoor Activities. The
              Adjustable Strap Ensures A Perfect Fit For Any Head Size, While The
              Breathable Fabric Allows For Maximum Airflow. Ideal For Spring,
              Summer, And Autumn, This Cap Is Perfect For Casual Wear, Sports, Or
              Outdoor Adventures. With Its Lightweight And Washable Design,
              Maintaining Your Cap Has Never Been Easier. Whether You're Hitting
              The Trails Or The Streets, This Cap Is Your Go-To Accessory For Any
              Occasion.
            </p>
            <div className="categories">
              <h4>Categories:</h4>
              <span>cap</span>
            </div>
            <div className="tags">
              <h4>Tags:</h4>
              <span>unisex</span>
              <span>casual</span>
              <span>fastionable</span>
            </div>
            <div className="box">
              <div className="qty">
                <div className="quantity buttons_added">
                  <input type="button" defaultValue="-" className="minus" />
                  <input
                    type="number"
                    step={1}
                    min={1}
                    max={100}
                    name="quantity"
                    defaultValue={1}
                    title="Qty"
                    className="input-text qty text"
                  />
                  <input type="button" defaultValue="+" className="plus" />
                </div>
              </div>
              <a href="Cart.html" className="btn">
                add to cart
              </a>
            </div>
          </div>
        </div>
        <div className="image">
          <div className="image-container">
            <div className="main">
              <img
                src="../../assets/images/Shop/Product-Gallery/1.jpg"
                alt="Main-Product-Image"
              />
            </div>
            <div className="change-btns">
              <img
                className="active"
                src="../../assets/images/Shop/Product-Gallery/1.jpg"
                alt="Sub-Product-Image1"
              />
              <img
                src="../../assets/images/Shop/Product-Gallery/2.jpg"
                alt="Sub-Product-Image2"
              />
              <img
                src="../../assets/images/Shop/Product-Gallery/3.jpg"
                alt="Sub-Product-Image3"
              />
              <img
                src="../../assets/images/Shop/Product-Gallery/4.jpg"
                alt="Sub-Product-Image4"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="product-info">
        <div className="product-info-tabs">
          <button
            type="button"
            className="info-btn active"
            data-target="#description"
          >
            description
          </button>
          <button type="button" className="info-btn" data-target="#additional">
            additional information
          </button>
          <button type="button" className="info-btn" data-target="#reviews">
            2 reviews
          </button>
        </div>
        <div className="product-info-gallery active" id="description">
          <div className="description">
            <p>
              Experience ultimate comfort and style with our premium unisex cap.
              Crafted from high-quality cotton, this cap is designed to keep you
              cool and comfortable during all your outdoor activities. The
              adjustable strap ensures a perfect fit for any head size, while the
              breathable fabric allows for maximum airflow. Ideal for spring,
              summer, and autumn, this cap is perfect for casual wear, sports, or
              outdoor adventures. With its lightweight and washable design,
              maintaining your cap has never been easier. Whether you're hitting
              the trails or the streets, this cap is your go-to accessory for any
              occasion.
            </p>
          </div>
        </div>
        <div className="product-info-gallery" id="additional">
          <div className="additional-info">
            <div className="item">
              <h3>MANUFACTURED:</h3>
              <span>Locally</span>
            </div>
            <div className="item">
              <h3>GENDER:</h3>
              <span>Unisex</span>
            </div>
            <div className="item">
              <h3>MATERIAL:</h3>
              <span>Cotton</span>
            </div>
            <div className="item">
              <h3>STYLE:</h3>
              <span>Casual</span>
            </div>
            <div className="item">
              <h3>SEASON:</h3>
              <span>Spring, Summer, Autumn</span>
            </div>
            <div className="item">
              <h3>APPLICATION:</h3>
              <span>Outdoor, Sports</span>
            </div>
            <div className="item">
              <h3>FEATURES:</h3>
              <span>Adjustable / Breathable / Lightweight / Washable</span>
            </div>
          </div>
        </div>
        <div className="product-info-gallery" id="reviews">
          <div className="reviews">
            <h2>2 reviews</h2>
            <div className="review-item">
              <div className="review-image">
                <img
                  src="../../assets/images/Shop/Reviews/Pic-1.jpg"
                  alt="Review-Image-1"
                />
              </div>
              <div className="review-content">
                <div className="intro">
                  <h3>davis anderson</h3>
                  <h6>24 july 2024</h6>
                </div>
                <p className="text">
                  Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                  Molestias sapiente ullam esse laudantium corporis pariatur.{" "}
                </p>
                <div className="icon-item">
                  <i className="fa-solid fa-reply" />
                  <span>reply</span>
                </div>
              </div>
            </div>
            <div className="review-item">
              <div className="review-image">
                <img
                  src="../../assets/images/Shop/Reviews/Pic-2.jpg"
                  alt="Review-Image-2"
                />
              </div>
              <div className="review-content">
                <div className="intro">
                  <h3>riana wilson</h3>
                  <h6>24 july 2024</h6>
                </div>
                <p className="text">
                  Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                  Molestias sapiente ullam esse laudantium corporis pariatur.{" "}
                </p>
                <div className="icon-item">
                  <i className="fa-solid fa-reply" />
                  <span>reply</span>
                </div>
              </div>
            </div>
          </div>
          <div className="leave-reply">
            <form action="https://champions-cricket-html.asdesignsgalaxy.com/pages/Shop/comment.php">
              <h2>leave a comment</h2>
              <div className="input-box">
                <input
                  type="text"
                  name="name"
                  className="box"
                  id="name"
                  placeholder="name"
                  required=""
                />
                <input
                  type="email"
                  name="email"
                  className="box"
                  id="email"
                  placeholder="email"
                  required=""
                />
              </div>
              <textarea
                cols={30}
                rows={10}
                name="comment"
                className="box"
                id="comment"
                placeholder="comment"
                defaultValue={""}
              />
              <input type="submit" defaultValue="submit" className="btn" />
            </form>
          </div>
        </div>
      </div>
    </div>
    {/* ========== Product-Description Area (End) ========== */}
    {/* ========== Related Products Area (Start) ========== */}
    <div className="related-items">
      <div className="sidebar-heading">
        <h2>Related Products</h2>
      </div>
      <div className="box-container">
        <div className="product-item">
          <div className="image">
            <div className="links-container">
              <a href="Cart.html">
                <i className="cart fa-solid fa-cart-plus" />
              </a>
              <a href="Wishlist.html">
                <i className="fa-regular fa-heart" />
              </a>
              <a href="Product-Details.html">
                <i className="fa-solid fa-magnifying-glass" />
              </a>
            </div>
            <img
              src="../../assets/images/Shop/Products/Product-2.jpg"
              alt="Product-1"
            />
          </div>
          <div className="content">
            <div className="price">
              <a href="Product-Details.html">
                <h3>Bat</h3>
              </a>
              <p>
                $35.00 <span>$40.00</span>
              </p>
            </div>
            <div className="rating">
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
              <i className="fa-regular fa-star" />
            </div>
          </div>
        </div>
        <div className="product-item">
          <div className="image">
            <div className="links-container">
              <a href="Cart.html">
                <i className="cart fa-solid fa-cart-plus" />
              </a>
              <a href="Wishlist.html">
                <i className="fa-regular fa-heart" />
              </a>
              <a href="Product-Details.html">
                <i className="fa-solid fa-magnifying-glass" />
              </a>
            </div>
            <img
              src="../../assets/images/Shop/Products/Product-3.jpg"
              alt="Product-2"
            />
          </div>
          <div className="content">
            <div className="price">
              <a href="Product-Details.html">
                <h3>Helmet</h3>
              </a>
              <p>
                $35.00 <span>$40.00</span>
              </p>
            </div>
            <div className="rating">
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
              <i className="fa-regular fa-star" />
            </div>
          </div>
        </div>
        <div className="product-item">
          <div className="image">
            <div className="links-container">
              <a href="Cart.html">
                <i className="cart fa-solid fa-cart-plus" />
              </a>
              <a href="Wishlist.html">
                <i className="fa-regular fa-heart" />
              </a>
              <a href="Product-Details.html">
                <i className="fa-solid fa-magnifying-glass" />
              </a>
            </div>
            <img
              src="../../assets/images/Shop/Products/Product-4.jpg"
              alt="Product-3"
            />
          </div>
          <div className="content">
            <div className="price">
              <a href="Product-Details.html">
                <h3>ball</h3>
              </a>
              <p>
                $35.00 <span>$40.00</span>
              </p>
            </div>
            <div className="rating">
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
              <i className="fa-regular fa-star" />
            </div>
          </div>
        </div>
        <div className="product-item">
          <div className="image">
            <div className="links-container">
              <a href="Cart.html">
                <i className="cart fa-solid fa-cart-plus" />
              </a>
              <a href="Wishlist.html">
                <i className="fa-regular fa-heart" />
              </a>
              <a href="Product-Details.html">
                <i className="fa-solid fa-magnifying-glass" />
              </a>
            </div>
            <img
              src="../../assets/images/Shop/Products/Product-5.jpg"
              alt="Product-4"
            />
          </div>
          <div className="content">
            <div className="price">
              <a href="Product-Details.html">
                <h3>bottle</h3>
              </a>
              <p>
                $35.00 <span>$40.00</span>
              </p>
            </div>
            <div className="rating">
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
              <i className="fa-regular fa-star" />
            </div>
          </div>
        </div>
      </div>
    </div>
    {/* ========== Related Products Area (End) ========== */}
  </section>
  
  )
}

export default ProductDetails
