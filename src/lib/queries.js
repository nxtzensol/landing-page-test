import { fetchAPI } from './wordpress.js';

export const GET_LANDING_PAGE = `
  query GetLandingPage($id: ID!) {
    node(id: $id) {
      ... on Page {
        title
        content
        featuredImage {
          node {
            sourceUrl
            altText
          }
        }
        landingPageFields {
          heroHeadline
          heroSubheadline
          heroCtaPrimaryText
          heroCtaPrimaryLink
          heroCtaSecondaryText
          heroCtaSecondaryLink
          aboutTitle
          aboutContent
          aboutImage {
            sourceUrl
            altText
          }
          features {
            title
            description
            icon
          }
          testimonials {
            quote
            author
            role
            avatar {
              sourceUrl
              altText
            }
          }
          pricingPlans {
            name
            price
            features
            buttonText
            featured
          }
          ctaTitle
          ctaDescription
          ctaButtonText
          ctaPlaceholder
        }
        seo {
          title
          metaDesc
          focuskw
          canonical
          metaRobotsNoindex
          metaRobotsNofollow
          opengraphTitle
          opengraphDescription
          opengraphImage {
            sourceUrl
          }
        }
      }
    }
  }
`;

export const GET_LANDING_PAGE_SAFE = `
  query GetLandingPageSafe($id: ID!) {
    node(id: $id) {
      ... on Page {
        title
        content
        featuredImage {
          node {
            sourceUrl
            altText
          }
        }
        landingPageFields {
          heroHeadline
          heroSubheadline
          heroCtaPrimaryText
          heroCtaPrimaryLink
          heroCtaSecondaryText
          heroCtaSecondaryLink
        }
        featuresSection {
          features {
            title
            description
            icon
          }
        }
        aboutSection {
          aboutTitle
          aboutContent
          aboutImage {
            node {
              sourceUrl
              altText
            }
          }
        }
        testimonialsSection {
          testimonials {
            quote
            authorName
            authorRole
            company
            avatar {
              node {
                sourceUrl
                altText
              }
            }
          }
        }
        pricingSection {
          pricingPlans {
            planName
            price
            features
            buttonText
            featured
          }
        }
        seo {
          title
          metaDesc
          focuskw
          canonical
          metaRobotsNoindex
          metaRobotsNofollow
          opengraphTitle
          opengraphDescription
          opengraphImage {
            sourceUrl
          }
        }
      }
    }
  }
`;

export async function getLandingPageData(slugOrId = 'home') {
  console.log('[Queries] Fetching landing page data for:', slugOrId);
  
  let id = slugOrId;
  
  if (!slugOrId.includes('==') && !slugOrId.startsWith('cG9zdD')) {
    console.log('[Queries] Resolving slug to ID...');
    id = await getPageIdBySlug(slugOrId);
    console.log('[Queries] Resolved to ID:', id);
  }
  
  if (!id) {
    console.warn('[Queries] No page found for:', slugOrId);
    return null;
  }
  
  console.log('[Queries] Using page ID:', id);
  
  try {
    const data = await fetchAPI(GET_LANDING_PAGE_SAFE, { id });
    
    if (!data?.node) {
      console.warn('[Queries] No page found for id:', id);
      return null;
    }
    
    console.log('[Queries] Successfully fetched landing page data');
    return data.node;
  } catch (error) {
    console.error('[Queries] Error fetching landing page data:', error.message);
    throw new Error(`Failed to fetch landing page data: ${error.message}`);
  }
}

async function getPageIdBySlug(slug) {
  const query = `
    query GetAllPages {
      pages(first: 100) {
        nodes {
          id
          slug
        }
      }
    }
  `;
  
  try {
    const data = await fetchAPI(query, {});
    const page = data?.pages?.nodes?.find(p => p.slug === slug);
    console.log('[Queries] Found page:', page);
    return page?.id || null;
  } catch (error) {
    console.error('[Queries] Error resolving slug:', error.message);
    return null;
  }
}

export default { GET_LANDING_PAGE_SAFE, getLandingPageData };
