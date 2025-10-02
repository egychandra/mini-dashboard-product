import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { fetchProductsByCategory } from '../../lib/api';
import ProductCard from '../../components/ProductCard';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorBox from '../../components/ErrorBox';
import InfiniteScroll from 'react-infinite-scroll-component';

export default function CategoryPage() {
  const router = useRouter();
  const { category } = router.query;
  const [products, setProducts] = useState([]);
  const [visibleCount, setVisibleCount] = useState(12);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);

  useEffect(() => {
    if (!category) return;
    async function load() {
      try {
        setLoading(true);
        const data = await fetchProductsByCategory(category);
        setProducts(data);
      } catch (e) {
        setErr(e.message || 'Failed to load category');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [category]);

  const fetchMore = () => setVisibleCount(v => v + 8);

  if (loading) return <LoadingSpinner />;
  if (err) return <ErrorBox message={err} />;

  const displayed = products.slice(0, visibleCount);

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Category: {category}</h1>

      <InfiniteScroll
        dataLength={displayed.length}
        next={fetchMore}
        hasMore={displayed.length < products.length}
        loader={<LoadingSpinner />}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {displayed.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </InfiniteScroll>
    </div>
  );
}
