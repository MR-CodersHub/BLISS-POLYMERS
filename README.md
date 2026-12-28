# Bliss Polymers website

Static site: HTML, CSS and JavaScript, no build step. Open `index.html`, or upload this folder's contents to any host.

| Page | File |
| --- | --- |
| Home | `index.html` |
| About | `about.html` |
| Products | `products.html` |
| 9 product pages | for example `ventilated-folding-crate.html` |
| Factory & Quality | `factory.html` |
| Bulk order form | `quote.html` |
| Contact | `contact.html` |

- Product data: `js/products-data.js`. The product cards in `products.html` and `index.html` are separate HTML; update both.
- Shared styles: `css/style.css`, `css/enhancements.css`, `css/whatsapp.css`. Each page also has its own CSS and JS file.
- Colours (deep green, ivory, brass): the palette is at the top of `css/style.css`; which section uses which shade is in `css/theme.css` (load it last).
- `css/product-studio.css` is for Home, Products and Product detail only.
- The bulk order form sends enquiries through `enquiry.php`. This needs PHP hosting: check the two settings at the top of the file and send a test. On hosting without PHP (GitHub Pages, Vercel) the buyer sends the message on WhatsApp or email instead.
- `product-detail.html` only sends old product links to the new pages.

- Heading font: Source Serif 4, in `assets/fonts` (free licence included).
- `404.html`, `robots.txt` and `sitemap.xml` are ready for https://blisspolymers.com/. If the site goes live on another address, change it in `robots.txt` and `sitemap.xml`.

## Before launch: confirm with Bliss Polymers
- **What they really make.** Public listings with the same phone and address say masterbatch and moulding compound, not finished products.
- Real photos of their own factory and products. The present photos are only for illustration.
- Phone and WhatsApp number (+91 98240 66368), landline, email, addresses and working hours.
- The 9 products, their product codes and materials.
- Sizes, weight and minimum order. Add them in `js/products-data.js`; they appear on the product page automatically.
- The factory and quality descriptions, photos and logo colours.
