import React from 'react';
import ProductList from './components/ProductList';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="app-header">
        <div className="brand">
          <h1>ViteShop</h1>
          <p>Premium Collection</p>
        </div>
        <div className="header-actions">
          <button className="icon-btn" title="Search">🔍</button>
          <button className="icon-btn" title="Cart">🛒</button>
        </div>
      </header>
      <main>
        <ProductList />
      </main>
      <footer className="app-footer">
        <p>&copy; {new Date().getFullYear()} ViteShop. Designed with precision.</p>
      </footer>
    </div>
  );
}

export default App;
