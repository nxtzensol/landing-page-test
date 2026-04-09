import { getLandingPageData } from './src/lib/queries.js';
import { testConnection } from './src/lib/wordpress.js';

async function testWordPressData() {
  try {
    console.log('Testing WordPress connection...');
    const connection = await testConnection();

    if (!connection.connected) {
      console.error('❌ WordPress connection failed:', connection.error);
      return;
    }

    console.log('✅ WordPress connected successfully!');
    console.log('Site Title:', connection.title);
    console.log('Site Description:', connection.description);

    console.log('\nTesting landing page data fetching...');
    const data = await getLandingPageData('home');

    if (!data) {
      console.log('❌ No landing page data found');
      return;
    }

    console.log('✅ Landing page data fetched successfully!');
    console.log('Page Title:', data.title);
    console.log('Has ACF Fields:', !!data.landingPageFields);

    if (data.landingPageFields) {
      console.log('\nACF Fields found:');
      const fields = data.landingPageFields;
      console.log('- Hero Headline:', fields.heroHeadline || 'Not set');
      console.log('- Features Count:', fields.features?.length || 0);
      console.log('- Testimonials Count:', fields.testimonials?.length || 0);
      console.log('- Pricing Plans Count:', fields.pricingPlans?.length || 0);
      console.log('- About Title:', fields.aboutTitle || 'Not set');
      console.log('- CTA Title:', fields.ctaTitle || 'Not set');
    }

    console.log('\nFull data structure:');
    console.log(JSON.stringify(data, null, 2));
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

testWordPressData();