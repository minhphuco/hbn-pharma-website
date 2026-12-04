import {Link} from '@/navigation';
import { notFound } from 'next/navigation';
import { getProductBySlug, urlFor } from '@/lib/sanity';
import PortableTextContent from '@/components/common/PortableTextContent';

export const revalidate = 0;

const DEFAULT_PRODUCTS: Record<string, { name: string; category: string; desc: string; fullDesc: string; ingredients: string; uses: string; dosage: string; warnings: string; img?: string | null }> = {
  '1': {
    name: 'HBN Vitamin C 1000mg',
    category: 'Thuốc OTC',
    desc: 'Bổ sung Vitamin C, tăng cường miễn dịch',
    fullDesc: 'HBN Vitamin C 1000mg là sản phẩm bổ sung vitamin C hàm lượng cao, giúp tăng cường hệ miễn dịch, chống oxy hóa và hỗ trợ hấp thu sắt. Được sản xuất theo tiêu chuẩn GMP-WHO.',
    ingredients: 'Ascorbic acid (Vitamin C) 1000mg, Tá dược vừa đủ 1 viên.',
    uses: 'Phòng và điều trị thiếu Vitamin C. Hỗ trợ tăng cường sức đề kháng.',
    dosage: 'Người lớn: 1 viên/ngày sau ăn. Trẻ em dưới 12 tuổi: theo chỉ định của bác sĩ.',
    warnings: 'Không dùng cho người mẫn cảm với thành phần của thuốc. Thận trọng khi dùng cho người sỏi thận.',
    img: null,
  },
};

export default async function ProductDetailPage({ params }: { params: { id: string; locale?: string } | Promise<{ id: string; locale?: string }> }) {
  const resolvedParams = await params;
  const id = resolvedParams.id;
  const isEn = resolvedParams.locale === 'en';

  // Try fetching from Sanity first
  let product: any = null;
  const sanityProduct = await getProductBySlug(id);

  if (sanityProduct) {
    const shortDesc = (isEn && sanityProduct.shortDescEn) ? sanityProduct.shortDescEn : (sanityProduct.shortDesc || '');
    const fullDescBlocks = (isEn && sanityProduct.fullDescEn?.length) ? sanityProduct.fullDescEn : sanityProduct.fullDesc;
    product = {
      name: (isEn && sanityProduct.nameEn) ? sanityProduct.nameEn : sanityProduct.name,
      category: sanityProduct.category || 'Dược phẩm',
      desc: shortDesc,
      fullDesc: fullDescBlocks || shortDesc,
      ingredients: (isEn && sanityProduct.ingredientsEn) ? sanityProduct.ingredientsEn : (sanityProduct.ingredients || 'Theo quy chuẩn Dược điển Việt Nam'),
      uses: (isEn && sanityProduct.usesEn) ? sanityProduct.usesEn : (sanityProduct.uses || 'Hỗ trợ tăng cường sức khỏe'),
      dosage: (isEn && sanityProduct.dosageEn) ? sanityProduct.dosageEn : (sanityProduct.dosage || 'Theo hướng dẫn sử dụng hoặc chỉ định của chuyên gia y tế'),
      warnings: (isEn && sanityProduct.warningsEn) ? sanityProduct.warningsEn : (sanityProduct.warnings || 'Đọc kỹ hướng dẫn trước khi dùng'),
      img: sanityProduct.image ? urlFor(sanityProduct.image) : null,
    };
  } else if (DEFAULT_PRODUCTS[id]) {
    product = DEFAULT_PRODUCTS[id];
  } else {
    // If not found by slug, fallback to product '1' or notFound
    notFound();
  }

  return (
    <main className="pt-20">
      <div className="container mx-auto px-4 py-12">
        {/* Breadcrumb */}
        <nav className="text-sm text-neutral-500 mb-8">
          <Link href="/" className="hover:text-primary-600">Trang chủ</Link>
          <span className="mx-2">/</span>
          <Link href="/products" className="hover:text-primary-600">Sản phẩm</Link>
          <span className="mx-2">/</span>
          <span className="text-neutral-900">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* Image */}
          <div className="bg-primary-50 rounded-2xl flex items-center justify-center min-h-[320px] overflow-hidden">
            {product.img ? (
              <img
                src={product.img}
                alt={product.name}
                className="w-full h-auto max-h-[450px] object-contain p-4"
              />
            ) : (
              <div className="text-8xl">💊</div>
            )}
          </div>

          {/* Info */}
          <div>
            <span className="inline-block bg-primary-100 text-primary-700 text-sm font-medium px-3 py-1 rounded-full mb-4">
              {product.category}
            </span>
            <h1 className="text-3xl font-bold text-neutral-900 mb-4">{product.name}</h1>
            <div className="mb-6">
              <PortableTextContent content={product.fullDesc} fallback={product.desc} />
            </div>

            <div className="space-y-4">
              {[
                { label: 'Thành phần', value: product.ingredients },
                { label: 'Công dụng', value: product.uses },
                { label: 'Liều dùng & Cách dùng', value: product.dosage },
                { label: 'Lưu ý & Chống chỉ định', value: product.warnings },
              ].map((item) => (
                <div key={item.label} className="border-l-4 border-primary-400 pl-4 py-1">
                  <div className="font-semibold text-neutral-900 mb-1">{item.label}</div>
                  <div className="text-neutral-600 text-sm whitespace-pre-line">{item.value}</div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="bg-primary-500 hover:bg-primary-600 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
              >
                Liên hệ tư vấn & đặt hàng
              </Link>
              <Link
                href="/products"
                className="border border-neutral-300 hover:border-primary-500 text-neutral-700 hover:text-primary-700 font-medium px-6 py-3 rounded-xl transition-colors"
              >
                Xem tất cả sản phẩm
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
