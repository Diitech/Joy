# Joy Theme - Complete Documentation

Welcome to the comprehensive documentation for the Joy Shopify theme. This guide covers installation, configuration, customization, and troubleshooting.

---

## Table of Contents

1. [Getting Started](#getting-started)
2. [Theme Settings](#theme-settings)
3. [Section Configuration](#section-configuration)
4. [Product Page Setup](#product-page-setup)
5. [Collection Page Setup](#collection-page-setup)
6. [Navigation Setup](#navigation-setup)
7. [Translations](#translations)
8. [Customization Guide](#customization-guide)
9. [Troubleshooting](#troubleshooting)
10. [FAQ](#faq)

---

## Getting Started

### Installation

#### From Shopify Theme Store

1. Visit [themes.shopify.com](https://themes.shopify.com) and search for "Joy"
2. Click "Try theme" to add it to your store
3. The theme will appear in your **Online Store > Themes** section
4. Click **Customize** to start editing

#### Manual Installation

1. Download the theme ZIP file from your purchase
2. In Shopify admin, go to **Online Store > Themes**
3. Click **Add theme > Upload zip file**
4. Select the `joy-theme.zip` file
5. Wait for upload to complete
6. Click **Customize**

### Initial Setup

After installation, follow these steps:

1. **Configure Theme Settings**
   - Go to **Customize > Theme settings**
   - Set your brand colors
   - Upload your logo
   - Configure typography

2. **Set Up Navigation**
   - Go to **Online Store > Navigation**
   - Create your main menu
   - Set up footer menus

3. **Add Content**
   - Create homepage sections
   - Add products to collections
   - Set up pages (About, Contact, FAQ)

---

## Theme Settings

### Colors

Access: **Customize > Theme settings > Colors**

#### Primary Colors
- **Text**: Main text color throughout the store
- **Background 1**: Primary background color
- **Background 2**: Secondary background color
- **Accent 1**: Primary button and link color
- **Accent 2**: Secondary accent for sales and highlights

#### Color Schemes
Joy includes 5 customizable color schemes:
- Scheme 1: Default
- Scheme 2: Dark mode
- Scheme 3: Light alternate
- Scheme 4: Brand accent
- Scheme 5: Neutral

### Typography

Access: **Customize > Theme settings > Typography**

#### Font Selection
- **Heading Font**: Used for all headings (H1-H6)
- **Body Font**: Used for paragraphs and general text
- **Sources**: Google Fonts + Shopify's font library

#### Font Scaling
- **Heading Scale**: 100% - 150%
- **Body Scale**: 100% - 150%

### Product Cards

Access: **Customize > Theme settings > Product Cards**

| Setting | Options | Description |
|---------|---------|-------------|
| Style | Standard, Card | Card appearance |
| Show Secondary Image | On/Off | Show hover image |
| Show Vendor | On/Off | Display product vendor |
| Show Rating | On/Off | Show star ratings |
| Enable Quick Add | On/Off | Quick buy button |
| Enable Color Swatches | On/Off | Color variant display |
| Show Stock Counter | On/Off | Low stock indicator |

### Cart Settings

Access: **Customize > Theme settings > Cart**

| Setting | Options | Description |
|---------|---------|-------------|
| Cart Type | Drawer, Page, Notification | Cart behavior |
| Show Cart Note | On/Off | Special instructions |
| Show Vendor | On/Off | Vendor in cart |
| Show Cart Count | On/Off | Item count badge |
| Sticky Cart | On/Off | Persistent cart button |
| Enable Quick Buy | On/Off | Quick add feature |

---

## Section Configuration

### Header Section

Access: **Customize > Header**

#### Settings

| Setting | Description |
|---------|-------------|
| Logo | Upload your store logo |
| Logo Width | 50px - 250px |
| Logo Position | Middle-left, Top-left, Top-center |
| Menu | Select main navigation menu |
| Sticky Header | Enable/disable sticky behavior |
| Show Line Separator | Visual divider |
| Country Selector | Currency dropdown |
| Language Selector | Language dropdown |

#### Mega Menu Setup

1. In Header section, add a **Mega menu** block
2. Enter the **Trigger** (exact menu item name)
3. Add menu columns
4. Add promotional images (optional)

### Slideshow Section

Access: **Customize > Add section > Slideshow**

#### Slide Settings

| Setting | Options |
|---------|---------|
| Height | Small (40vh), Medium (60vh), Large (80vh), Full-height |
| Show Overlay | Dark overlay for text readability |
| Autoplay | Auto-rotate slides |
| Autoplay Speed | 3-9 seconds |
| Show Navigation | Arrow buttons |
| Show Bullets | Dot indicators |

#### Slide Content

Each slide can include:
- Image or video background
- Subheading text
- Heading text
- Body text
- Primary button
- Secondary button

### Featured Collection Section

Access: **Customize > Add section > Featured collection**

| Setting | Description |
|---------|-------------|
| Heading | Section title |
| Collection | Select collection to display |
| Products to Show | 2-25 products |
| Columns (Desktop) | 1-5 columns |
| Columns (Mobile) | 1-2 columns |
| Image Ratio | Adapt, Portrait, Square |
| Show View All | Link to full collection |

### Product Recommendations Section

Access: **Product page > Add section > Product recommendations**

- Automatically shows related products
- Uses Shopify's recommendation algorithm
- Configurable number of products

---

## Product Page Setup

### Product Information Blocks

The product page uses a block-based system:

#### Available Blocks

1. **Text**: Custom text (vendor, SKU, etc.)
2. **Title**: Product name
3. **Price**: Price display with sale indicators
4. **Rating**: Star rating (requires reviews app)
5. **Variant Picker**: Size/color selection
6. **Quantity Selector**: Amount input
7. **Buy Buttons**: Add to cart and dynamic checkout
8. **Description**: Product description
9. **Collapsible Tab**: Additional information tabs
10. **Share**: Social sharing buttons

### Variant Picker Configuration

Access: **Product page > Variant picker block**

| Setting | Options |
|---------|---------|
| Picker Type | Dropdown, Button (pills) |
| Swatch Shape | Circle, Square |

### Image Gallery

Access: **Product page > Theme settings > Media**

| Setting | Options |
|---------|---------|
| Gallery Layout | Stacked, Thumbnail slider |
| Media Size | Small, Medium, Large |
| Enable Image Zoom | On/Off |
| Enable Video Looping | On/Off |

### Size Chart

1. Create a page with size chart content
2. In product page, add a **Collapsible tab** block
3. Set title to "Size Guide"
4. Link to your size chart page

---

## Collection Page Setup

### Collection Banner

Access: **Collection page > Collection banner**

| Setting | Description |
|---------|-------------|
| Show Collection Image | Display collection image |
| Show Description | Show collection description |
| Color Scheme | Background color scheme |

### Product Grid

Access: **Collection page > Product grid**

| Setting | Options |
|---------|---------|
| Products per Page | 8-48 |
| Columns (Desktop) | 2-5 |
| Columns (Mobile) | 1-2 |
| Enable Filtering | On/Off |
| Enable Sorting | On/Off |
| Pagination Type | Pagination, Infinite scroll, Load more |

### Filtering Options

Available filters:
- Availability (In stock/Out of stock)
- Price range
- Product type
- Vendor
- Tags
- Color swatches

---

## Navigation Setup

### Main Menu

1. Go to **Online Store > Navigation**
2. Click **Main menu**
3. Add menu items:
   - **Name**: Display text
   - **Link**: URL or page selection
4. Drag to reorder
5. Indent items to create dropdowns

### Mega Menu

1. Create a menu with nested items
2. Go to **Customize > Header**
3. Add a **Mega menu** block
4. Enter the exact menu item name as the trigger
5. Configure columns and promotions

### Footer Menu

1. Go to **Online Store > Navigation**
2. Create menus for footer columns
3. In **Customize > Footer**, link to these menus

---

## Translations

### Available Languages

Joy includes translations for:
- English (en)
- French (fr)
- German (de)
- Spanish (es)
- Italian (it)

### Adding a New Language

1. Go to **Settings > Languages**
2. Click **Add language**
3. Select your language
4. Translate content in Shopify admin

### Customizing Translations

1. Go to **Online Store > Themes > Edit code**
2. Open `locales/[language].json`
3. Edit the translation strings
4. Save changes

### RTL Languages

Joy supports RTL (Right-to-Left) languages:
- Arabic
- Hebrew

The theme automatically adjusts layout when an RTL language is selected.

---

## Customization Guide

### Custom CSS

Add custom styles without editing theme files:

1. Go to **Customize > Theme settings**
2. Scroll to **Custom CSS**
3. Add your CSS code:

```css
/* Example: Change button border radius */
.button {
  border-radius: 8px;
}
```

### Custom Fonts

1. Go to **Customize > Theme settings > Typography**
2. Click **Change** on heading or body font
3. Select from Google Fonts or Shopify Fonts

For custom font files:

1. Upload font files to **Assets** folder
2. Add font-face declaration in custom CSS:

```css
@font-face {
  font-family: 'Custom Font';
  src: url('{{ "custom-font.woff2" | asset_url }}') format('woff2');
  font-weight: 400;
  font-style: normal;
}
```

### Custom Sections

Create custom sections:

1. Go to **Online Store > Themes > Edit code**
2. In **Sections** folder, click **Add a new section**
3. Name your section (e.g., `custom-section.liquid`)
4. Add your HTML, Liquid, and schema

Example section structure:

```liquid
<div class="custom-section">
  <h2>{{ section.settings.heading }}</h2>
  <p>{{ section.settings.text }}</p>
</div>

{% schema %}
{
  "name": "Custom Section",
  "settings": [
    {
      "type": "text",
      "id": "heading",
      "label": "Heading",
      "default": "Custom Heading"
    },
    {
      "type": "textarea",
      "id": "text",
      "label": "Text"
    }
  ],
  "presets": [
    {
      "name": "Custom Section"
    }
  ]
}
{% endschema %}
```

### Preset Customization

Create custom presets:

1. Go to **config/settings_data.json**
2. Add a new preset object:

```json
{
  "presets": {
    "Custom": {
      "colors_text": "#000000",
      "colors_background_1": "#ffffff",
      "type_header_font": "assistant_n4",
      "type_body_font": "assistant_n4"
    }
  }
}
```

---

## Troubleshooting

### Common Issues

#### Images Not Displaying

**Problem**: Product or collection images not showing

**Solutions**:
1. Check image file format (JPG, PNG, WebP)
2. Verify image URL is correct
3. Re-upload the image
4. Check for JavaScript errors in browser console

#### Slow Page Load

**Problem**: Pages loading slowly

**Solutions**:
1. Optimize images (compress, use WebP)
2. Reduce number of apps
3. Minimize heavy animations
4. Check third-party script impact

#### Cart Not Working

**Problem**: Add to cart button not responding

**Solutions**:
1. Verify cart type settings
2. Check for JavaScript conflicts
3. Ensure product has available inventory
4. Test in incognito mode

#### Mobile Display Issues

**Problem**: Layout broken on mobile

**Solutions**:
1. Check responsive breakpoints
2. Verify image sizes
3. Test on actual devices
4. Clear browser cache

### Error Messages

#### "Section type not found"
- Section file may be missing
- Re-upload theme or contact support

#### "Liquid syntax error"
- Check for missing closing tags
- Verify variable names
- Review recent code changes

### Getting Help

If issues persist:

1. Check [documentation](https://joythemes.com/documentation)
2. Search [help center](https://joythemes.com/help)
3. Contact support: support@joythemes.com
4. Include store URL and screenshots

---

## FAQ

### General Questions

**Q: Is Joy compatible with Shopify 2.0?**
A: Yes, Joy is built exclusively for Shopify Online Store 2.0.

**Q: Can I use Joy on multiple stores?**
A: Each purchase includes a license for one store. Contact us for multi-store licensing.

**Q: Do you offer refunds?**
A: We offer refunds within 14 days if the theme doesn't meet your needs.

### Customization Questions

**Q: Can I modify the theme code?**
A: Yes, you have full access to edit all theme files.

**Q: Will customizations be lost on update?**
A: Yes, manual code changes may be overwritten. Keep backups of customizations.

**Q: Can I add custom fonts?**
A: Yes, upload font files to Assets and add CSS declarations.

### Feature Questions

**Q: Does Joy support subscriptions?**
A: Yes, compatible with Shopify Subscriptions and Recharge.

**Q: Can I use product reviews?**
A: Yes, compatible with Shopify Product Reviews and third-party apps.

**Q: Is the theme SEO-friendly?**
A: Yes, includes structured data, meta tags, and optimized markup.

### Technical Questions

**Q: What browsers are supported?**
A: Chrome, Firefox, Safari, Edge (latest 2 versions)

**Q: Is the theme accessible?**
A: Yes, follows WCAG 2.1 AA guidelines.

**Q: Does it work with page builder apps?**
A: Yes, compatible with most page builder apps.

---

## Additional Resources

- [Shopify Help Center](https://help.shopify.com)
- [Shopify Theme Documentation](https://shopify.dev/themes)
- [Liquid Reference](https://shopify.dev/api/liquid)
- [Joy Theme Support](https://joythemes.com/support)

---

**Last Updated**: March 2026

**Version**: 1.0.0
