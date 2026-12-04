import { getPosts, urlFor } from '@/lib/sanity';
import NewsList, { NewsPostItem } from '@/components/news/NewsList';

export const revalidate = 0;

const DEFAULT_POSTS: NewsPostItem[] = [
  { id: '1', slug: 'vitamin-c-va-suc-de-khang', title: 'Vitamin C và vai trò tăng cường sức đề kháng', excerpt: 'Tìm hiểu tại sao Vitamin C là vi chất thiết yếu trong mùa cúm và cách bổ sung đúng liều lượng.', date: '2026-11-10', category: 'Sức khỏe', readTime: '4 phút', imageUrl: null },
  { id: '2', slug: 'gdp-trong-phan-phoi-duoc-pham', title: 'Tiêu chuẩn GDP và tầm quan trọng trong phân phối dược phẩm', excerpt: 'GDP (Good Distribution Practice) đảm bảo chất lượng thuốc từ nhà máy đến tay người tiêu dùng.', date: '2026-11-01', category: 'Dược phẩm', readTime: '6 phút', imageUrl: null },
  { id: '3', slug: 'hbn-pharma-dat-chung-nhan-iso', title: 'HBN Pharma đạt chứng nhận ISO 9001:2015 lần 3', excerpt: 'Niềm tự hào khi HBN Pharma tiếp tục được tái chứng nhận ISO 9001:2015 từ tổ chức Bureau Veritas.', date: '2026-10-20', category: 'Tin công ty', readTime: '3 phút', imageUrl: null },
  { id: '4', slug: 'omega-3-va-suc-khoe-tim-mach', title: 'Omega-3 và lợi ích vượt trội cho sức khỏe tim mạch', excerpt: 'Các nghiên cứu mới nhất chứng minh vai trò của Omega-3 trong việc giảm nguy cơ bệnh tim mạch.', date: '2026-10-05', category: 'Sức khỏe', readTime: '5 phút', imageUrl: null },
  { id: '5', slug: 'hbn-pharma-tai-trien-lam-pharmed-expo', title: 'HBN Pharma tại triển lãm Pharmed Expo 2026', excerpt: 'Hơn 20 sản phẩm mới ra mắt tại gian hàng HBN Pharma trong triển lãm dược phẩm lớn nhất năm.', date: '2026-09-18', category: 'Tin công ty', readTime: '3 phút', imageUrl: null },
  { id: '6', slug: 'canxi-cho-tre-em-va-nguoi-cao-tuoi', title: 'Canxi và tầm quan trọng với trẻ em và người cao tuổi', excerpt: 'Canxi không chỉ quan trọng với trẻ đang phát triển, mà còn thiết yếu để phòng ngừa loãng xương ở người lớn tuổi.', date: '2026-09-02', category: 'Sức khỏe', readTime: '4 phút', imageUrl: null },
];

export default async function NewsPage({
  params,
}: {
  params: { locale?: string } | Promise<{ locale?: string }>;
}) {
  const resolvedParams = await params;
  const isEn = resolvedParams?.locale === 'en';
  const sanityPosts = await getPosts();

  const posts: NewsPostItem[] =
    sanityPosts && sanityPosts.length > 0
      ? sanityPosts.map((p: any) => ({
          id: p._id,
          slug: p.slug?.current || p._id,
          title: (isEn && p.titleEn) ? p.titleEn : (p.title || 'Bài viết chưa đặt tên'),
          excerpt: (isEn && p.excerptEn) ? p.excerptEn : (p.excerpt || ''),
          date: p.publishedAt ? new Date(p.publishedAt).toLocaleDateString('vi-VN') : 'Mới đăng',
          category: p.category || 'Tin tức',
          readTime: p.readTime ? `${p.readTime} phút` : '3 phút',
          imageUrl: p.image ? urlFor(p.image) : null,
        }))
      : DEFAULT_POSTS;

  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="bg-primary-800 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Tin Tức & Hoạt Động</h1>
          <p className="text-xl text-primary-100 max-w-2xl mx-auto">
            Cập nhật kiến thức y dược, tiến bộ công nghệ sản xuất và tin tức mới nhất từ HBN Pharma
          </p>
        </div>
      </section>

      <NewsList initialPosts={posts} />
    </main>
  );
}
