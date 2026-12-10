import { useState, useEffect } from "react";
import { getOrders, updateOrderStatus } from "../../services/apiClient";
import { formatPKR } from "../../data/demoProducts";
import { Loader2 } from "lucide-react";

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // 1. ADDED THE STATE FOR THE FILTER HERE
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    getOrders()
      .then(data => setOrders(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await updateOrderStatus(orderId, newStatus);
      setOrders(orders.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
    } catch (error) {
      alert(`Failed to update status:\n${error.message}`);
    }
  };

  // 2. ADDED THE FILTER LOGIC HERE
  const displayedOrders = statusFilter === "All" 
    ? orders 
    : orders.filter(o => o.status === statusFilter);

  if (loading) {
    return (
      <div style={{ display: "flex", justifyContent: "center", padding: "var(--space-8)" }}>
        <Loader2 className="animate-spin" size={32} style={{ color: "var(--color-gold)" }} />
      </div>
    );
  }

  return (
    <div className="tb-admin-card">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "var(--space-4)" }}>
        <h2 style={{ fontSize: "var(--fs-lg)" }}>Customer Orders</h2>
        
        {/* 3. ADDED THE FILTER DROPDOWN HERE */}
        <div>
          <select 
            value={statusFilter} 
            onChange={(e) => setStatusFilter(e.target.value)}
            className="tb-filter-select"
            style={{ padding: "8px 16px" }}
          >
            <option value="All">All Orders</option>
            <option value="Pending">Pending Only</option>
            <option value="Dispatched">Dispatched Only</option>
            <option value="Delivered">Delivered Only</option>
          </select>
        </div>
      </div>
      
      <div style={{ overflowX: "auto" }}>
        <table className="tb-admin-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Phone</th>
              <th>Date</th>
              <th>Items</th>
              <th>Total</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {/* 4. CHANGED TO USE displayedOrders INSTEAD OF orders */}
            {displayedOrders.length === 0 ? (
              <tr>
                <td colSpan="7" style={{ textAlign: "center", padding: "var(--space-6)", color: "var(--color-muted)" }}>
                  No orders found.
                </td>
              </tr>
            ) : (
              displayedOrders.map((order) => (
                <tr key={order.id}>
                  <td style={{ fontWeight: 500, fontSize: "12px" }}>{order.id.split('-')[0]}...</td>
                  <td>{order.customerName}</td>
                  <td>{order.phone}</td>
                  <td style={{ color: "var(--color-muted)" }}>
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>
                  <td>{order.items.reduce((sum, item) => sum + item.quantity, 0)}</td>
                  <td style={{ fontWeight: 600 }}>{formatPKR(order.totalAmount)}</td>
                  <td>
                    <select 
                      value={order.status} 
                      onChange={(e) => handleStatusChange(order.id, e.target.value)}
                      className="tb-badge"
                      style={{ 
                        background: order.status === "Delivered" ? "#D4EDDA" : "#FFF3CD",
                        color: order.status === "Delivered" ? "#155724" : "#856404",
                        border: "none", cursor: "pointer", outline: "none", padding: "6px",
                        borderRadius: "var(--radius-pill)", fontWeight: 600, fontSize: "11px", textTransform: "uppercase"
                      }}
                    >
                      <option value="Pending">Pending</option>
                      <option value="Confirmed">Confirmed</option>
                      <option value="Dispatched">Dispatched</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}