import { Link } from '@/navigation';
import { notFound } from 'next/navigation';
import { getPostBySlug, urlFor } from '@/lib/sanity';
import PortableTextContent from '@/components/common/PortableTextContent';

export const revalidate = 0;

export default async function NewsDetailPage({
  params,
}: {
  params: { id: string; locale?: string } | Promise<{ id: string; locale?: string }>;
}) {
  const resolvedParams = await params;
  const slug = resolvedParams.id;
  const isEn = resolvedParams.locale === 'en';

  const post = await getPostBySlug(slug);
  if (!post) {
    notFound();
  }

  const title = (isEn && post.titleEn) ? post.titleEn : (post.title || 'Bài viết');
  const body = (isEn && post.bodyEn?.length) ? post.bodyEn : post.body;
  const imageUrl = post.image ? urlFor(post.image) : null;
  const dateStr = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString('vi-VN')
    : '';

  return (
    <main className="pt-20 bg-neutral-50 min-h-screen">
      <article className="container mx-auto px-4 py-12 max-w-4xl">
        {/* Breadcrumb */}
        <nav className="text-sm text-neutral-500 mb-6">
          <Link href="/" className="hover:text-primary-600">
            Trang chủ
          </Link>
          <span className="mx-2">/</span>
          <Link href="/news" className="hover:text-primary-600">
            Tin tức
          </Link>
          <span className="mx-2">/</span>
          <span className="text-neutral-900 line-clamp-1">{title}</span>
        </nav>

        <div className="bg-white rounded-2xl shadow-sm p-6 md:p-10 border border-neutral-100">
          {/* Meta */}
          <div className="flex flex-wrap items-center gap-3 mb-4 text-sm">
            {post.category && (
              <span className="bg-primary-100 text-primary-700 text-xs font-semibold px-3 py-1 rounded-full">
                {post.category}
              </span>
            )}
            {dateStr && <span className="text-neutral-500">{dateStr}</span>}
            {post.readTime && (
              <span className="text-neutral-400">• {post.readTime} phút đọc</span>
            )}
            {post.author && (
              <span className="text-neutral-500">• Tác giả: {post.author}</span>
            )}
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-neutral-900 leading-tight mb-6">
            {title}
          </h1>

          {imageUrl && (
            <div className="mb-8 rounded-xl overflow-hidden bg-primary-50">
              <img
                src={imageUrl}
                alt={title}
                className="w-full max-h-[460px] object-cover"
              />
            </div>
          )}

          {/* Body */}
          <div className="prose max-w-none text-base">
            <PortableTextContent content={body} />
          </div>

          {/* Footer link */}
          <div className="mt-10 pt-6 border-t border-neutral-200 flex items-center justify-between">
            <Link
              href="/news"
              className="text-primary-600 hover:text-primary-700 font-semibold text-sm flex items-center gap-1"
            >
              &larr; Quay lại danh sách tin tức
            </Link>
            <Link
              href="/contact"
              className="bg-primary-500 hover:bg-primary-600 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors"
            >
              Liên hệ tư vấn
            </Link>
          </div>
        </div>
      </article>
    </main>
  );
}
