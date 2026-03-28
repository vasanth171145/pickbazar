import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import '../styles/Orders.css';

export default function Orders() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [expandedOrder, setExpandedOrder] = useState(null);

  useEffect(() => {
    // Load orders from localStorage
    const storedOrders = JSON.parse(localStorage.getItem('pickbazarOrders')) || [];
    setOrders(storedOrders.reverse()); // Show newest first
  }, []);

  const handleBack = () => {
    navigate('/');
  };

  const toggleOrderDetails = (orderId) => {
    setExpandedOrder(expandedOrder === orderId ? null : orderId);
  };

  const handleDeleteOrder = (orderId) => {
    if (window.confirm('Are you sure you want to delete this order?')) {
      const updatedOrders = orders.filter((order) => order.orderId !== orderId);
      setOrders(updatedOrders);
      localStorage.setItem('pickbazarOrders', JSON.stringify(updatedOrders));
    }
  };

  const handleClearAllOrders = () => {
    if (window.confirm('Are you sure you want to clear all orders? This action cannot be undone.')) {
      setOrders([]);
      localStorage.removeItem('pickbazarOrders');
    }
  };

  return (
    <div className="orders-page">
      <Header cartCount={0} cartTotal={0} onCartClick={() => {}} />

      <div className="orders-container">
        <div className="orders-header">
          <button className="back-btn" onClick={handleBack}>
            ← Back to Shopping
          </button>
          <h1>Order History</h1>
          <p>View and manage your placed orders</p>
        </div>

        <div className="orders-content">
          {orders.length > 0 ? (
            <>
              <div className="orders-actions">
                <span className="total-orders">Total Orders: {orders.length}</span>
                {orders.length > 0 && (
                  <button className="clear-all-btn" onClick={handleClearAllOrders}>
                    Clear All Orders
                  </button>
                )}
              </div>

              <div className="orders-list">
                {orders.map((order) => (
                  <div key={order.orderId} className="order-card">
                    <div className="order-header-info" onClick={() => toggleOrderDetails(order.orderId)}>
                      <div className="order-main-info">
                        <h3>{order.orderId}</h3>
                        <div className="order-meta">
                          <span className="order-date">📅 {order.orderDate}</span>
                          <span className="order-time">🕐 {order.orderTime}</span>
                          <span className={`order-status status-${order.status.toLowerCase()}`}>
                            ✓ {order.status}
                          </span>
                        </div>
                      </div>
                      <div className="order-total-display">
                        <span className="total-label">Total:</span>
                        <span className="total-amount">₹{order.totalAmount.toFixed(0)}</span>
                      </div>
                    </div>

                    {expandedOrder === order.orderId && (
                      <div className="order-details">
                        <div className="details-section">
                          <h4>Delivery Details</h4>
                          <div className="detail-row">
                            <span className="label">Name:</span>
                            <span>{order.deliveryDetails.fullName}</span>
                          </div>
                          <div className="detail-row">
                            <span className="label">Email:</span>
                            <span>{order.deliveryDetails.email}</span>
                          </div>
                          <div className="detail-row">
                            <span className="label">Phone:</span>
                            <span>{order.deliveryDetails.phone}</span>
                          </div>
                          <div className="detail-row">
                            <span className="label">Address:</span>
                            <span>
                              {order.deliveryDetails.address}, {order.deliveryDetails.city} -{' '}
                              {order.deliveryDetails.zipCode}
                            </span>
                          </div>
                          <div className="detail-row">
                            <span className="label">Payment Method:</span>
                            <span className="capitalize">
                              {order.paymentMethod === 'cod'
                                ? 'Cash on Delivery'
                                : order.paymentMethod === 'paypal'
                                ? 'PayPal'
                                : 'Credit/Debit Card'}
                            </span>
                          </div>
                        </div>

                        <div className="details-section">
                          <h4>Order Items ({order.items.length})</h4>
                          <div className="items-list">
                            {order.items.map((item) => (
                              <div key={item.id} className="item-row">
                                <img src={item.image} alt={item.name} />
                                <div className="item-info">
                                  <span className="item-name">{item.name}</span>
                                  <span className="item-weight">{item.weight}</span>
                                  <span className="item-qty">Qty: {item.quantity || 1}</span>
                                </div>
                                <span className="item-price">
                                  ₹{(item.price * (item.quantity || 1)).toFixed(0)}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="order-actions">
                          <button
                            className="delete-btn"
                            onClick={() => handleDeleteOrder(order.orderId)}
                          >
                            Delete Order
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="no-orders">
              <div className="empty-icon">📦</div>
              <h2>No Orders Yet</h2>
              <p>You haven't placed any orders yet. Start shopping!</p>
              <button className="shop-btn" onClick={() => navigate('/')}>
                Start Shopping
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
