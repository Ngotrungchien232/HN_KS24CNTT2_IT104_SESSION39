
import { useState } from 'react';
import './App.css';
import ProductForm from './components/ProductForm';
import ProductList from './components/ProductList';

interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
}

function App() {
  const [products, setProducts] = useState<Product[]>(() => {
 
    const savedProducts = localStorage.getItem('products');
    return savedProducts ? JSON.parse(savedProducts) : [];
  });

  const handleAdd = (product: Product) => {
    const updatedProducts = [...products, product];
    setProducts(updatedProducts);

    localStorage.setItem('products', JSON.stringify(updatedProducts));
  };

  const handleDelete = (id: number) => {
    const updatedProducts = products.filter((p) => p.id !== id);
    setProducts(updatedProducts);
   
    localStorage.setItem('products', JSON.stringify(updatedProducts));
  };

  return (
    <div className="min-h-screen bg-gray-100">
   
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900"></h1>
        </div>
      </header>

 
      <main>
        <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <div className="px-4 py-6 sm:px-0">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Form Section */}
              <div className="lg:col-span-1">
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <h2 className="text-xl font-semibold mb-6"></h2>
                  <ProductForm onAdd={handleAdd} />
                </div>
              </div>

       
              <div className="lg:col-span-2">
                <ProductList products={products} onDelete={handleDelete} />
              </div>
            </div>
          </div>
        </div>
      </main>

  
      
    </div>
  );
}

export default App;
