import React from 'react'

const Checkout = () => {
  return (
    <section>
  <div className="checkout">
    <div className="box-1">
      {/* ========== Billing-Address Area (Start) ========== */}
      <div className="billing address checkout-item">
        <div className="heading">
          <h2>billing address</h2>
        </div>
        <form
          className="form"
          action="https://champions-cricket-html.asdesignsgalaxy.com/pages/Shop/example.php"
        >
          <div className="input-box">
            <input
              type="text"
              name="first-name"
              placeholder="first name"
              id="b-first-name"
              className="box"
            />
            <input
              type="text"
              name="last-name"
              placeholder="last name"
              id="b-last-name"
              className="box"
            />
          </div>
          <input
            type="text"
            name="company"
            placeholder="company"
            id="b-company"
            className="box"
          />
          <input
            type="text"
            name="country"
            placeholder="country"
            id="b-country"
            className="box"
          />
          <input
            type="text"
            name="address"
            placeholder="address"
            id="b-address"
            className="box"
          />
          <div className="input-box">
            <input
              type="text"
              name="city"
              placeholder="town/city"
              id="b-city"
              className="box"
            />
            <input
              type="text"
              name="zip"
              placeholder="postcode/ZIP"
              id="b-zip"
              className="box"
            />
          </div>
          <div className="input-box">
            <input
              type="number"
              name="number"
              placeholder="phone no"
              id="b-number"
              className="box"
            />
            <input
              type="email"
              name="email"
              placeholder="email address"
              id="b-email"
              className="box"
            />
          </div>
        </form>
      </div>
      {/* ========== Billing-Address Area (End) ========== */}
      {/* ========== Shipping-Address Area (Start) ========== */}
      <div className="shipping address checkout-item">
        <div className="heading">
          <h2>shipping address</h2>
        </div>
        <form
          className="form"
          action="https://champions-cricket-html.asdesignsgalaxy.com/pages/Shop/example.php"
        >
          <div className="input-box">
            <input
              type="text"
              name="first-name"
              placeholder="first name"
              id="s-first-name"
              className="box"
            />
            <input
              type="text"
              name="last-name"
              placeholder="last name"
              id="s-last-name"
              className="box"
            />
          </div>
          <input
            type="text"
            name="company"
            placeholder="company"
            id="s-company"
            className="box"
          />
          <input
            type="text"
            name="country"
            placeholder="country"
            id="s-country"
            className="box"
          />
          <input
            type="text"
            name="address"
            placeholder="address"
            id="s-address"
            className="box"
          />
          <div className="input-box">
            <input
              type="text"
              name="city"
              placeholder="town/city"
              id="s-city"
              className="box"
            />
            <input
              type="text"
              name="zip"
              placeholder="postcode/ZIP"
              id="s-zip"
              className="box"
            />
          </div>
          <div className="input-box">
            <input
              type="number"
              name="number"
              placeholder="phone no"
              id="s-number"
              className="box"
            />
            <input
              type="email"
              name="email"
              placeholder="email address"
              id="s-email"
              className="box"
            />
          </div>
        </form>
      </div>
      {/* ========== Shipping-Address Area (End) ========== */}
    </div>
    <div className="box-2">
      {/* ========== Payment-Method Area (Start) ========== */}
      <div className="payment-methods checkout-item">
        <div className="heading">
          <h2>payment method</h2>
        </div>
        <div className="content">
          <div className="payment">
            <input
              type="radio"
              id="direct-bank-transfer"
              name="payment"
              defaultValue="DIRECT"
            />
            <label htmlFor="direct-bank-transfer">direct bank transfer</label>
            <div className="payment-body active">
              <p>
                Make your payment directly into our bank account. Please use
                your Order ID as the payment reference. Your order won’t be
                shipped until the funds have our account..
              </p>
            </div>
          </div>
          <div className="payment">
            <input
              type="radio"
              id="cash-on-delivery"
              name="payment"
              defaultValue="CASH"
            />
            <label htmlFor="cash-on-delivery">cash on delivery</label>
            <div className="payment-body">
              <p>
                Please send your cheque to Store Name, Store Street, Store Town,
                Store State / County, Store Postcode.
              </p>
            </div>
          </div>
          <div className="payment">
            <input
              type="radio"
              id="paypal"
              name="payment"
              defaultValue="PAYPAL"
            />
            <label htmlFor="paypal">paypal</label>
            <div className="payment-body">
              <p>
                Pay via PayPal; you can pay with your credit card if you don’t
                have a PayPal account.
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* ========== Payment-Method Area (End) ========== */}
      {/* ========== Cart-Total Area (Start) ========== */}
      <div className="shop-summary checkout-item">
        <div className="heading">
          <h2>cart total</h2>
        </div>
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
        <a href="#" className="btn">
          place order
        </a>
      </div>
      {/* ========== Cart-Total Area (End) ========== */}
    </div>
  </div>
</section>

  )
}

export default Checkout
