import { useState } from 'react';
import './App.css';

function App() {
  const [activePage, setActivePage] = useState('Dashboard');

  const menuItems = [
    'Dashboard',
    'Sales',
    'Products',
    'Customers',
    'Reports'
  ];

  return (
    <div className="app-container">

      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="logo">SalesScope</h2>

        <nav>
          <p className="menu-title">MENU</p>

          {menuItems.map((item) => (
            <button
              key={item}
              className={activePage === item ? 'active' : ''}
              onClick={() => setActivePage(item)}
            >
              {item}
            </button>
          ))}

        </nav>
      </aside>

      {/* Main Content */}
      <main className="main-content">

        {/* Header */}
        <header className="header">
          <div>
            <h1>{activePage}</h1>

            <p>
              {activePage === 'Dashboard'
                ? "Welcome back! Here's your business overview."
                : `Manage your ${activePage.toLowerCase()} here.`}
            </p>
          </div>

          <div className="profile">
            <span>Admin</span>
            <div className="profile-icon">A</div>
          </div>
        </header>

        {/* Dashboard */}
        {activePage === 'Dashboard' && (
          <section className="dashboard-cards">

            <div className="card">
              <p>Total Revenue</p>
              <h2>₹45,000</h2>
              <span>Revenue generated</span>
            </div>

            <div className="card">
              <p>Total Orders</p>
              <h2>120</h2>
              <span>Orders received</span>
            </div>

            <div className="card">
              <p>Total Products</p>
              <h2>35</h2>
              <span>Products available</span>
            </div>

            <div className="card">
              <p>Average Order Value</p>
              <h2>₹375</h2>
              <span>Average per order</span>
            </div>

          </section>
        )}

        {/* Products Page */}
        {activePage === 'Products' && (
          <section className="card">
            <h2>Product Management</h2>
            <p>Add and manage your retail products here.</p>
          </section>
        )}

        {/* Sales Page */}
        {activePage === 'Sales' && (
          <section className="card">
            <h2>Sales Management</h2>
            <p>Manage your sales transactions here.</p>
          </section>
        )}

        {/* Customers Page */}
        {activePage === 'Customers' && (
          <section className="card">
            <h2>Customer Management</h2>
            <p>Manage your customer details here.</p>
          </section>
        )}

        {/* Reports Page */}
        {activePage === 'Reports' && (
          <section className="card">
            <h2>Business Reports</h2>
            <p>View your business reports here.</p>
          </section>
        )}

      </main>
    </div>
  );
}

export default App;