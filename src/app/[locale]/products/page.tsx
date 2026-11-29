import {Link} from '@/navigation';
import ProductList, { ProductItem } from '@/components/products/ProductList';
import { getProducts, urlFor } from '@/lib/sanity';

export const revalidate = 0;

const DEFAULT_PRODUCTS: ProductItem[] = [
  { id: '1', name: 'HBN Vitamin C 1000mg', category: 'otc', desc: 'Bổ sung Vitamin C, tăng cường miễn dịch', img: null, tag: 'Bán chạy' },
  { id: '2', name: 'HBN Calci D3', category: 'thucpham', desc: 'Bổ sung canxi và Vitamin D3 cho xương chắc khỏe', img: null, tag: null },
  { id: '3', name: 'HBN Paracetamol 500', category: 'otc', desc: 'Giảm đau, hạ sốt nhanh', img: null, tag: null },
  { id: '4', name: 'HBN Omega 3-6-9', category: 'thucpham', desc: 'Hỗ trợ tim mạch và não bộ', img: null, tag: 'Mới' },
  { id: '5', name: 'HBN Amoxicillin 500', category: 'etc', desc: 'Kháng sinh phổ rộng', img: null, tag: null },
  { id: '6', name: 'HBN B-Complex', category: 'thucpham', desc: 'Bổ sung vitamin nhóm B tổng hợp', img: null, tag: null },
  { id: '7', name: 'HBN Máy đo huyết áp', category: 'thietbi', desc: 'Đo huyết áp tự động, chính xác cao', img: null, tag: 'Mới' },
  { id: '8', name: 'HBN Cetirizine 10mg', category: 'otc', desc: 'Kháng histamin, điều trị dị ứng', img: null, tag: null },
];

export default async function ProductsPage() {
  const sanityProducts = await getProducts();

  const products: ProductItem[] = sanityProducts && sanityProducts.length > 0
    ? sanityProducts.map((p: any) => ({
        id: p.slug?.current || p._id,
        name: p.name || 'Sản phẩm chưa đặt tên',
        category: p.category || 'otc',
        desc: p.shortDesc || '',
        img: p.image ? urlFor(p.image) : null,
        tag: p.isFeatured ? 'Nổi bật' : p.isNew ? 'Mới' : null,
      }))
    : DEFAULT_PRODUCTS;

  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="bg-primary-800 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Danh Mục Sản Phẩm</h1>
          <p className="text-xl text-primary-100 max-w-2xl mx-auto">
            Dược phẩm chất lượng cao đạt chuẩn GMP-WHO và các sản phẩm chăm sóc sức khỏe toàn diện
          </p>
        </div>
      </section>

      {/* Product List with Filter and Search */}
      <ProductList initialProducts={products} />

      {/* CTA - Become a distributor */}
      <section className="py-16 bg-primary-800 text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Trở Thành Nhà Phân Phối Cùng HBN Pharma</h2>
          <p className="text-primary-100 mb-8 max-w-xl mx-auto">
            Hợp tác bền vững cùng mạng lưới phân phối hơn 1.000 nhà thuốc và bệnh viện trên cả nước.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-primary-700 hover:bg-primary-50 font-semibold px-8 py-3 rounded-xl transition-colors"
          >
            Liên hệ hợp tác ngay
          </Link>
        </div>
      </section>
    </main>
  );
}
