import React from 'react'

const Cart = () => {
  return (
    <section className="cart">
    {/* ========== Shopping-Cart Area (Start) ========== */}
    <div className="shopping-cart">
      <div className="container">
        <div className="shoplist-title">
          <h3 className="product-heading">product</h3>
          <h3>price</h3>
          <h3>quantity</h3>
          <h3>total</h3>
          <h3>action</h3>
        </div>
        <div className="box-container">
          <div className="cart-item">
            <div className="box product">
              <img src="../../assets/images/Shop/Cart/1.jpg" alt="Cart-1" />
              <div className="name">cap</div>
            </div>
            <div className="box price">$40.00</div>
            <div className="box  quantitly">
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
            <div className="box total">$40.00</div>
            <div className="box action">
              <a href="#" className="icon fa-solid fa-trash" />
            </div>
          </div>
          <div className="cart-item">
            <div className="box product">
              <img src="../../assets/images/Shop/Cart/2.jpg" alt="Cart-2" />
              <div className="name">Bat</div>
            </div>
            <div className="box price">$10.00</div>
            <div className="box  quantitly">
              <div className="quantity buttons_added">
                <input type="button" defaultValue="-" className="minus" />
                <input
                  type="number"
                  step={1}
                  min={1}
                  max={100}
                  name="quantity"
                  defaultValue={2}
                  title="Qty"
                  className="input-text qty text"
                />
                <input type="button" defaultValue="+" className="plus" />
              </div>
            </div>
            <div className="box total">$20.00</div>
            <div className="box action">
              <a href="#" className="icon fa-solid fa-trash" />
            </div>
          </div>
          <div className="cart-item">
            <div className="box product">
              <img src="../../assets/images/Shop/Cart/3.jpg" alt="Cart-3" />
              <div className="name">Helmet</div>
            </div>
            <div className="box price">$20.00</div>
            <div className="box  quantitly">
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
            <div className="box total">$20.00</div>
            <div className="box action">
              <a href="#" className="icon fa-solid fa-trash" />
            </div>
          </div>
          <div className="cart-item">
            <div className="box product">
              <img src="../../assets/images/Shop/Cart/4.jpg" alt="Cart-4" />
              <div className="name">ball</div>
            </div>
            <div className="box price">$40.00</div>
            <div className="box  quantitly">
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
            <div className="box total">$40.00</div>
            <div className="box action">
              <a href="#" className="icon fa-solid fa-trash" />
            </div>
          </div>
          <div className="cart-item">
            <div className="box product">
              <img src="../../assets/images/Shop/Cart/5.jpg" alt="Cart-5" />
              <div className="name">bottle</div>
            </div>
            <div className="box price">$30.00</div>
            <div className="box  quantitly">
              <div className="quantity buttons_added">
                <input type="button" defaultValue="-" className="minus" />
                <input
                  type="number"
                  step={1}
                  min={1}
                  max={100}
                  name="quantity"
                  defaultValue={3}
                  title="Qty"
                  className="input-text qty text"
                />
                <input type="button" defaultValue="+" className="plus" />
              </div>
            </div>
            <div className="box total">$90.00</div>
            <div className="box action">
              <a href="#" className="icon fa-solid fa-trash" />
            </div>
          </div>
        </div>
      </div>
    </div>
    {/* ========== Shopping-Cart Area (End) ========== */}
    {/* ========== Cart-Summary Area (Start) ========== */}
    <div className="cart-summary">
      <div className="summary-list">
        <div className="summary-item">
          <div className="name box">sub total</div>
          <div className="value box">$210.00</div>
        </div>
        <div className="summary-item">
          <div className="name box">delivery fee</div>
          <div className="value box">$55.00</div>
        </div>
        <div className="summary-item">
          <div className="name box">discount</div>
          <div className="value box">$35.00</div>
        </div>
        <div className="summary-item">
          <div className="name box">tax</div>
          <div className="value box">$30.00</div>
        </div>
        <div className="summary-item">
          <div className="name box">total</div>
          <div className="value box">$330.00</div>
        </div>
      </div>
      <a href="Checkout.html" className="btn-2">
        proceed to checkout
      </a>
    </div>
    {/* ========== Cart-Summary Area (End) ========== */}
  </section>
  
  )
}

export default Cart
