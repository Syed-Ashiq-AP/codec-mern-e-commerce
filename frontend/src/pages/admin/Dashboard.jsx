import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../utils/api';
import './Dashboard.css';

const Dashboard = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const { data } = await api.get('/admin/analytics');
      setAnalytics(data.analytics);
    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading analytics...</div>;
  if (!analytics) return <div>Error loading analytics</div>;

  return (
    <div className="admin-dashboard">
      <h1>Admin Dashboard</h1>

      <div className="admin-nav">
        <Link to="/admin" className="nav-item active">Dashboard</Link>
        <Link to="/admin/products" className="nav-item">Products</Link>
        <Link to="/admin/orders" className="nav-item">Orders</Link>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Users</h3>
          <p className="stat-value">{analytics.overview.totalUsers}</p>
        </div>
        <div className="stat-card">
          <h3>Total Products</h3>
          <p className="stat-value">{analytics.overview.totalProducts}</p>
        </div>
        <div className="stat-card">
          <h3>Total Orders</h3>
          <p className="stat-value">{analytics.overview.totalOrders}</p>
        </div>
        <div className="stat-card">
          <h3>Total Revenue</h3>
          <p className="stat-value">${analytics.overview.totalRevenue.toFixed(2)}</p>
        </div>
      </div>

      <div className="analytics-section">
        <div className="analytics-card">
          <h3>Recent Performance (30 Days)</h3>
          <div className="perf-stats">
            <div>
              <strong>Revenue:</strong> ${analytics.recentPerformance.last30DaysRevenue.toFixed(2)}
            </div>
            <div>
              <strong>Orders:</strong> {analytics.recentPerformance.last30DaysOrders}
            </div>
          </div>
        </div>

        <div className="analytics-card">
          <h3>Order Status Breakdown</h3>
          <div className="status-list">
            {analytics.orderStatusBreakdown.map((status) => (
              <div key={status._id} className="status-item">
                <span>{status._id}:</span>
                <strong>{status.count}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="tables-section">
        <div className="table-card">
          <h3>Top Selling Products</h3>
          <table className="data-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Sold</th>
                <th>Revenue</th>
              </tr>
            </thead>
            <tbody>
              {analytics.topSellingProducts.map((product) => (
                <tr key={product._id}>
                  <td>{product.name}</td>
                  <td>{product.totalSold}</td>
                  <td>${product.revenue.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="table-card">
          <h3>Low Stock Alert</h3>
          <table className="data-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th>Stock</th>
              </tr>
            </thead>
            <tbody>
              {analytics.lowStockProducts.map((product) => (
                <tr key={product._id}>
                  <td>{product.name}</td>
                  <td>{product.category}</td>
                  <td className="low-stock">{product.stock}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
