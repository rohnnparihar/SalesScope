import { useState, useEffect } from 'react';
import './App.css';

function App() {

  const [activePage, setActivePage] = useState('Dashboard');

  // Stores product form values
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: '',
    stock: ''
  });

  // Loads saved products from LocalStorage
  const [products, setProducts] = useState(() => {
    const savedProducts = localStorage.getItem('salesScopeProducts');

    return savedProducts ? JSON.parse(savedProducts) : [];
  });

  // Saves products whenever they change
  useEffect(() => {
    localStorage.setItem(
      'salesScopeProducts',
      JSON.stringify(products)
    );
  }, [products]);

  // Continue your existing code here...

  const menuItems = [
    'Dashboard',
    'Sales',
    'Products',
    'Customers',
    'Reports'
  ];

  function handleDelete(productId) {
  const confirmDelete = window.confirm(
    'Are you sure you want to delete this product?'
  );

  if (confirmDelete) {
    setProducts((previousProducts) =>
      previousProducts.filter(
        (product) => product.id !== productId
      )
    );
  }
}

function handleEdit(product) {
  setFormData({
    name: product.name,
    category: product.category,
    price: String(product.price),
    stock: String(product.stock)
  });

  setProducts((previousProducts) =>
    previousProducts.filter(
      (item) => item.id !== product.id
    )
  );
}

  // Updates form values when the user types
  function handleChange(event) {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value
    });
  }

  // Adds a new product
  function handleSubmit(event) {
    event.preventDefault();

    const newProduct = {
      id: Date.now(),
      name: formData.name.trim(),
      category: formData.category.trim(),
      price: Number(formData.price),
      stock: Number(formData.stock)
    };

  setProducts((previousProducts) => {
  return [...previousProducts, newProduct];
});

    // Clears the form
    setFormData({
      name: '',
      category: '',
      price: '',
      stock: ''
    });
  }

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
              <h2>{products.length}</h2>
              <span>Products added</span>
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
          <section className="products-section">

            <div className="card product-form-card">
              <h2>Add New Product</h2>
              <p>Enter the details of your retail product.</p>

              <form onSubmit={handleSubmit} className="product-form">

                <div className="form-group">
                  <label htmlFor="name">Product Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="e.g. Rice"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="category">Category</label>
                  <input
                    id="category"
                    name="category"
                    type="text"
                    placeholder="e.g. Grocery"
                    value={formData.category}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="price">Price (₹)</label>
                  <input
                    id="price"
                    name="price"
                    type="number"
                    placeholder="e.g. 100"
                    min="0.01"
                    step="0.01"
                    value={formData.price}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="stock">Stock Quantity</label>
                  <input
                    id="stock"
                    name="stock"
                    type="number"
                    placeholder="e.g. 50"
                    min="0"
                    step="1"
                    value={formData.stock}
                    onChange={handleChange}
                    required
                  />
                </div>

                <button type="submit" className="add-product-btn">
                  Add Product
                </button>

              </form>
            </div>

            {/* Product Table */}
            <div className="card product-table-card">
              <h2>Product Inventory</h2>

              {products.length === 0 ? (
                <p className="empty-message">
                  No products added yet. Add your first product above.
                </p>
              ) : (
                <div className="table-wrapper">
                  <table className="product-table">
                    <thead>
                      <tr>
                        <th>Product Name</th>
                        <th>Category</th>
                        <th>Price</th>
                        <th>Stock</th>
                        <th>Actions</th>
                      </tr>
                    </thead>

                    <tbody>
                      {products.map((product) => (
                        <tr key={product.id}>
  <td>{product.name}</td>
  <td>{product.category}</td>
  <td>₹{product.price.toFixed(2)}</td>
  <td>{product.stock}</td>

  <td>
    <button
      type="button"
      onClick={() => handleEdit(product)}
    >
      Edit
    </button>

    <button
      type="button"
      onClick={() => handleDelete(product.id)}
    >
      Delete
    </button>
  </td>
</tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

          </section>
        )}

        {/* Other Pages */}
        {activePage === 'Sales' && (
          <section className="card">
            <h2>Sales Management</h2>
            <p>Manage your sales transactions here.</p>
          </section>
        )}

        {activePage === 'Customers' && (
          <section className="card">
            <h2>Customer Management</h2>
            <p>Manage your customer details here.</p>
          </section>
        )}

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