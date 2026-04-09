import Hero from '@/components/sections/Hero';
import Features from '@/components/sections/Features';
import About from '@/components/sections/About';
import Testimonials from '@/components/sections/Testimonials';
import Pricing from '@/components/sections/Pricing';
import CTA from '@/components/sections/CTA';
import Footer from '@/components/sections/Footer';
import { getLandingPageData } from '@/lib/queries';
import { transformLandingPageData } from '@/lib/transformData';

const defaultHeroData = {
  headline: 'Build Something Amazing Today',
  subheadline: 'Create stunning web experiences with our powerful platform. Fast, reliable, and scalable solutions for your business.',
  ctaPrimaryText: 'Get Started Free',
  ctaPrimaryLink: '/signup',
  ctaSecondaryText: 'See How It Works',
  ctaSecondaryLink: '/demo',
};

const defaultFeaturesData = [
  { id: 1, title: 'Lightning Fast Performance', description: 'Our optimized infrastructure ensures your applications load instantly, keeping your users engaged and satisfied.', icon: '⚡' },
  { id: 2, title: 'Enterprise-Grade Security', description: 'Bank-level encryption and security protocols protect your data round the clock, giving you peace of mind.', icon: '🔒' },
  { id: 3, title: '24/7 Expert Support', description: 'Our dedicated team of experts is always available to help you resolve any issues or answer questions.', icon: '🎯' },
  { id: 4, title: 'Seamless Integration', description: 'Connect with your favorite tools and services effortlessly through our extensive API ecosystem.', icon: '🔗' },
  { id: 5, title: 'Real-Time Analytics', description: 'Gain valuable insights with comprehensive dashboards and reports that help you make data-driven decisions.', icon: '📊' },
  { id: 6, title: 'Global Scalability', description: 'Scale your infrastructure globally with data centers across multiple regions for optimal performance.', icon: '🌍' },
];

const defaultAboutData = {
  title: 'About Our Company',
  content: '',
  imageUrl: null,
};

const defaultTestimonialsData = [
  { id: 1, quote: "This platform has revolutionized how we build and deploy our applications. Incredible performance and support!", author: 'David Kim', role: 'CTO, InnovateTech', avatar: null },
  { id: 2, quote: "The best investment we've made for our business. Our productivity has increased by 150% since we started using this.", author: 'Lisa Martinez', role: 'CEO, GrowthLabs', avatar: null },
  { id: 3, quote: "Outstanding service and an amazing product. The team truly understands what businesses need to succeed in today's market.", author: 'James Wilson', role: 'Founder, StartupHub', avatar: null },
];

const defaultPricingData = [
  { id: 1, name: 'Basic', price: '$19', features: ['5 Projects', 'Basic Analytics', 'Email Support', '10GB Storage'], buttonText: 'Start Free Trial', featured: false },
  { id: 2, name: 'Pro', price: '$49', features: ['Unlimited Projects', 'Advanced Analytics', 'Priority Support', '100GB Storage', 'Custom Domain', 'API Access'], buttonText: 'Start Free Trial', featured: true },
  { id: 3, name: 'Enterprise', price: '$99', features: ['Everything in Pro', 'Dedicated Account Manager', 'Custom Integrations', 'SLA Guarantee', 'Unlimited Storage', 'On-premise Option'], buttonText: 'Contact Sales', featured: false },
];

const defaultCtaData = {
  title: 'Start Your Free Trial Today',
  description: 'Join over 10,000 businesses that trust our platform. No credit card required.',
  buttonText: 'Get Started',
  placeholder: 'Enter your work email',
};

function getWithFallback(data, defaults) {
  if (!data || Object.keys(data).every(key => !data[key])) {
    return defaults;
  }
  return { ...defaults, ...data };
}

function toAbsoluteUrl(url) {
  if (!url) {
    return null;
  }

  try {
    return new URL(url).toString();
  } catch {
    return null;
  }
}

export async function generateMetadata() {
  let seoData = null;
  
  try {
    const wpData = await getLandingPageData('home');
    if (wpData?.seo) {
      seoData = wpData.seo;
    }
  } catch (error) {
    console.error('[Page] Error fetching SEO data:', error.message);
  }

  const title = seoData?.title || 'Modern Landing Page';
  const description =
    seoData?.metaDesc || 'A beautiful landing page powered by Next.js and WordPress';
  const canonical = toAbsoluteUrl(seoData?.canonical);
  const ogImage = toAbsoluteUrl(seoData?.opengraphImage);
  const openGraphTitle = seoData?.opengraphTitle || title;
  const openGraphDescription = seoData?.opengraphDescription || description;
  const robots =
    seoData?.metaRobotsNoindex || seoData?.metaRobotsNofollow
      ? {
          index: seoData?.metaRobotsNoindex !== 'noindex',
          follow: seoData?.metaRobotsNofollow !== 'nofollow',
        }
      : undefined;
  const keywords = seoData?.focuskw
    ? seoData.focuskw.split(',').map((keyword) => keyword.trim()).filter(Boolean)
    : undefined;

  return {
    title,
    description,
    keywords,
    robots,
    alternates: canonical
      ? {
          canonical,
        }
      : undefined,
    openGraph: {
      title: openGraphTitle,
      description: openGraphDescription,
      url: canonical || undefined,
      type: 'website',
      images: ogImage ? [{ url: ogImage }] : undefined,
    },
    twitter: {
      card: ogImage ? 'summary_large_image' : 'summary',
      title: openGraphTitle,
      description: openGraphDescription,
      images: ogImage ? [ogImage] : undefined,
    },
  };
}

export default async function Home() {
  let wpData = null;
  let transformedData = null;

  try {
    console.log('[Page] Fetching WordPress data...');
    wpData = await getLandingPageData('home');
    
    if (wpData) {
      transformedData = transformLandingPageData(wpData);
      console.log('[Page] WordPress data transformed successfully');
    } else {
      console.log('[Page] No WordPress data found, using defaults');
    }
  } catch (err) {
    console.error('[Page] WordPress fetch error:', err.message);
    console.error('[Page] Using fallback data');
  }

  const heroData = getWithFallback(transformedData?.hero, defaultHeroData);
  const featuresData = transformedData?.features?.length > 0 ? transformedData.features : defaultFeaturesData;
  const aboutData = getWithFallback(transformedData?.about, defaultAboutData);
  const testimonialsData = transformedData?.testimonials?.length > 0 ? transformedData.testimonials : defaultTestimonialsData;
  const pricingData = transformedData?.pricing?.length > 0 ? transformedData.pricing : defaultPricingData;
  const ctaData = getWithFallback(transformedData?.cta, defaultCtaData);

  return (
    <>
      <main>
        <Hero {...heroData} />
        <Features features={featuresData} />
        <About {...aboutData} />
        <Testimonials testimonials={testimonialsData} />
        <Pricing plans={pricingData} />
        <CTA {...ctaData} />
      </main>

      <Footer />
    </>
  );
}
