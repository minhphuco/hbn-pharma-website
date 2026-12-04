import { getAboutPage, getTeamMembers, urlFor } from '@/lib/sanity';

export const revalidate = 0;

const DEFAULT_MILESTONES = [
  { year: '2002', descVi: 'Thành lập Công ty Cổ Phần Dược Phẩm Hiệp Bách Niên', descEn: 'Founded HBN Pharma Joint Stock Company' },
  { year: '2008', descVi: 'Đạt chứng nhận GMP-WHO', descEn: 'Achieved GMP-WHO certification' },
  { year: '2012', descVi: 'Mở rộng thị trường sang các nước Đông Nam Á', descEn: 'Expanded to Southeast Asian markets' },
  { year: '2016', descVi: 'Đạt chứng nhận ISO 9001:2015', descEn: 'Achieved ISO 9001:2015 certification' },
  { year: '2020', descVi: 'Ra mắt dòng sản phẩm chăm sóc sức khỏe cao cấp', descEn: 'Launched premium healthcare product line' },
  { year: '2024', descVi: 'Hơn 200 sản phẩm đăng ký lưu hành toàn quốc', descEn: 'Over 200 registered products nationwide' },
];

const DEFAULT_VALUES = [
  { icon: '🌿', titleVi: 'Chất lượng', titleEn: 'Quality', descVi: 'Cam kết tiêu chuẩn GMP cao nhất trong mọi sản phẩm', descEn: 'Committed to the highest GMP standards in every product' },
  { icon: '🤝', titleVi: 'Tin cậy', titleEn: 'Trust', descVi: 'Xây dựng niềm tin với khách hàng qua từng sản phẩm', descEn: 'Building trust with customers through every product' },
  { icon: '💡', titleVi: 'Đổi mới', titleEn: 'Innovation', descVi: 'Liên tục nghiên cứu và phát triển giải pháp sức khỏe mới', descEn: 'Continuously researching new healthcare solutions' },
  { icon: '🌍', titleVi: 'Trách nhiệm', titleEn: 'Responsibility', descVi: 'Trách nhiệm với cộng đồng và môi trường', descEn: 'Responsible to community and environment' },
];

const DEFAULT_STATS = [
  { number: '23+', labelVi: 'Năm kinh nghiệm', labelEn: 'Years of Experience' },
  { number: '200+', labelVi: 'Sản phẩm đăng ký', labelEn: 'Registered Products' },
  { number: '500+', labelVi: 'Nhà phân phối', labelEn: 'Distributors' },
  { number: '10M+', labelVi: 'Khách hàng tin dùng', labelEn: 'Trusted Customers' },
];

const DEFAULT_LEADERS = [
  { name: 'Nguyễn Văn A', roleVi: 'Chủ tịch HĐQT', roleEn: 'Chairman of the Board', photo: null },
  { name: 'Trần Thị B', roleVi: 'Tổng Giám đốc', roleEn: 'General Director', photo: null },
  { name: 'Lê Văn C', roleVi: 'Giám đốc Kỹ thuật', roleEn: 'Technical Director', photo: null },
  { name: 'Phạm Thị D', roleVi: 'Giám đốc Kinh doanh', roleEn: 'Commercial Director', photo: null },
];

