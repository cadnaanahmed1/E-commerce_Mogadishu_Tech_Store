import { useState } from 'react';
import { useCart } from '../contexts/CartContext';
import { CartItemComponent } from '../components/CartItem';
import { Link } from 'react-router-dom';
import { createOrder } from '../utils/api';

export const CartPage = () => {
  const { cartItems, getCartTotal, clearCart } = useCart();
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    customerName: '',
    customerPhone: '',
    customerAddress: ''
  });
  const [successMessage, setSuccessMessage] = useState('');

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSuccessMessage('');

    try {
      // Create order from cart items
      const orderData = {
        items: cartItems.map(item => ({
          productId: item.id,
          title: item.title,
          price: item.price,
          quantity: item.quantity,
          image: item.image
        })),
        customerName: formData.customerName,
        customerPhone: formData.customerPhone,
        customerAddress: formData.customerAddress
      };

      const response = await createOrder(orderData);

      if (response.success) {
        clearCart();
        setSuccessMessage('Order placed successfully! Thank you for your purchase.');
        setFormData({ customerName: '', customerPhone: '', customerAddress: '' });
        setShowCheckoutModal(false);
      } else {
        alert('Failed to place order. Please try again.');
      }
    } catch (error) {
      console.error('Error creating order:', error);
      alert('Failed to place order. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="cart-page-empty">
        <h2>Your cart is empty.</h2>
        <Link to="/" className="btn-back-to-shopping">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1>Shopping Cart</h1>
      <div className="cart-items">
        {cartItems.map(item => (
          <CartItemComponent key={item.id} item={item} />
        ))}
      </div>
      <div className="cart-summary">
        <h2>Total: ${getCartTotal().toFixed(2)}</h2>
        <button className="btn-checkout" onClick={() => setShowCheckoutModal(true)}>
          Proceed to Checkout
        </button>
        <button onClick={clearCart} className="btn-clear-cart">Clear Cart</button>
      </div>

      {/* Checkout Modal */}
      {showCheckoutModal && (
        <div className="checkout-modal-overlay" onClick={() => setShowCheckoutModal(false)}>
          <div className="checkout-modal" onClick={(e) => e.stopPropagation()}>
            <div className="checkout-modal-header">
              <h2>Checkout</h2>
              <button className="btn-close-modal" onClick={() => setShowCheckoutModal(false)}>
                ✕
              </button>
            </div>

            {successMessage && (
              <div className="success-message">
                {successMessage}
              </div>
            )}

            <form onSubmit={handleSubmitOrder} className="checkout-form">
              <div className="form-group">
                <label htmlFor="customerName">Full Name *</label>
                <input
                  type="text"
                  id="customerName"
                  value={formData.customerName}
                  onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                  required
                  placeholder="John Doe"
                />
              </div>

              <div className="form-group">
                <label htmlFor="customerPhone">Phone Number *</label>
                <input
                  type="tel"
                  id="customerPhone"
                  value={formData.customerPhone}
                  onChange={(e) => setFormData({ ...formData, customerPhone: e.target.value })}
                  required
                  placeholder="+1 234 567 8900"
                />
              </div>

              <div className="form-group">
                <label htmlFor="customerAddress">Delivery Address *</label>
                <textarea
                  id="customerAddress"
                  value={formData.customerAddress}
                  onChange={(e) => setFormData({ ...formData, customerAddress: e.target.value })}
                  required
                  placeholder="123 Main St, City, Country"
                  rows={4}
                />
              </div>

              <div className="checkout-total">
                <span>Total:</span>
                <span className="total-amount">${getCartTotal().toFixed(2)}</span>
              </div>

              <div className="checkout-actions">
                <button type="button" onClick={() => setShowCheckoutModal(false)} className="btn-cancel">
                  Cancel
                </button>
                <button type="submit" className="btn-submit" disabled={isSubmitting}>
                  {isSubmitting ? 'Processing...' : 'Place Order'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
