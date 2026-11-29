'use client';

import { useState } from 'react';
import {Link} from '@/navigation';

export interface ProductItem {
  id: string | number;
  name: string;
  category: string;
  desc: string;
  img?: string | null;
  tag?: string | null;
}

const CATEGORIES = [
  { id: 'all', vi: 'Tất cả', en: 'All' },
  { id: 'otc', vi: 'Thuốc OTC', en: 'OTC Drugs' },
  { id: 'etc', vi: 'Thuốc ETC', en: 'ETC Drugs' },
  { id: 'thucpham', vi: 'Thực phẩm chức năng', en: 'Health Supplements' },
  { id: 'thietbi', vi: 'Thiết bị y tế', en: 'Medical Devices' },
];

export default function ProductList({ initialProducts }: { initialProducts: ProductItem[] }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [search, setSearch] = useState('');

  const filtered = initialProducts.filter((p) => {
    const matchCat = activeCategory === 'all' || p.category.toLowerCase() === activeCategory.toLowerCase();
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.desc.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <>
      {/* Filter & Search */}
      <section className="py-8 bg-white border-b border-neutral-200 sticky top-16 z-30">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Category tabs */}
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    activeCategory === cat.id
                      ? 'bg-primary-500 text-white'
                      : 'bg-neutral-100 text-neutral-600 hover:bg-primary-50 hover:text-primary-700'
                  }`}
                >
                  {cat.vi}
                </button>
              ))}
            </div>
            {/* Search */}
            <input
              type="text"
              placeholder="Tìm kiếm sản phẩm..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border border-neutral-300 rounded-lg px-4 py-2 text-sm w-full md:w-64 focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12 bg-neutral-50">
        <div className="container mx-auto px-4">
          {filtered.length === 0 ? (
            <div className="text-center py-20 text-neutral-400">
              <p className="text-xl">Không tìm thấy sản phẩm phù hợp.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map((product) => (
                <div key={product.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group flex flex-col">
                  {/* Product image */}
                  <div className="relative h-48 bg-primary-50 flex items-center justify-center overflow-hidden">
                    {product.img ? (
                      <img
                        src={product.img}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="text-5xl">💊</div>
                    )}
                    {product.tag && (
                      <span className="absolute top-3 right-3 bg-primary-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
                        {product.tag}
                      </span>
                    )}
                  </div>
                  {/* Product info */}
                  <div className="p-4 flex flex-col flex-grow">
                    <h3 className="font-bold text-neutral-900 mb-1 group-hover:text-primary-600 transition-colors line-clamp-1">
                      {product.name}
                    </h3>
                    <p className="text-neutral-500 text-sm mb-4 leading-relaxed line-clamp-2 flex-grow">{product.desc}</p>
                    <Link
                      href={{pathname: '/products/[id]', params: {id: String(product.id)}}}
                      className="inline-block w-full text-center bg-primary-500 hover:bg-primary-600 text-white text-sm font-medium py-2 rounded-lg transition-colors mt-auto"
                    >
                      Xem chi tiết
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
