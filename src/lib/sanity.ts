import { createClient } from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';
import { siteConfig, SiteConfig } from '@/config/site';

export const sanityClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'eco5nq0w',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2024-01-01',
  useCdn: false, // Set false to immediately reflect edits from Sanity Studio without waiting for CDN cache
});

const builder = imageUrlBuilder(sanityClient);

export function urlFor(source: any) {
  if (!source) return '';
  return builder.image(source).auto('format').fit('max').url();
}

// ===== GROQ Queries =====

export const QUERIES = {
  // Site settings
  siteSettings: `*[_type == "siteSettings"][0]`,

  // About page
  aboutPage: `*[_type == "aboutPage"][0]`,

  // All products
  products: `*[_type == "product"] | order(order asc) {
    _id,
    name,
    nameEn,
    slug,
    category,
    shortDesc,
    shortDescEn,
    image,
    isFeatured,
    isNew
  }`,

  // Products by category
  productsByCategory: (category: string) => `*[_type == "product" && category == "${category}"] | order(order asc) {
    _id,
    name,
    nameEn,
    slug,
    category,
    shortDesc,
    shortDescEn,
    image,
    isFeatured
  }`,

  // Single product
  productBySlug: `*[_type == "product" && (slug.current == $slug || _id == $slug)][0] {
    _id,
    name,
    nameEn,
    slug,
    category,
    shortDesc,
    shortDescEn,
    fullDesc,
    fullDescEn,
    ingredients,
    ingredientsEn,
    uses,
    usesEn,
    dosage,
    dosageEn,
    warnings,
    warningsEn,
    image,
    gallery,
    registrationNumber,
    manufacturer
  }`,

  // All news/posts
  posts: `*[_type == "post"] | order(publishedAt desc) {
    _id,
    title,
    titleEn,
    slug,
    excerpt,
    excerptEn,
    publishedAt,
    category,
    image,
    readTime,
    author
  }`,

  // Single post
  postBySlug: `*[_type == "post" && (slug.current == $slug || _id == $slug)][0] {
    _id,
    title,
    titleEn,
    slug,
    body,
    bodyEn,
    publishedAt,
    category,
    image,
    readTime,
    author
  }`,

  // Team members
  team: `*[_type == "teamMember"] | order(order asc) {
    _id,
    name,
    role,
    roleEn,
    photo,
    bio,
    bioEn
  }`,

  // Partners
  partners: `*[_type == "partner"] | order(order asc) {
    _id,
    name,
    logo,
    website
  }`,

  // Certifications
  certifications: `*[_type == "certification"] | order(order asc) {
    _id,
    name,
    nameEn,
    issuedBy,
    image,
    validUntil
  }`,
};

/**
 * Fetch dynamic site settings from Sanity Studio CMS
 * If not yet created or fields missing, fallbacks safely to siteConfig
 */
export async function getSiteSettings(): Promise<SiteConfig> {
  try {
    const settings = await sanityClient.fetch(QUERIES.siteSettings);
    if (settings && (settings.hotline || settings.addressHcm || settings.email)) {
      const hotline = settings.hotline || siteConfig.hotline;
      const hotlineRaw = hotline.replace(/[^0-9+]/g, '') || siteConfig.hotlineRaw;

      return {
        companyName: siteConfig.companyName,
        companyNameEn: siteConfig.companyNameEn,
        hotline: hotline,
        hotlineRaw: hotlineRaw,
        hotlineLabel: hotline,
        email: settings.email || siteConfig.email,
        website: siteConfig.website,
        officeHcm: {
          titleVi: siteConfig.officeHcm.titleVi,
          titleEn: siteConfig.officeHcm.titleEn,
          addressVi: settings.addressHcm || siteConfig.officeHcm.addressVi,
          addressEn: settings.addressHcmEn || siteConfig.officeHcm.addressEn,
          phone: hotline,
          phoneRaw: hotlineRaw,
        },
        officeHn: {
          titleVi: siteConfig.officeHn.titleVi,
          titleEn: siteConfig.officeHn.titleEn,
          addressVi: settings.addressHn || siteConfig.officeHn.addressVi,
          addressEn: settings.addressHnEn || siteConfig.officeHn.addressEn,
          phone: siteConfig.officeHn.phone,
          phoneRaw: siteConfig.officeHn.phoneRaw,
        },
        social: {
          facebook: settings.facebookUrl || siteConfig.social.facebook,
          youtube: siteConfig.social.youtube,
          linkedin: siteConfig.social.linkedin,
        },
        workingHours: settings.workingHours || siteConfig.workingHours,
      };
    }
  } catch (error) {
    console.error('[Sanity] Error fetching siteSettings, using default config:', error);
  }
  return siteConfig;
}

