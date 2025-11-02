import React from 'react'

const ShopGrid = () => {
  return (
    <section className="shop">
  {/* ========== Shop Sidebar Area (Start) ========== */}
  <div className="sidebar shop-sidebar">
    <div className="category sidebar-item">
      <div className="sidebar-heading">
        <h2>categories</h2>
      </div>
      <div className="box-container">
        <div className="item">
          <a href="#">
            <i className="fa-solid fa-caret-right" />
            All
          </a>
          <p>40</p>
        </div>
        <div className="item">
          <a href="#">
            <i className="fa-solid fa-caret-right" />
            shoes
          </a>
          <p>7</p>
        </div>
        <div className="item">
          <a href="#">
            <i className="fa-solid fa-caret-right" />
            Bats
          </a>
          <p>9</p>
        </div>
        <div className="item">
          <a href="#">
            <i className="fa-solid fa-caret-right" />
            Balls
          </a>
          <p>10</p>
        </div>
        <div className="item">
          <a href="#">
            <i className="fa-solid fa-caret-right" />
            cap{" "}
          </a>
          <p>6</p>
        </div>
        <div className="item">
          <a href="#">
            <i className="fa-solid fa-caret-right" />
            hats
          </a>
          <p>8</p>
        </div>
      </div>
    </div>
    <div className="filter sidebar-item">
      <div className="sidebar-heading">
        <h2>filter</h2>
      </div>
      <div className="box-container">
        <div className="slider">
          <div className="progress" />
        </div>
        <div className="range-input">
          <input
            type="range"
            className="range-min"
            min={0}
            max={1000}
            defaultValue={250}
            step={10}
          />
          <input
            type="range"
            className="range-max"
            min={0}
            max={1000}
            defaultValue={750}
            step={10}
          />
        </div>
        <div className="price-wrap">
          <div className="price-input">
            <div className="field">
              <span>$</span>
              <input type="number" className="input-min" defaultValue={180} />
            </div>
            <div className="separator">-</div>
            <div className="field">
              <span>$</span>
              <input type="number" className="input-max" defaultValue={569} />
            </div>
          </div>
          <span className="filter-btn">FILTER</span>
        </div>
      </div>
    </div>
    {/* Popular-Products Area (Start) */}
    <div className="popular sidebar-item">
      <div className="sidebar-heading">
        <h2>popular products</h2>
      </div>
      <div className="box-container">
        <div className="recent-item">
          <img
            src="../../assets/images/Shop/Popular-Products/Product-1.jpg"
            alt="Product-1"
          />
          <div className="content">
            <div className="rating">
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
              <i className="fa-regular fa-star" />
            </div>
            <a href="Product-Details.html">
              <h3>Bat</h3>
            </a>
            <div className="price">
              <p>
                $35.00 <span>$40.00</span>
              </p>
            </div>
          </div>
        </div>
        <div className="recent-item">
          <img
            src="../../assets/images/Shop/Popular-Products/Product-2.jpg"
            alt="Product-2"
          />
          <div className="content">
            <div className="rating">
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
              <i className="fa-regular fa-star" />
            </div>
            <div className="price">
              <a href="Product-Details.html">
                <h3>bottle</h3>
              </a>
              <p>
                $35.00 <span>$40.00</span>
              </p>
            </div>
          </div>
        </div>
        <div className="recent-item">
          <img
            src="../../assets/images/Shop/Popular-Products/Product-3.jpg"
            alt="Product-3"
          />
          <div className="content">
            <div className="rating">
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
              <i className="fa-regular fa-star" />
            </div>
            <a href="Product-Details.html">
              <h3>sun hat</h3>
            </a>
            <div className="price">
              <p>
                $35.00 <span>$40.00</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
    {/* Popular-Products Area (End) */}
  </div>
  {/* ========== Shop Sidebar Area (End) ========== */}
  {/* ========== Shop Container (Start) ========== */}
  <div className="shop-container">
    <div className="intro">
      <div className="showing">showing 9 of 30 products</div>
      <div className="styles">
        <a href="Shop-Grid.html" className="fa-solid fa-th" />
        <a href="Shop-List.html" className="fa-solid fa-list" />
      </div>
      <div className="sorting-type">
        <select name="sort" id="sort">
          <option value="default">default sorting</option>
          <option value="name, A to Z">sort by popularity</option>
          <option value="mname, Z to A">sort by latest</option>
          <option value="price, low to high">sort by average price</option>
          <option value="price, low to high">sort by price: low to high</option>
          <option value="price, high to low">sort by price: high to low</option>
        </select>
      </div>
    </div>
    <div className="product-container grid">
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
            src="../../assets/images/Shop/Products/Product-1.jpg"
            alt="Product-1"
          />
        </div>
        <div className="content">
          <div className="price">
            <a href="Product-Details.html">
              <h3>Shoes</h3>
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
            src="../../assets/images/Shop/Products/Product-2.jpg"
            alt="Product-2"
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
            alt="Product-3"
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
            alt="Product-4"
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
            alt="Product-5"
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
            src="../../assets/images/Shop/Products/Product-6.jpg"
            alt="Product-6"
          />
        </div>
        <div className="content">
          <div className="price">
            <a href="Product-Details.html">
              <h3>wicket</h3>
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
            src="../../assets/images/Shop/Products/Product-7.jpg"
            alt="Product-7"
          />
        </div>
        <div className="content">
          <div className="price">
            <a href="Product-Details.html">
              <h3>shoes</h3>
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
            src="../../assets/images/Shop/Products/Product-8.jpg"
            alt="Product-8"
          />
        </div>
        <div className="content">
          <div className="price">
            <a href="Product-Details.html">
              <h3>wicket</h3>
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
            src="../../assets/images/Shop/Products/Product-9.jpg"
            alt="Product-9"
          />
        </div>
        <div className="content">
          <div className="price">
            <a href="Product-Details.html">
              <h3>sun hat</h3>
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
    <div className="pages-no">
      <div className="container">
        <div className="item">
          <i className="fa-solid fa-arrow-left" />
        </div>
        <div className="numbers">
          <div className="item active">1</div>
          <div className="item">2</div>
          <div className="item">3</div>
        </div>
        <div className="item">
          <i className="fa-solid fa-arrow-right" />
        </div>
      </div>
    </div>
  </div>
  {/* ========== Shop Container (End) ========== */}
</section>

  )
}

export default ShopGrid