export default async function AboutPage({
  params,
}: {
  params: { locale?: string } | Promise<{ locale?: string }>;
}) {
  const resolvedParams = await params;
  const isEn = resolvedParams?.locale === 'en';

  const [aboutData, sanityTeam] = await Promise.all([getAboutPage(), getTeamMembers()]);

  const heroTitle = isEn
    ? aboutData?.heroTitleEn || 'About Us'
    : aboutData?.heroTitle || 'Về Chúng Tôi';
  const heroSubtitle = isEn
    ? aboutData?.heroSubtitleEn ||
      'Over 23 years accompanying Vietnamese health - HBN Pharma is proud to be one of the leading pharmaceutical enterprises in Vietnam.'
    : aboutData?.heroSubtitle ||
      'Hơn 23 năm đồng hành cùng sức khỏe người Việt - HBN Pharma tự hào là một trong những doanh nghiệp dược phẩm hàng đầu Việt Nam.';

  const missionTitle = isEn
    ? aboutData?.missionTitleEn || 'Mission'
    : aboutData?.missionTitle || 'Sứ mệnh';
  const missionContent = isEn
    ? aboutData?.missionContentEn ||
      'Research, manufacture, and supply high-quality pharmaceutical products, contributing to improving the health and quality of life for people in Vietnam and the region.'
    : aboutData?.missionContent ||
      'Nghiên cứu, sản xuất và cung ứng các sản phẩm dược phẩm chất lượng cao, góp phần nâng cao sức khỏe và chất lượng cuộc sống của người dân Việt Nam và khu vực.';

  const visionTitle = isEn
    ? aboutData?.visionTitleEn || 'Vision'
    : aboutData?.visionTitle || 'Tầm nhìn';
  const visionContent = isEn
    ? aboutData?.visionContentEn ||
      'To become a leading trusted pharmaceutical company in Southeast Asia by 2030, with a diverse product portfolio meeting all healthcare needs.'
    : aboutData?.visionContent ||
      'Trở thành doanh nghiệp dược phẩm được tin cậy hàng đầu tại Đông Nam Á vào năm 2030, với danh mục sản phẩm đa dạng đáp ứng mọi nhu cầu chăm sóc sức khỏe.';

  const stats =
    aboutData?.stats && aboutData.stats.length > 0 ? aboutData.stats : DEFAULT_STATS;
  const milestones =
    aboutData?.milestones && aboutData.milestones.length > 0
      ? aboutData.milestones
      : DEFAULT_MILESTONES;
  const coreValues =
    aboutData?.coreValues && aboutData.coreValues.length > 0
      ? aboutData.coreValues
      : DEFAULT_VALUES;

  const leaders =
    sanityTeam && sanityTeam.length > 0
      ? sanityTeam.map((m: any) => ({
          name: m.name,
          roleVi: m.role || 'Lãnh đạo',
          roleEn: m.roleEn || m.role || 'Leader',
          photo: m.photo ? urlFor(m.photo) : null,
        }))
      : DEFAULT_LEADERS;

  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="bg-primary-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">{heroTitle}</h1>
          <p className="text-xl text-primary-100 max-w-3xl mx-auto leading-relaxed">
            {heroSubtitle}
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-neutral-900 mb-6">
                {isEn ? 'Mission & Vision' : 'Sứ mệnh & Tầm nhìn'}
              </h2>
              <div className="space-y-6">
                <div className="border-l-4 border-primary-500 pl-6">
                  <h3 className="text-xl font-semibold text-primary-700 mb-2">{missionTitle}</h3>
                  <p className="text-neutral-600 leading-relaxed whitespace-pre-line">
                    {missionContent}
                  </p>
                </div>
                <div className="border-l-4 border-primary-500 pl-6">
                  <h3 className="text-xl font-semibold text-primary-700 mb-2">{visionTitle}</h3>
                  <p className="text-neutral-600 leading-relaxed whitespace-pre-line">
                    {visionContent}
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-primary-50 rounded-2xl p-8">
              <div className="grid grid-cols-2 gap-6">
                {stats.map((stat: any, idx: number) => (
                  <div key={stat._key || idx} className="text-center">
                    <div className="text-3xl font-bold text-primary-600 mb-1">{stat.number}</div>
                    <div className="text-sm text-neutral-600">
                      {isEn ? stat.labelEn || stat.labelVi : stat.labelVi}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-neutral-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-neutral-900 text-center mb-12">
            {isEn ? 'Development History' : 'Lịch Sử Phát Triển'}
          </h2>
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-primary-200"></div>
            <div className="space-y-8">
              {milestones.map((m: any, i: number) => (
                <div
                  key={m._key || `${m.year}-${i}`}
                  className={`flex items-center ${i % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                >
                  <div className={`w-5/12 ${i % 2 === 0 ? 'text-right pr-8' : 'text-left pl-8'}`}>
                    <div className="bg-white rounded-xl p-4 shadow-sm border border-primary-100">
                      <div className="text-primary-600 font-bold text-lg mb-1">{m.year}</div>
                      <p className="text-neutral-700 text-sm whitespace-pre-line">
                        {isEn ? m.descEn || m.descVi : m.descVi}
                      </p>
                    </div>
                  </div>
                  <div className="w-2/12 flex justify-center">
                    <div className="w-4 h-4 rounded-full bg-primary-500 border-4 border-white shadow-md z-10"></div>
                  </div>
                  <div className="w-5/12"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-neutral-900 text-center mb-12">
            {isEn ? 'Core Values' : 'Giá Trị Cốt Lõi'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((v: any, idx: number) => (
              <div
                key={v._key || idx}
                className="text-center p-6 rounded-2xl bg-primary-50 hover:bg-primary-100 transition-colors"
              >
                <div className="text-4xl mb-4">{v.icon || '🌿'}</div>
                <h3 className="text-xl font-bold text-primary-700 mb-3">
                  {isEn ? v.titleEn || v.titleVi : v.titleVi}
                </h3>
                <p className="text-neutral-600 text-sm leading-relaxed">
                  {isEn ? v.descEn || v.descVi : v.descVi}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-20 bg-neutral-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-neutral-900 text-center mb-12">
            {isEn ? 'Leadership Team' : 'Đội Ngũ Lãnh Đạo'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {leaders.map((l: any) => (
              <div
                key={l.name}
                className="bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-24 h-24 rounded-full bg-primary-100 mx-auto mb-4 flex items-center justify-center overflow-hidden border-2 border-primary-200">
                  {l.photo ? (
                    <img src={l.photo} alt={l.name} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-3xl text-primary-600 font-bold">{l.name.charAt(0)}</span>
                  )}
                </div>
                <h3 className="font-bold text-neutral-900 mb-1">{l.name}</h3>
                <p className="text-primary-600 text-sm font-medium">
                  {isEn ? l.roleEn : l.roleVi}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
