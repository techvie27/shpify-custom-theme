# Custom Shopify Theme Development

\<p align="center">   \<img src="./assets/shoppy-x-ray.svg" alt="Shopify Theme Logo" width="180"> \</p>

\<p align="center">   A modern, responsive Shopify storefront built using Liquid, JavaScript, HTML and CSS. \</p>

---

## Overview

This project is a custom Shopify theme developed to create a modern, functional and customizable e-commerce storefront.

The theme focuses on clean architecture, reusable Shopify sections, dynamic product experiences, AJAX cart functionality and responsive layouts.

It includes custom storefront components and Shopify's native e-commerce features, with an emphasis on maintainability and performance.

## Features

### Storefront

- Custom homepage with configurable hero banner.
- Featured collection and featured product sections.
- Promotional banner and newsletter subscription.
- Custom header with logo upload, navigation, search and cart.
- Responsive footer with navigation and payment icons.

### Product & Collection

- Custom product detail page.
- Dynamic product variant selection.
- Variant-based price and image updates.
- Add to Cart functionality using AJAX.
- Custom collection listing and product grids.
- Product pagination and availability display.

### Cart Functionality

- AJAX Add to Cart.
- Dynamic cart item count.
- Update product quantities without page reload.
- Remove cart items dynamically.
- Cart total updates.
- Empty cart state.

### Other Pages

- Search results page with product and content results.
- Collections listing page.
- Custom 404 error page.
- Reusable standard page template.
- Password-protected storefront page.
- Custom gift card template.

### Development

- Shopify Liquid and JSON templates.
- Reusable sections and configurable schema settings.
- Shopify Theme Editor compatibility.
- Responsive CSS for desktop, tablet and mobile.
- JavaScript integration with Shopify Cart AJAX API.
- Shopify CLI development and deployment workflow.

## Tech Stack

| Technology             | Usage                            |
| ---------------------- | -------------------------------- |
| Shopify Liquid         | Theme templating                 |
| Shopify JSON Templates | Page structure                   |
| HTML5                  | Storefront markup                |
| CSS3                   | Styling and responsive layouts   |
| JavaScript             | Dynamic interactions             |
| Shopify AJAX Cart API  | Cart operations                  |
| Shopify CLI            | Local development and deployment |

## Theme Architecture

```text
.
├── assets/
│   ├── critical.css
│   └── custom-cart.js
├── blocks/
├── config/
├── layout/
├── locales/
├── sections/
│   ├── custom-hero.liquid
│   ├── product-information.liquid
│   ├── custom-collection-products.liquid
│   ├── custom-cart.liquid
│   ├── featured-collection.liquid
│   ├── featured-product.liquid
│   ├── promo-banner.liquid
│   ├── newsletter.liquid
│   └── ...
├── snippets/
└── templates/
```

## Getting Started

### Prerequisites

- A Shopify development store.
- Latest [Shopify CLI](https://shopify.dev/docs/api/shopify-cli).
- [Node.js](https://nodejs.org/).
- Git.

### Clone the Repository

```bash
git clone https://github.com/techvie27/shpify-custom-theme.git

cd shpify-custom-theme
```

### Start Local Development

Replace the store domain with your own Shopify development store:

```bash
shopify theme dev --store your-store.myshopify.com
```

Shopify CLI will provide a development preview URL.

### Run Theme Check

```bash
shopify theme check
```

## Development & Deployment

Upload the theme to your Shopify store:

```bash
shopify theme push
```

Preview changes locally before deploying them to a store.

For more information, see the [Shopify Theme Development Documentation](https://shopify.dev/docs/storefronts/themes).

## Project Goals

This project was developed to demonstrate practical Shopify theme development skills, including:

- Building custom storefront experiences.
- Working with Shopify Liquid and theme architecture.
- Developing reusable and customizable sections.
- Implementing dynamic product and cart functionality.
- Integrating Shopify's native storefront features.
- Managing theme development using Shopify CLI.

## Author

**Amit Shukla**

Shopify Developer | WordPress Developer | PHP | JavaScript

GitHub: [@techvie27](https://github.com/techvie27)

---

\<p align="center">   Built with Shopify Liquid and JavaScript. \</p>
