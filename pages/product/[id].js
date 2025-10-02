import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { fetchProductById } from '../../lib/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorBox from '../../components/ErrorBox';
import Image from 'next/image';
import Link from 'next/link';

export default function ProductDetail() {
  const router = useRouter();
  const { id } = router.query;
  const [product, setProduct] = useState(null);
  const [err, setErr] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    async function load() {
      try {
        setLoading(true);
        const p = await fetchProductById(id);
        setProduct(p);
      } catch (e) {
        setErr(e.message || 'Failed to load product');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  if (loading) return <LoadingSpinner />;
  if (err) return <ErrorBox message={err} />;
  if (!product) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="md:col-span-1 bg-white dark:bg-gray-800 p-6 rounded shadow">
        <div className="w-full h-80 relative">
          <Image src={product.image} layout="fill" objectFit="contain" alt={product.title} />
        </div>
      </div>

      <div className="md:col-span-2 bg-white dark:bg-gray-800 p-6 rounded shadow">
        <nav className="text-sm mb-4">
          <Link className="text-blue-600 hover:underline" href={`/category/${encodeURIComponent(product.category)}`}>{product.category}</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-600">{product.title}</span>
        </nav>
        <h1 className="text-xl font-semibold">{product.title}</h1>
        <p className="mt-3 text-gray-700 dark:text-gray-300">{product.description}</p>
        <div className="mt-4 text-2xl font-bold">${product.price}</div>
        <div className="mt-2">Rating: {product.rating?.rate ?? '-'} ({product.rating?.count ?? 0} reviews)</div>
      </div>
    </div>
  );
}
