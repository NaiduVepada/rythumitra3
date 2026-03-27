import api from '../api/axios';
import Card from '../components/Card';
import React, { useState, useEffect } from 'react';

const Marketplace = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('');
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [address, setAddress] = useState('');
  const [orderStatus, setOrderStatus] = useState(null);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [prodRes, catRes] = await Promise.all([
        api.get('/marketplace/products', { params: { category } }),
        api.get('/marketplace/products/categories')
      ]);
      setProducts(prodRes.data.data);
      setCategories(catRes.data.data || []);
    } catch (err) {
      console.error('Failed to fetch marketplace data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [category]);

  const addToCart = (product) => {
    setCart((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      if (exists) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  };

  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const placeOrder = async () => {
    if (!address) return alert('Please enter delivery address');
    try {
      const orderData = {
        items: cart.map(item => ({
          product_id: item.id,
          product_name: item.name,
          price: item.price,
          quantity: item.quantity
        })),
        delivery_address: address
      };
      await api.post('/marketplace/orders', orderData);
      setOrderStatus('success');
      setCart([]);
      setAddress('');
      setTimeout(() => setOrderStatus(null), 5000);
    } catch (err) {
      alert('Failed to place order');
    }
  };

  return (
    <div className="marketplace-page">
      <div className="page-header flex-between">
        <div>
          <h1>RythuMarket 🛒</h1>
          <p>Direct access to seeds, fertilizers, and farming tools.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowCart(!showCart)}>
          {showCart ? 'Browse Products' : `View Cart (${cart.length})`}
        </button>
      </div>

      {!showCart ? (
        <>
          <div className="flex gap-md mb-xl overflow-x-auto pb-sm no-scrollbar">
            <button 
              className={`btn ${category === '' ? 'btn-primary' : 'btn-secondary'} card`}
              style={{ 
                padding: 'var(--spacing-sm) var(--spacing-lg)',
                border: category === '' ? 'none' : '1px solid var(--glass-border)',
                background: category === '' ? 'var(--primary)' : 'var(--glass-bg)',
                backdropFilter: 'blur(10px)'
              }}
              onClick={() => setCategory('')}
            >
              All Products
            </button>
            {categories.map((cat) => (
              <button 
                key={cat}
                className={`btn ${category === cat ? 'btn-primary' : 'btn-secondary'} card`}
                style={{ 
                  padding: 'var(--spacing-sm) var(--spacing-lg)',
                  border: category === cat ? 'none' : '1px solid var(--glass-border)',
                  background: category === cat ? 'var(--primary)' : 'var(--glass-bg)',
                  backdropFilter: 'blur(10px)',
                  whiteSpace: 'nowrap'
                }}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="loading-container"><div className="loading-spinner"></div><p>Loading products...</p></div>
          ) : (
            <div className="grid grid-3 animate-fade-in">
              {products.map((product) => (
                <div key={product.id} className="card" style={{ padding: '0', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                  <div style={{ position: 'relative', width: '100%', paddingBottom: '75%', overflow: 'hidden' }}>
                    <img src={product.image_url} alt={product.name} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }} className="product-img" />
                  </div>
                  <div style={{ padding: '1.25rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{product.category}</span>
                    <h4 style={{ margin: '0.5rem 0', fontSize: '1.125rem' }}>{product.name}</h4>
                    <div style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '1rem' }}>₹{product.price}</div>
                    <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span className={`badge ${product.stock > 0 ? 'badge-success' : 'badge-error'}`}>
                        {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
                      </span>
                      <button 
                        className="btn btn-primary btn-sm" 
                        onClick={() => addToCart(product)}
                        disabled={product.stock === 0}
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      ) : (
        <div className="animate-fade-up max-w-2xl mx-auto">
          <Card>
            <h3 className="mb-4">Your Shopping Cart</h3>
            {orderStatus === 'success' && (
              <div className="alert alert-success mb-4">
                🎉 Order placed successfully! We'll notify you when it ships.
              </div>
            )}
            {cart.length === 0 ? (
              <div className="text-center py-5">
                <span style={{ fontSize: '3rem' }}>🛒</span>
                <p className="mt-2">Your cart is empty.</p>
                <button className="btn btn-secondary mt-3" onClick={() => setShowCart(false)}>Start Shopping</button>
              </div>
            ) : (
              <>
                {cart.map((item) => (
                  <div key={item.id} className="flex-between py-3 mb-2" style={{ borderBottom: '1px solid var(--border-light)' }}>
                    <div>
                      <h4 className="m-0">{item.name}</h4>
                      <p className="text-sm text-muted">₹{item.price} x {item.quantity}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-bold">₹{item.price * item.quantity}</span>
                      <button className="btn btn-danger btn-sm" onClick={() => removeFromCart(item.id)}>Remove</button>
                    </div>
                  </div>
                ))}
                <div className="flex-between mt-4 py-3" style={{ borderTop: '2px solid var(--primary-100)' }}>
                  <h3 className="m-0">Total Amount:</h3>
                  <h2 className="m-0 text-primary">₹{totalAmount}</h2>
                </div>
                <div className="mt-4">
                  <label className="form-label">Delivery Address</label>
                  <textarea 
                    className="form-control" 
                    rows="3" 
                    placeholder="Enter your full address with PIN code"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                  ></textarea>
                </div>
                <button 
                  className="btn btn-primary btn-full mt-4" 
                  onClick={placeOrder}
                  disabled={cart.length === 0 || !address}
                >
                  Confirm Order
                </button>
              </>
            )}
          </Card>
        </div>
      )}
    </div>
  );
};

export default Marketplace;
