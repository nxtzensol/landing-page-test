/**
 * Data transformation utilities for WordPress ACF fields
 * @module lib/transformData
 */

/**
 * Transforms WordPress GraphQL landing page data to component-friendly format
 * Only includes fields confirmed to exist in WordPress ACF
 * @param {Object} wpData - Raw WordPress GraphQL response data
 * @returns {Object} Transformed data matching component prop names
 */
export function transformLandingPageData(wpData) {
  if (!wpData) {
    return null;
  }

  const fields = wpData.landingPageFields || {};
  const features =
    fields.features ||
    wpData.featuresSection?.features ||
    [];
  const about =
    wpData.aboutSection || fields;
  const testimonials =
    fields.testimonials ||
    wpData.testimonialsSection?.testimonials ||
    [];
  const pricingPlans =
    fields.pricingPlans ||
    wpData.pricingSection?.pricingPlans ||
    [];

  return {
    hero: {
      headline: fields.heroHeadline || '',
      subheadline: fields.heroSubheadline || '',
      ctaPrimaryText: fields.heroCtaPrimaryText || '',
      ctaPrimaryLink: fields.heroCtaPrimaryLink || '#',
      ctaSecondaryText: fields.heroCtaSecondaryText || '',
      ctaSecondaryLink: fields.heroCtaSecondaryLink || '#',
    },
    features: transformFeaturesData(features),
    about: {
      title: about.aboutTitle || '',
      content: about.aboutContent || '',
      imageUrl: about.aboutImage?.node?.sourceUrl || about.aboutImage?.sourceUrl || null,
    },
    testimonials: transformTestimonialsData(testimonials),
    pricing: transformPricingData(pricingPlans),
    cta: {
      title: fields.ctaTitle || '',
      description: fields.ctaDescription || '',
      buttonText: fields.ctaButtonText || 'Subscribe',
      placeholder: fields.ctaPlaceholder || 'Enter your email',
    },
    seo: transformSeoData(wpData.seo),
    page: {
      title: wpData.title || '',
      content: wpData.content || '',
      featuredImage: wpData.featuredImage?.node?.sourceUrl || null,
    },
  };
}

/**
 * Transforms features data from ACF repeater field
 * @param {Array} features - Raw features data from WordPress
 * @returns {Array} Transformed features data
 */
function transformFeaturesData(features) {
  if (!features || !Array.isArray(features)) {
    return [];
  }

  return features.map((feature, index) => ({
    id: index + 1,
    title: feature.title || '',
    description: feature.description || '',
    icon: feature.icon || '🚀',
  }));
}

/**
 * Transforms testimonials data from ACF repeater field
 * @param {Array} testimonials - Raw testimonials data from WordPress
 * @returns {Array} Transformed testimonials data
 */
function transformTestimonialsData(testimonials) {
  if (!testimonials || !Array.isArray(testimonials)) {
    return [];
  }

  return testimonials.map((testimonial, index) => ({
    id: index + 1,
    quote: testimonial.quote || '',
    author: testimonial.author || testimonial.authorName || '',
    role:
      testimonial.role ||
      [testimonial.authorRole, testimonial.company].filter(Boolean).join(', '),
    avatar:
      testimonial.avatar?.node?.sourceUrl ||
      testimonial.avatar?.sourceUrl ||
      null,
  }));
}

/**
 * Transforms pricing data from ACF repeater field
 * @param {Array} pricingPlans - Raw pricing plans data from WordPress
 * @returns {Array} Transformed pricing data
 */
function transformPricingData(pricingPlans) {
  if (!pricingPlans || !Array.isArray(pricingPlans)) {
    return [];
  }

  return pricingPlans.map((plan, index) => ({
    id: index + 1,
    name: plan.name || plan.planName || '',
    price: formatPrice(plan.price),
    features: normalizePricingFeatures(plan.features),
    buttonText: plan.buttonText || 'Get Started',
    featured: plan.featured || false,
  }));
}

function formatPrice(price) {
  if (price === null || price === undefined || price === '') {
    return '';
  }

  const stringPrice = String(price).trim();
  return stringPrice.startsWith('$') ? stringPrice : `$${stringPrice}`;
}

function normalizePricingFeatures(features) {
  if (Array.isArray(features)) {
    return features.filter(Boolean);
  }

  if (typeof features === 'string') {
    const normalized = features.replace(/\\r\\n/g, '\n').replace(/\\n/g, '\n');

    return normalized
      .split(/\r?\n/)
      .map((feature) => feature.trim())
      .filter(Boolean);
  }

  return [];
}

/**
 * Transforms SEO data from WordPress Yoast/RankMath
 * @param {Object} seo - Raw SEO data from WordPress
 * @returns {Object} Transformed SEO data
 */
function transformSeoData(seo) {
  if (!seo) return null;

  return {
    title: seo.title || '',
    metaDesc: seo.metaDesc || '',
    focuskw: seo.focuskw || '',
    canonical: seo.canonical || '',
    metaRobotsNoindex: seo.metaRobotsNoindex || '',
    metaRobotsNofollow: seo.metaRobotsNofollow || '',
    opengraphTitle: seo.opengraphTitle || '',
    opengraphDescription: seo.opengraphDescription || '',
    opengraphImage: seo.opengraphImage?.sourceUrl || null,
  };
}

export default { transformLandingPageData };
