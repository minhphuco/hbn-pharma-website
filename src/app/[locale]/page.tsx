import {getTranslations} from 'next-intl/server'
import {Link} from '@/navigation'
import {getProducts, getPartners, getHeroImageUrl, getAboutPage, urlFor} from '@/lib/sanity'

export const revalidate = 0

// ---- Hero Section ----
async function HeroSection({
  heroImageUrl,
  yearsLabel,
}: {
  heroImageUrl: string | null
  yearsLabel: string
}) {
  const t = await getTranslations('hero')
  return (
    <section className="relative min-h-[85vh] flex items-center bg-gradient-to-br from-primary-50 via-white to-primary-50 overflow-hidden pt-20">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary-100 rounded-full opacity-50 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-primary-100 rounded-full opacity-40 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-50 rounded-full opacity-30 blur-3xl" />
      </div>

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Content */}
          <div>
            <span className="inline-flex items-center gap-2 bg-primary-100 text-primary-700 text-xs font-heading font-semibold px-3 py-1.5 rounded-full mb-6 uppercase tracking-wider">
              <span className="w-1.5 h-1.5 bg-primary-500 rounded-full animate-pulse" />
              {t('tagline')}
            </span>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-neutral-900 leading-tight mb-6 text-balance">
              {t('title')}
            </h1>

            <p className="text-lg text-neutral-500 leading-relaxed mb-8 max-w-lg">
              {t('subtitle')}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/products" className="btn-primary text-base">
                {t('cta_primary')}
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link href="/about" className="btn-outline text-base">
                {t('cta_secondary')}
              </Link>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-4 mt-10">
              {['GMP', 'GDP', 'ISO 9001'].map((cert) => (
                <div key={cert} className="flex items-center gap-2 bg-white border border-neutral-200 rounded-lg px-3 py-2 shadow-sm">
                  <div className="w-6 h-6 bg-primary-500 rounded flex items-center justify-center">
                    <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-xs font-heading font-semibold text-neutral-700">{cert}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Visual */}
          <div className="relative hidden lg:block">
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              {/* Main circle */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full opacity-10" />
              {/* Inner image or default HBN badge */}
              <div className="absolute inset-8 bg-white rounded-full shadow-card-hover flex items-center justify-center overflow-hidden">
                {heroImageUrl ? (
                  <img
                    src={heroImageUrl}
                    alt="HBN Pharma"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="text-center">
                    <div className="w-24 h-24 bg-primary-500 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="font-heading font-bold text-white text-2xl">HBN</span>
                    </div>
                    <p className="font-heading font-semibold text-primary-700 text-sm">PHARMA</p>
                    <p className="text-xs text-neutral-400 italic mt-1">Together for long life</p>
                  </div>
                )}
              </div>
              {/* Floating cards */}
              <div className="absolute top-4 -right-4 bg-white rounded-card shadow-card p-3 flex items-center gap-2">
                <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center">
                  <svg className="w-4 h-4 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-heading font-bold text-neutral-900">Chứng nhận</p>
                  <p className="text-xs text-neutral-400">GMP - WHO</p>
                </div>
              </div>
              <div className="absolute bottom-8 -left-4 bg-white rounded-card shadow-card p-3 flex items-center gap-2">
                <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center">
                  <svg className="w-4 h-4 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-heading font-bold text-neutral-900">{yearsLabel} năm</p>
                  <p className="text-xs text-neutral-400">Kinh nghiệm</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ---- Stats Section ----
async function StatsSection({yearsLabel}: {yearsLabel: string}) {
  const t = await getTranslations('home')
  const stats = [
    {value: yearsLabel, label: t('stats_years')},
    {value: '200+', label: t('stats_products')},
    {value: '500+', label: t('stats_partners')},
    {value: '63', label: t('stats_provinces')},
  ]
  return (
    <section className="bg-primary-500 py-10">
      <div className="container-custom">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-3xl md:text-4xl font-heading font-bold text-white mb-1">{s.value}</p>
              <p className="text-sm text-primary-100">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ---- Featured Products Section ----
async function FeaturedProductsSection({
  sanityProducts,
  isEn,
}: {
  sanityProducts: any[] | null
  isEn: boolean
}) {
  const t = await getTranslations('home')
  const tp = await getTranslations('products')

  const fallbackProducts = [
    {
      id: 'hbn-vitamin-c-1000mg',
      name: 'HBN Vitamin C 1000mg',
      category: 'OTC',
      desc: 'Bổ sung Vitamin C, tăng cường miễn dịch.',
      imageUrl: null as string | null,
    },
    {
      id: 'hbn-calci-d3',
      name: 'HBN Calci D3',
      category: 'Thực phẩm chức năng',
      desc: 'Bổ sung canxi và Vitamin D3 cho xương chắc khỏe.',
      imageUrl: null as string | null,
    },
    {
      id: 'hbn-omega-3-6-9',
      name: 'HBN Omega 3-6-9',
      category: 'Thực phẩm chức năng',
      desc: 'Hỗ trợ tim mạch và não bộ.',
      imageUrl: null as string | null,
    },
  ]

  const featured =
    sanityProducts && sanityProducts.length > 0
      ? (sanityProducts.filter((p: any) => p.isFeatured).length > 0
          ? sanityProducts.filter((p: any) => p.isFeatured)
          : sanityProducts
        )
          .slice(0, 3)
          .map((p: any) => ({
            id: p.slug?.current || p._id,
            name: isEn && p.nameEn ? p.nameEn : p.name,
            category: (p.category || 'OTC').toUpperCase(),
            desc: isEn && p.shortDescEn ? p.shortDescEn : p.shortDesc || '',
            imageUrl: p.image ? urlFor(p.image) : null,
          }))
      : fallbackProducts

  const products = featured

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="section-title">{t('featured_products')}</h2>
            <p className="section-subtitle text-neutral-500">{t('featured_products_desc')}</p>
          </div>
          <Link href="/products" className="btn-outline shrink-0 self-start md:self-auto">
            {t('view_all')}
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {products.map((p) => (
            <Link
              key={p.id}
              href={{pathname: '/products/[id]', params: {id: String(p.id)}}}
              className="card group cursor-pointer block"
            >
              {/* Image */}
              <div className="aspect-[4/3] bg-primary-50 flex items-center justify-center group-hover:bg-primary-100 transition-colors overflow-hidden">
                {p.imageUrl ? (
                  <img src={p.imageUrl} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                ) : (
                  <div className="text-center">
                    <div className="w-16 h-16 bg-primary-200 rounded-full flex items-center justify-center mx-auto mb-2">
                      <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                      </svg>
                    </div>
                    <span className="text-xs text-primary-500 font-heading font-medium">{p.category}</span>
                  </div>
                )}
              </div>
              <div className="p-5">
                <span className="inline-block text-xs font-heading font-semibold text-primary-600 bg-primary-50 px-2 py-0.5 rounded mb-2">
                  {p.category}
                </span>
                <h3 className="font-heading font-semibold text-neutral-900 mb-2">{p.name}</h3>
                <p className="text-sm text-neutral-500 line-clamp-2 mb-4">{p.desc}</p>
                <span className="text-sm font-heading font-medium text-primary-600 group-hover:text-primary-700 flex items-center gap-1">
                  {tp('view_detail')}
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

// ---- About Snippet Section ----
async function AboutSnippetSection({
  aboutMilestones,
  isEn,
}: {
  aboutMilestones?: any[] | null
  isEn: boolean
}) {
  const t = await getTranslations('home')
  const values = [
    {icon: '🔬', title: 'Nghiên cứu & Đổi mới', desc: 'Không ngừng đầu tư R&D để tạo ra giải pháp điều trị hiệu quả'},
    {icon: '✅', title: 'Chất lượng Tiêu chuẩn', desc: 'Tuân thủ nghiêm ngặt GMP-WHO, GDP và các tiêu chuẩn quốc tế'},
    {icon: '🤝', title: 'Trách nhiệm Cộng đồng', desc: 'Đồng hành cùng sức khỏe cộng đồng, ưu tiên bệnh nhân'},
  ]

  return (
    <section className="section-padding bg-neutral-50">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="section-title">{t('about_section_title')}</h2>
            <p className="text-neutral-500 leading-relaxed mb-8">
              {t('about_section_desc')}
            </p>
            <div className="space-y-5">
              {values.map((v) => (
                <div key={v.title} className="flex items-start gap-4">
                  <span className="text-2xl shrink-0">{v.icon}</span>
                  <div>
                    <h4 className="font-heading font-semibold text-neutral-900 mb-1">{v.title}</h4>
                    <p className="text-sm text-neutral-500">{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <Link href="/about" className="btn-primary">
                Tìm hiểu thêm
              </Link>
            </div>
          </div>

          {/* Visual */}
          <div className="bg-primary-800 rounded-2xl p-8 text-white">
            <h3 className="font-heading font-bold text-2xl mb-6 text-primary-100">Thành tựu nổi bật</h3>
            <div className="space-y-4">
              {(aboutMilestones && aboutMilestones.length > 0
                ? aboutMilestones.slice(0, 5).map((m: any) => ({
                    year: m.year,
                    text: isEn ? m.descEn || m.descVi : m.descVi,
                  }))
                : [
                    {year: '2002', text: 'Thành lập Công ty Cổ Phần Dược Phẩm Hiệp Bách Niên'},
                    {year: '2008', text: 'Đạt chứng nhận GMP-WHO'},
                    {year: '2016', text: 'Đạt chứng nhận ISO 9001:2015'},
                    {year: '2020', text: 'Ra mắt dòng sản phẩm chăm sóc sức khỏe cao cấp'},
                    {year: '2024', text: 'Hơn 200 sản phẩm đăng ký lưu hành toàn quốc'},
                  ]
              ).map((item: any) => (
                <div key={item.year} className="flex gap-4 items-start">
                  <span className="text-xs font-heading font-bold text-primary-300 w-10 shrink-0 pt-0.5">{item.year}</span>
                  <div className="flex-1 border-l border-primary-700 pl-4">
                    <p className="text-sm text-primary-100">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ---- Partners Section ----
async function PartnersSection({sanityPartners}: {sanityPartners: any[] | null}) {
  const t = await getTranslations('home')
  const partners =
    sanityPartners && sanityPartners.length > 0
      ? sanityPartners.slice(0, 6).map((p: any) => ({
          name: p.name,
          logoUrl: p.logo ? urlFor(p.logo) : null,
        }))
      : Array.from({length: 6}).map((_, i) => ({
          name: `Đối tác ${i + 1}`,
          logoUrl: null as string | null,
        }))

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-10">
          <h2 className="section-title">{t('partners_title')}</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {partners.map((p, i) => (
            <Link
              key={i}
              href="/partners"
              className="bg-neutral-50 rounded-card p-5 flex items-center justify-center hover:shadow-card transition-shadow"
            >
              <div className="text-center">
                {p.logoUrl ? (
                  <img src={p.logoUrl} alt={p.name} className="w-12 h-12 object-contain mx-auto mb-2" />
                ) : (
                  <div className="w-12 h-12 bg-primary-100 text-primary-600 rounded-full mx-auto mb-2 flex items-center justify-center text-xl">
                    🤝
                  </div>
                )}
                <p className="text-xs text-neutral-600 font-heading font-medium line-clamp-2">{p.name}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

// ---- Page Assembly ----
export default async function HomePage({
  params,
}: {
  params: {locale?: string} | Promise<{locale?: string}>
}) {
  const resolvedParams = await params
  const isEn = resolvedParams?.locale === 'en'
  const [sanityProducts, sanityPartners, heroImageUrl, aboutData] = await Promise.all([
    getProducts(),
    getPartners(),
    getHeroImageUrl(),
    getAboutPage(),
  ])

  const yearsLabel = aboutData?.stats?.[0]?.number || '23+'

  return (
    <main>
      <HeroSection heroImageUrl={heroImageUrl} yearsLabel={yearsLabel} />
      <StatsSection yearsLabel={yearsLabel} />
      <FeaturedProductsSection sanityProducts={sanityProducts} isEn={isEn} />
      <AboutSnippetSection aboutMilestones={aboutData?.milestones} isEn={isEn} />
      <PartnersSection sanityPartners={sanityPartners} />
    </main>
  )
}
