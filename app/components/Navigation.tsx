'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navigation() {
  const pathname = usePathname();
  
  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="bg-black/[.05] dark:bg-white/[.06] p-4 rounded-lg mb-8">
      <ul className="flex flex-wrap gap-6 justify-center sm:justify-start">
        {navItems.map((item) => (
          <li key={item.path}>
            <Link 
              href={item.path}
              className={`text-sm sm:text-base font-medium hover:underline hover:underline-offset-4 ${
                pathname === item.path ? 'text-blue-600 dark:text-blue-400 font-bold' : ''
              }`}
            >
              {item.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
