import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../utils/api';
import './AdminProducts.css';

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const { data } = await api.get('/products?limit=50');
      setProducts(data.products);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStock = async (productId, newStock) => {
    try {
      await api.put(`/admin/inventory/${productId}`, { stock: newStock });
      fetchProducts();
      alert('Stock updated successfully!');
    } catch (error) {
      alert('Error updating stock');
    }
  };

  const handleToggleActive = async (productId, currentActive) => {
    try {
      await api.put(`/admin/inventory/${productId}`, { active: !currentActive });
      fetchProducts();
    } catch (error) {
      alert('Error updating product status');
    }
  };

  if (loading) return <div className="loading">Loading products...</div>;

  return (
    <div className="admin-products">
      <div className="page-header">
        <h1>Product Management</h1>
      </div>

      <div className="admin-nav">
        <Link to="/admin" className="nav-item">Dashboard</Link>
        <Link to="/admin/products" className="nav-item active">Products</Link>
        <Link to="/admin/orders" className="nav-item">Orders</Link>
      </div>

      <div className="products-table-wrapper">
        <table className="products-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product._id}>
                <td>{product.name}</td>
                <td>{product.category}</td>
                <td>${product.price.toFixed(2)}</td>
                <td>
                  <input
                    type="number"
                    className="stock-input"
                    defaultValue={product.stock}
                    onBlur={(e) => {
                      const newStock = parseInt(e.target.value);
                      if (newStock !== product.stock && newStock >= 0) {
                        handleUpdateStock(product._id, newStock);
                      }
                    }}
                  />
                </td>
                <td>
                  <span className={`status-badge ${product.active ? 'active' : 'inactive'}`}>
                    {product.active ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td>
                  <button
                    className="toggle-btn"
                    onClick={() => handleToggleActive(product._id, product.active)}
                  >
                    {product.active ? 'Deactivate' : 'Activate'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminProducts;
