import { NextResponse } from 'next/server';

export async function GET() {
  const WORDPRESS_URL = process.env.NEXT_PUBLIC_WORDPRESS_URL;
  
  if (!WORDPRESS_URL) {
    return NextResponse.json({
      status: 'failed',
      message: 'NEXT_PUBLIC_WORDPRESS_URL is not set in environment variables',
      data: {},
    }, { status: 500 });
  }

  const testQuery = `
    query {
      generalSettings {
        title
        description
      }
    }
  `;

  try {
    console.log('[API] Testing WordPress connection to:', WORDPRESS_URL);

    const response = await fetch(WORDPRESS_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ query: testQuery }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status} ${response.statusText}`);
    }

    const json = await response.json();

    if (json.errors) {
      console.error('[API] GraphQL errors:', json.errors);
      return NextResponse.json({
        status: 'failed',
        message: `GraphQL Error: ${json.errors.map(e => e.message).join(', ')}`,
        data: {},
      }, { status: 500 });
    }

    console.log('[API] WordPress connection successful');

    return NextResponse.json({
      status: 'connected',
      message: 'Successfully connected to WordPress',
      data: {
        siteTitle: json.data?.generalSettings?.title || 'Unknown',
        siteDescription: json.data?.generalSettings?.description || 'Unknown',
        endpoint: WORDPRESS_URL,
      },
    });
  } catch (error) {
    console.error('[API] WordPress connection failed:', error.message);
    
    let errorMessage = error.message;
    
    if (error.message.includes('fetch failed') || error.message.includes('ECONNREFUSED')) {
      errorMessage = `Cannot connect to WordPress at ${WORDPRESS_URL}. Please ensure WordPress is running.`;
    }

    return NextResponse.json({
      status: 'failed',
      message: errorMessage,
      data: {
        endpoint: WORDPRESS_URL,
      },
    }, { status: 500 });
  }
}