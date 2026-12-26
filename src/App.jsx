
import './App.css';

function App() {
  return (
    <div className="app-container">

      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="logo">SalesScope</h2>

        <nav>
          <p className="menu-title">MENU</p>

          <a className="active" href="#">Dashboard</a>
          <a href="#">Sales</a>
          <a href="#">Products</a>
          <a href="#">Customers</a>
          <a href="#">Reports</a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="main-content">

        {/* Header */}
        <header className="header">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome back! Here's your business overview.</p>
          </div>

          <div className="profile">
            <span>Admin</span>
            <div className="profile-icon">A</div>
          </div>
        </header>

        {/* Dashboard Cards */}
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

      </main>
    </div>
  );
}

export default App;
