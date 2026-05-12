"use client";
import { useEffect, useMemo, useState } from 'react';
import CardProduct from '@/components/CardProduct';
import { Product } from '@/types';

type SortBy = 'price' | 'rating';
type SortOrder = 'asc' | 'desc';

const ProductsPage = () => {

    const [products, setProducts] = useState<Product[]>([]);
    const [sortBy, setSortBy] = useState<SortBy>('price');
    const [sortOrder, setSortOrder] = useState<SortOrder>('asc');

    const sortedProducts = useMemo(() => {
        const copy = [...products];
        copy.sort((a, b) => {
            let diff = 0;
            if (sortBy === 'price') diff = a.price - b.price;
            else if (sortBy === 'rating') diff = a.rating.rate - b.rating.rate;
            return sortOrder === 'asc' ? diff : -diff;
        });
        return copy;
    }, [products, sortBy, sortOrder]);



    useEffect(() => { 
        try {
            const fetchProducts = async () => {
                const response = await fetch('https://fakestoreapi.com/products');
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                const data = await response.json();
                setProducts(data);
            };

            fetchProducts();
        } catch (error) {
            console.error('Error fetching products:', error);
        }
    }, []);
const toggleSortOrder = () => {
    setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
}

  return (
    <div>
      <h1>Products Page</h1>
      <p>Welcome to the products page. Here you can find all our amazing products.</p>
      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px', alignItems: 'center' }}>
        <label htmlFor="sort-by">Ordenar por:</label>
        <select
          id="sort-by"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as SortBy)}
        >
          <option value="price">Precio</option>
          <option value="rating">Rating</option>
        </select>
        <button onClick={toggleSortOrder}>
          {sortOrder === 'asc' ? '↑ Ascendente' : '↓ Descendente'}
        </button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }} >
        {sortedProducts.map((product) => (
            <CardProduct key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}   

export default ProductsPage;