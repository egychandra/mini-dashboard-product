import Link from 'next/link';
import Image from 'next/image';

export default function ProductCard({ product }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded shadow-sm overflow-hidden">
      <Link className="block p-4" href={`/product/${product.id}`}>
          <div className="w-full h-48 relative mb-3">
            <Image
              src={product.image}
              alt={product.title}
              fill
              style={{ objectFit: "contain" }}
              loading="lazy"
            />
          </div>
          <h3 className="text-sm font-medium line-clamp-2">{product.title}</h3>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">{product.category}</p>
          <div className="mt-3 font-semibold">${product.price}</div>
      </Link>
    </div>
  );
}
