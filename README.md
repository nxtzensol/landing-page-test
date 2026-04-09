# WordPress Landing Page

A Next.js 14 landing page powered by WordPress via WPGraphQL and ACF.

## Prerequisites

- Node.js 18+
- WordPress with WPGraphQL and ACF to WPGraphQL plugins installed

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Copy environment file:
   ```bash
   cp .env.example .env.local
   ```

3. Configure environment variables in `.env.local`:
   ```
   NEXT_PUBLIC_WORDPRESS_URL=http://localhost:10004/graphql
   NODE_ENV=development
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_WORDPRESS_URL` | WordPress GraphQL endpoint | Yes |
| `NODE_ENV` | Environment (development/production) | No |

## Testing WordPress Connection

Test the WordPress API connection:

```bash
curl http://localhost:3000/api/test-wp
```

Or open in browser: http://localhost:3000/api/test-wp

Test the landing page data fetching:

```bash
npm run test-wp
```

This will fetch and display the complete landing page data from WordPress in JSON format.

Expected response for connection test:
```json
{
  "status": "connected",
  "message": "Successfully connected to WordPress",
  "data": {
    "siteTitle": "Your Site",
    "endpoint": "http://localhost:10004/graphql"
  }
}
```
```json
{
  "status": "connected",
  "message": "Successfully connected to WordPress",
  "data": {
    "siteTitle": "Your Site",
    "endpoint": "http://localhost:10004/graphql"
  }
}
```

## Local Development URLs

- Next.js App: http://localhost:3000
- WordPress GraphQL: http://localhost:10004/graphql
- WordPress Admin: http://localhost:10004/wp-admin

## Project Structure

```
src/
├── app/
│   ├── api/test-wp/route.js    # API test endpoint
│   ├── page.js                  # Main landing page
│   └── layout.js                # Root layout
├── components/
│   ├── SEO.jsx                  # SEO component
│   └── sections/
│       ├── Hero.jsx
│       ├── Features.jsx
│       ├── About.jsx
│       ├── Testimonials.jsx
│       ├── Pricing.jsx
│       └── CTA.jsx
└── lib/
    ├── wordpress.js             # WordPress API client
    └── queries.js               # GraphQL queries
```

## WordPress ACF Fields

The landing page expects an ACF field group named "Landing Page Fields" attached to Pages. Here's the complete field structure:

### Hero Section
- **heroHeadline** (Text) - Main headline text
- **heroSubheadline** (Textarea) - Subtitle text
- **heroCtaPrimaryText** (Text) - Primary CTA button text
- **heroCtaPrimaryLink** (URL) - Primary CTA button link
- **heroCtaSecondaryText** (Text) - Secondary CTA button text
- **heroCtaSecondaryLink** (URL) - Secondary CTA button link

### About Section
- **aboutTitle** (Text) - About section title
- **aboutContent** (WYSIWYG) - About section content
- **aboutImage** (Image) - About section image

### Features Section
- **features** (Repeater) with sub-fields:
  - **title** (Text) - Feature title
  - **description** (Textarea) - Feature description
  - **icon** (Text) - Feature icon (emoji or text)

### Testimonials Section
- **testimonials** (Repeater) with sub-fields:
  - **quote** (Textarea) - Testimonial quote
  - **author** (Text) - Author name
  - **role** (Text) - Author role/company
  - **avatar** (Image) - Author avatar (optional)

### Pricing Section
- **pricingPlans** (Repeater) with sub-fields:
  - **name** (Text) - Plan name
  - **price** (Text) - Plan price (e.g., "$29/month")
  - **features** (Textarea) - Plan features (one per line)
  - **buttonText** (Text) - CTA button text
  - **featured** (True/False) - Whether this is the featured plan

### CTA Section
- **ctaTitle** (Text) - CTA section title
- **ctaDescription** (Textarea) - CTA section description
- **ctaButtonText** (Text) - CTA button text
- **ctaPlaceholder** (Text) - Email input placeholder text

### ACF Setup Instructions

1. Install and activate Advanced Custom Fields (ACF) and ACF to REST API plugins
2. Create a new Field Group called "Landing Page Fields"
3. Add all the fields listed above with the exact field names
4. Set the field group to show on Pages
5. Create or edit your landing page and fill in the ACF fields
6. The frontend will automatically fetch and display all the data

**Note:** If ACF fields are empty, the frontend will show default placeholder content.

## License

MIT