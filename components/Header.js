import Link from 'next/link';

export default function Header({ dark, onToggleTheme }) {
  return (
    <header className="bg-white dark:bg-gray-800 shadow-sm">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link className="text-xl font-semibold" href="/">
          Mini Dashboard
        </Link>
        <div className="flex items-center gap-4">
          <Link className="hidden sm:inline" href="/">Products</Link>
          <button
            onClick={onToggleTheme}
            className="px-3 py-1 rounded border dark:border-gray-700"
          >
            {dark ? 'Light' : 'Dark'}
          </button>
        </div>
      </div>
    </header>
  );
}
