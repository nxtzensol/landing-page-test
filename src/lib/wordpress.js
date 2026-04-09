const wpUrl = process.env.NEXT_PUBLIC_WORDPRESS_URL || 'http://localhost:10004';
const GRAPHQL_ENDPOINT = wpUrl.endsWith('/graphql') ? wpUrl : `${wpUrl}/graphql`;

async function fetchAPI(query, variables = {}) {
  const headers = {
    'Content-Type': 'application/json',
  };

  try {
    console.log(`[WordPress API] Fetching: ${GRAPHQL_ENDPOINT}`);
    console.log('[WordPress API] Query:', query);
    console.log('[WordPress API] Variables:', variables);

    const response = await fetch(GRAPHQL_ENDPOINT, {
      method: 'POST',
      headers,
      cache: 'no-store',
      body: JSON.stringify({ query, variables }),
    });

    if (!response.ok) {
      throw new Error(
        `HTTP error! Status: ${response.status} ${response.statusText}`
      );
    }

    const json = await response.json();

    if (json.errors) {
      console.error('[WordPress API] GraphQL Errors:', json.errors);
      throw new Error(
        `GraphQL Error: ${json.errors.map(e => e.message).join(', ')}`
      );
    }

    console.log('[WordPress API] Response received successfully');
    return json.data;
  } catch (error) {
    console.error('[WordPress API] Connection Error:', error.message);
    console.error('[WordPress API] Endpoint:', GRAPHQL_ENDPOINT);
    
    if (error.message.includes('fetch failed') || error.message.includes('ECONNREFUSED')) {
      throw new Error(
        `Cannot connect to WordPress at ${GRAPHQL_ENDPOINT}. ` +
        'Please ensure WordPress is running and NEXT_PUBLIC_WORDPRESS_URL is set correctly.'
      );
    }
    
    throw error;
  }
}

async function testConnection() {
  const query = `
    query {
      generalSettings {
        title
        description
      }
    }
  `;

  console.log('[WordPress API] Testing connection...');
  console.log('[WordPress API] Endpoint:', GRAPHQL_ENDPOINT);

  try {
    const data = await fetchAPI(query);
    console.log('[WordPress API] Connection successful!');
    console.log('[WordPress API] Site Title:', data.generalSettings.title);
    console.log('[WordPress API] Site Description:', data.generalSettings.description);
    return {
      connected: true,
      title: data.generalSettings.title,
      description: data.generalSettings.description,
    };
  } catch (error) {
    console.error('[WordPress API] Connection test failed:', error.message);
    return {
      connected: false,
      error: error.message,
    };
  }
}

export { fetchAPI, testConnection };
export default { fetchAPI, testConnection };