/**
 * Fetch dynamic news posts from Sanity Studio CMS
 */
export async function getPosts(): Promise<any[] | null> {
  try {
    const posts = await sanityClient.fetch(QUERIES.posts);
    if (posts && Array.isArray(posts) && posts.length > 0) {
      return posts;
    }
  } catch (error) {
    console.error('[Sanity] Error fetching posts:', error);
  }
  return null;
}

/**
 * Fetch single post by slug
 */
export async function getPostBySlug(slug: string): Promise<any | null> {
  try {
    return await sanityClient.fetch(QUERIES.postBySlug, { slug });
  } catch (error) {
    console.error('[Sanity] Error fetching post by slug:', error);
    return null;
  }
}

/**
 * Fetch dynamic products from Sanity Studio CMS
 */
export async function getProducts(): Promise<any[] | null> {
  try {
    const products = await sanityClient.fetch(QUERIES.products);
    if (products && Array.isArray(products) && products.length > 0) {
      return products;
    }
  } catch (error) {
    console.error('[Sanity] Error fetching products:', error);
  }
  return null;
}

/**
 * Fetch single product by slug
 */
export async function getProductBySlug(slug: string): Promise<any | null> {
  try {
    return await sanityClient.fetch(QUERIES.productBySlug, { slug });
  } catch (error) {
    console.error('[Sanity] Error fetching product by slug:', error);
    return null;
  }
}

/**
 * Fetch dynamic team members from Sanity Studio CMS
 */
export async function getTeamMembers(): Promise<any[] | null> {
  try {
    const team = await sanityClient.fetch(QUERIES.team);
    if (team && Array.isArray(team) && team.length > 0) {
      return team;
    }
  } catch (error) {
    console.error('[Sanity] Error fetching team members:', error);
  }
  return null;
}

/**
 * Fetch dynamic certifications from Sanity Studio CMS
 */
export async function getCertifications(): Promise<any[] | null> {
  try {
    const certs = await sanityClient.fetch(QUERIES.certifications);
    if (certs && Array.isArray(certs) && certs.length > 0) {
      return certs;
    }
  } catch (error) {
    console.error('[Sanity] Error fetching certifications:', error);
  }
  return null;
}

/**
 * Fetch dynamic partners from Sanity Studio CMS
 */
export async function getPartners(): Promise<any[] | null> {
  try {
    const partners = await sanityClient.fetch(QUERIES.partners);
    if (partners && Array.isArray(partners) && partners.length > 0) {
      return partners;
    }
  } catch (error) {
    console.error('[Sanity] Error fetching partners:', error);
  }
  return null;
}

/**
 * Fetch dynamic About Page content (Mission, Vision, Stats, Milestones, Core Values)
 */
export async function getAboutPage(): Promise<any | null> {
  try {
    const about = await sanityClient.fetch(QUERIES.aboutPage);
    if (about) return about;
  } catch (error) {
    console.error('[Sanity] Error fetching aboutPage:', error);
  }
  return null;
}

/**
 * Fetch hero circle image URL from siteSettings if uploaded
 */
export async function getHeroImageUrl(): Promise<string | null> {
  try {
    const settings = await sanityClient.fetch(`*[_type == "siteSettings"][0]{ heroImage }`);
    if (settings?.heroImage) {
      return urlFor(settings.heroImage) || null;
    }
  } catch (error) {
    console.error('[Sanity] Error fetching heroImage:', error);
  }
  return null;
}

