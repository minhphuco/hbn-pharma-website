'use client';

import { useState } from 'react';
import { Link } from '@/navigation';

export interface NewsPostItem {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  readTime: string;
  imageUrl: string | null;
}

const CATEGORIES = ['Tất cả', 'Sức khỏe', 'Dược phẩm', 'Tin công ty', 'Nghiên cứu'];

export default function NewsList({ initialPosts }: { initialPosts: NewsPostItem[] }) {
  const [activeCategory, setActiveCategory] = useState('Tất cả');

  const filtered =
    activeCategory === 'Tất cả'
      ? initialPosts
      : initialPosts.filter((p) => p.category === activeCategory);

  return (
    <>
      {/* Category filter */}
      <section className="py-6 bg-white border-b border-neutral-200">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-2 justify-center">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  cat === activeCategory
                    ? 'bg-primary-500 text-white'
                    : 'bg-neutral-100 text-neutral-600 hover:bg-primary-50 hover:text-primary-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Posts grid */}
      <section className="py-12 bg-neutral-50">
        <div className="container mx-auto px-4">
          {filtered.length === 0 ? (
            <div className="text-center py-16 text-neutral-400">
              <p className="text-lg">Chưa có bài viết trong chuyên mục này.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((post, i) => (
                <article
                  key={post.id}
                  className={`bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col ${
                    i === 0 ? 'md:col-span-2 lg:col-span-1' : ''
                  }`}
                >
                  <Link
                    href={{ pathname: '/news/[id]', params: { id: post.slug } }}
                    className="h-48 bg-primary-50 flex items-center justify-center overflow-hidden relative block"
                  >
                    {post.imageUrl ? (
                      <img
                        src={post.imageUrl}
                        alt={post.title}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <span className="text-5xl">📰</span>
                    )}
                  </Link>
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="bg-primary-100 text-primary-700 text-xs font-medium px-2.5 py-1 rounded-full">
                        {post.category}
                      </span>
                      <span className="text-neutral-400 text-xs">{post.readTime} đọc</span>
                    </div>
                    <h2 className="font-bold text-neutral-900 mb-2 leading-snug hover:text-primary-600 transition-colors line-clamp-2">
                      <Link href={{ pathname: '/news/[id]', params: { id: post.slug } }}>
                        {post.title}
                      </Link>
                    </h2>
                    <p className="text-neutral-500 text-sm mb-4 leading-relaxed line-clamp-3 flex-grow">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between pt-4 border-t border-neutral-100 mt-auto">
                      <span className="text-neutral-400 text-xs">{post.date}</span>
                      <Link
                        href={{ pathname: '/news/[id]', params: { id: post.slug } }}
                        className="text-primary-600 hover:text-primary-700 text-sm font-medium"
                      >
                        Đọc tiếp &rarr;
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
