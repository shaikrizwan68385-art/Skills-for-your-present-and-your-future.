import React, { useState } from 'react';
import './PaymentModal.css';

const PaymentModal = ({ courseId, onClose, onSuccess }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('card');

  const handlePayment = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate API delay
    setTimeout(() => {
      setIsProcessing(false);
      onSuccess();
    }, 1500);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content payment-modal" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>&times;</button>
        <h2 className="modal-title">Checkout</h2>
        
        <div className="payment-summary">
          <p>You are purchasing:</p>
          <h3 className="checkout-course-title">Selected Course ({courseId})</h3>
          <p className="checkout-price">Total: <strong>₹99.99</strong></p>
        </div>

        <form onSubmit={handlePayment} className="payment-form">
          <div className="payment-method-selector">
            <label className="radio-label">
              <input type="radio" name="paymentType" value="card" checked={paymentMethod === 'card'} onChange={() => setPaymentMethod('card')} />
              Credit/Debit Card
            </label>
            <label className="radio-label">
              <input type="radio" name="paymentType" value="phonepe" checked={paymentMethod === 'phonepe'} onChange={() => setPaymentMethod('phonepe')} />
              PhonePe
            </label>
            <label className="radio-label">
              <input type="radio" name="paymentType" value="gpay" checked={paymentMethod === 'gpay'} onChange={() => setPaymentMethod('gpay')} />
              Google Pay
            </label>
          </div>

          {paymentMethod === 'card' && (
            <div className="card-details">
              <input type="text" className="input-field" placeholder="Card Number" required />
              <div className="card-row">
                <input type="text" className="input-field" placeholder="MM/YY" required />
                <input type="text" className="input-field" placeholder="CVC" required />
              </div>
              <input type="text" className="input-field" placeholder="Name on Card" required />
            </div>
          )}

          {(paymentMethod === 'phonepe' || paymentMethod === 'gpay') && (
            <div className="upi-details">
              <input type="text" className="input-field" placeholder="Enter UPI ID (e.g., name@ybl)" required />
            </div>
          )}

          <button 
            type="submit" 
            className="button button-primary payment-submit-btn"
            disabled={isProcessing}
          >
            {isProcessing ? 'Processing securely...' : 'Pay & Start Learning'}
          </button>
        </form>
        
        <p className="secure-badge">🔒 Secure Connection</p>
      </div>
    </div>
  );
};

export default PaymentModal;
