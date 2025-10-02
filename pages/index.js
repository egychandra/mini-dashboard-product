import { useEffect, useState } from 'react';
import { fetchProducts, fetchCategories } from '../lib/api';
import ProductCard from '../components/ProductCard';
import SearchBar from '../components/SearchBar';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorBox from '../components/ErrorBox';
import InfiniteScroll from 'react-infinite-scroll-component';
import Link from 'next/link';

export default function Home() {
  const [allProducts, setAllProducts] = useState([]);
  const [displayed, setDisplayed] = useState([]);
  const [visibleCount, setVisibleCount] = useState(12);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);
  const [categories, setCategories] = useState([]);
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        const [products, cats] = await Promise.all([fetchProducts(), fetchCategories()]);
        setAllProducts(products);
        setCategories(cats);
        setDisplayed(products.slice(0, visibleCount));
      } catch (e) {
        setErr(e.message || 'Failed to load products');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  useEffect(() => {
    let filtered = allProducts;
    if (categoryFilter) {
      filtered = filtered.filter(p => p.category === categoryFilter);
    }
    if (query) {
      const q = query.toLowerCase();
      filtered = filtered.filter(p => p.title.toLowerCase().includes(q));
    }
    setDisplayed(filtered.slice(0, visibleCount));
  }, [allProducts, visibleCount, query, categoryFilter]);

  const fetchMore = () => {
    setVisibleCount((v) => v + 8);
  };

  if (loading) return <LoadingSpinner />;
  if (err) return <ErrorBox message={err} />;

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Products</h1>
        <Link className="text-sm text-gray-500" href="https://fakestoreapi.com/" target='_blank'>API: fakestoreapi.com</Link>
      </div>

      <SearchBar
        onSearch={(q) => { setQuery(q); setVisibleCount(12); }}
        categories={categories}
        onCategoryChange={(c) => { setCategoryFilter(c); setVisibleCount(12); }}
      />

      <InfiniteScroll
        dataLength={displayed.length}
        next={fetchMore}
        hasMore={displayed.length < ( (categoryFilter || query) ? allProducts.filter(p => (categoryFilter ? p.category === categoryFilter : true) && (query ? p.title.toLowerCase().includes(query.toLowerCase()) : true)).length : allProducts.length )}
        loader={<LoadingSpinner />}
        style={{ overflow: 'visible' }}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {displayed.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </InfiniteScroll>
      <div className="mt-6 text-sm text-gray-500">
        Showing {displayed.length} of {allProducts.length} products
      </div>
    </div>
  );
}
