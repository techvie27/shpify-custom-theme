# Custom Shopify Theme Development

<p align="center">
  <img src="./assets/shoppy-x-ray.svg" alt="Shopify Theme Logo" width="180">
</p>

<p align="center">
  A modern, responsive Shopify storefront built using Liquid, JavaScript, HTML and CSS.
</p>

---

## Overview

This project is a custom Shopify theme developed to create a modern, functional and customizable e-commerce storefront.

The theme focuses on clean architecture, reusable Shopify sections, dynamic product experiences, AJAX cart functionality and responsive layouts.

## Features

### Storefront
- Custom homepage with configurable hero banner.
- Featured collection and featured product sections.
- Promotional banner and newsletter subscription.
- Custom header with logo upload, navigation, search and cart.
- Responsive footer.

### Product & Collection
- Custom product detail page.
- Dynamic product variant selection.
- Variant-based price and image updates.
- AJAX Add to Cart.
- Custom collection listing and product grids.
- Product pagination.

### Cart Functionality
- AJAX Add to Cart.
- Dynamic cart item count.
- Update quantities without page reload.
- Remove cart items dynamically.
- Dynamic cart total updates.
- Empty cart state.

### Other Pages
- Search results page.
- Collections listing page.
- Custom 404 error page.
- Reusable standard page template.
- Password-protected storefront page.
- Custom gift card template.

## Tech Stack

| Technology | Usage |
|---|---|
| Shopify Liquid | Theme templating |
| Shopify JSON Templates | Page structure |
| HTML5 | Storefront markup |
| CSS3 | Styling and responsive layouts |
| JavaScript | Dynamic interactions |
| Shopify AJAX Cart API | Cart operations |
| Shopify CLI | Development and deployment |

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
├── snippets/
└── templates/
```

## Getting Started

### Prerequisites
- Shopify development store.
- [Shopify CLI](https://shopify.dev/docs/api/shopify-cli).
- [Node.js](https://nodejs.org/).
- Git.

### Clone the Repository

```bash
git clone https://github.com/techvie27/shpify-custom-theme.git
cd shpify-custom-theme
```

### Start Local Development

```bash
shopify theme dev --store your-store.myshopify.com
```

### Run Theme Check

```bash
shopify theme check
```

## Development & Deployment

Upload the theme to your Shopify store:

```bash
shopify theme push
```

For more information, visit the [Shopify Theme Development Documentation](https://shopify.dev/docs/storefronts/themes).

## Author

**Amit Shukla**

Shopify Developer | WordPress Developer | PHP | JavaScript

GitHub: [@techvie27](https://github.com/techvie27)

---

<p align="center">
  Built with Shopify Liquid and JavaScript.
</p>