import React from 'react'

const WishList = () => {
  return (
    <section className="wishlist">
  <div className="wishlist-container">
    <div className="container">
      <div className="shoplist-title">
        <h3 className="product-heading">product</h3>
        <h3>price</h3>
        <h3>status</h3>
        <h3>activity</h3>
      </div>
      <div className="box-container">
        {/* Wishlist Item 1 */}
        <div className="wishlist-item">
          <div className="box product">
            <img
              src="../../assets/images/Shop/Products/Product-1.jpg"
              alt="Product-Image"
            />
            <div className="name">cap</div>
          </div>
          <div className="box price">$40.00</div>
          <div className="box status in">in Stock</div>
          <div className="box action">
            <a href="#" className="icon delete fa-solid fa-trash" />
            <a
              href="Cart.html"
              className="icon cart fa-solid fa-cart-shopping"
            />
          </div>
        </div>
        {/* Wishlist Item 2 */}
        <div className="wishlist-item">
          <div className="box product">
            <img
              src="../../assets/images/Shop/Products/Product-2.jpg"
              alt="Product-Image"
            />
            <div className="name">bat</div>
          </div>
          <div className="box price">$10.00</div>
          <div className="box status in">in Stock</div>
          <div className="box action">
            <a href="#" className="icon delete fa-solid fa-trash" />
            <a
              href="Cart.html"
              className="icon cart fa-solid fa-cart-shopping"
            />
          </div>
        </div>
        {/* Wishlist Item 3 */}
        <div className="wishlist-item">
          <div className="box product">
            <img
              src="../../assets/images/Shop/Products/Product-3.jpg"
              alt="Product-Image"
            />
            <div className="name">helmet</div>
          </div>
          <div className="box price">$20.00</div>
          <div className="box status out">out of Stock</div>
          <div className="box action">
            <a href="#" className="icon delete fa-solid fa-trash" />
            <a
              href="Cart.html"
              className="icon cart fa-solid fa-cart-shopping"
            />
          </div>
        </div>
        {/* Wishlist Item 4 */}
        <div className="wishlist-item">
          <div className="box product">
            <img
              src="../../assets/images/Shop/Products/Product-4.jpg"
              alt="Product-Image"
            />
            <div className="name">Ball</div>
          </div>
          <div className="box price">$40.00</div>
          <div className="box status out">out of Stock</div>
          <div className="box action">
            <a href="#" className="icon delete fa-solid fa-trash" />
            <a
              href="Cart.html"
              className="icon cart fa-solid fa-cart-shopping"
            />
          </div>
        </div>
        {/* Wishlist Item 5 */}
        <div className="wishlist-item">
          <div className="box product">
            <img
              src="../../assets/images/Shop/Products/Product-5.jpg"
              alt="Product-Image"
            />
            <div className="name">Bottle</div>
          </div>
          <div className="box price">$30.00</div>
          <div className="box status out">out of Stock</div>
          <div className="box action">
            <a href="#" className="icon delete fa-solid fa-trash" />
            <a
              href="Cart.html"
              className="icon cart fa-solid fa-cart-shopping"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

  )
}

export default WishList
