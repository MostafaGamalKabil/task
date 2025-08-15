import React from 'react';
import './Payment.css'
const Payment = () => {
    return (
       <div className="payment-page">
      {/* Left Side - Address + Payment */}
      <div className="payment-left">
        {/* Address */}
        <h2>Address</h2>
        <form className="form-section">
          <label>
            <br />
            Country Region
            <br /><br />
            <select >
              <option>Select Country</option>
            </select>
          </label>

          <div className="two-inputs">
            <input type="text" placeholder="First Name" />
            <input type="text" placeholder="Last Name" />
          </div>

          <input type="email" placeholder="Email" />

          <div className="two-inputs">
            <input type="text" placeholder="City" />
            <input type="text" placeholder="Postal Code" />
          </div>

       <div className="checkbox">
             <input type="checkbox" /> 
           <label >
             Save This info For Future
           </label>
       </div>
        </form>

        {/* Payment */}
        <h2>Payment</h2>
        <form className="form-section">
          <div className="card-select">
            <input type="text" placeholder="Card Number" />
            <select>
              <option>VISA</option>
              <option>MasterCard</option>
            </select>
          </div>

          <div className="two-inputs">
            <input type="text" placeholder="Expiry Date" />
            <input type="text" placeholder="CVV" />
          </div>

          <input type="text" placeholder="Card Holder Name" />

          <label className="checkbox">
            <input type="checkbox" /> Save This info For Future
          </label>
        </form>
      </div>

      {/* Right Side - Cart */}
      <div className="payment-right">
        {/* Product Info */}
        <div className="product-info">
          <img src="/img/course1.jpg" alt="Course" />
          <div>
            <h5>YouTube Seo And Monetization Course <br /> By Name</h5>
            <br />
            <p >Red</p>
          </div>
          <span>$100.00</span>
        </div>

        {/* Discount */}
        <div className="discount">
          <input className='discount_input' type="text" placeholder="Discount code" />
          <button>Apply</button>
        </div>

        {/* Prices */}
        <div className="price-details">
          <p>Subtotal <span>$100.00</span></p>
          <p>Shipping <span>$40.00</span></p>
          <p className="total">Total <span>$140.00</span></p>
        </div>

        {/* Pay Button */}
        <div className="pay-btn-section">
          <div className='sub_total'>
            <p>Subtotal </p>
            <span>$100.00</span>
          </div>
          <button className="pay-btn">Pay Now</button>
        </div>
        <p className='copy_right'>Copyright All right resverd to Appsains</p>
      </div>
    </div>
    );
}

export default Payment;
