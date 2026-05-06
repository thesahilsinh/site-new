# ALMIRAH - Clothing Store Website

A beautiful clothing store website with a powerful admin panel.

## 🚀 Quick Start

1. Open `website/admin.html` - This is where you manage everything
2. Open `website/index.html` - This is your live website
3. **Changes save automatically in your browser!**

## 📁 What's Included

```
website/
├── index.html        # Your live website (customers see this)
├── admin.html        # Admin panel (YOU use this to manage)
├── css/styles.css    # Website styling
├── js/
│   └── script.js     # Interactive features
├── images/           # Add manual images here (optional)
└── README.md
```

## 🎨 Admin Panel Features

### Dashboard
- Overview of products, categories, testimonials
- Quick actions to add content

### Products
- Add/Edit/Delete products
- Upload product images
- Set prices, badges (New, Sale, Hot)
- Assign to categories

### Categories
- Add/Edit/Delete categories
- Set category color
- **Upload category images** - shows on website!
- Set item count

### Testimonials
- Add/Edit/Delete customer reviews
- Set featured testimonial (highlighted)
- Custom avatar initials

### Hero Section
- Change collection label
- Change title and accent text
- Change description
- **Upload hero image**

### Featured Section
- Change featured collection name
- Change description
- **Upload featured image**

### About Section
- Change title and description
- Edit stats (numbers and labels)
- **Upload about images** (main & secondary)

### Settings
- **Brand** - Name, tagline, description
- **Colors** - Primary, accent, background
- **Contact** - Email, phone, location
- **Promo Bar** - Change feature texts

## 📸 How Images Work

Images uploaded in Admin Panel are stored in your browser. They'll appear on the website immediately!

### Image Sections:
- Hero image
- Featured image
- About section images (2)
- Category images (5)
- Product images (unlimited)

## 🖱️ Website Features

### Clickable Categories
- Click any category card to filter products
- Footer categories are also clickable
- Smooth scroll to products section

### Product Filtering
- Filter by: All, Ethnic Wear, Formal, Casual, Festive
- Click category in footer

### Cart & Wishlist
- Add to cart (counter updates)
- Wishlist toggle (heart fills)

## 🌐 How to Publish

### Netlify (Free - Recommended)
1. Download `ALMIRAH-website.zip`
2. Go to [netlify.com/drop](https://app.netlify.com/drop)
3. Drag the `website` folder
4. Done! Share the link.

### Vercel
1. Go to [vercel.com](https://vercel.com)
2. Drag & drop the `website` folder
3. Deploy!

### GitHub Pages
1. Create GitHub repo
2. Upload `website` folder
3. Enable GitHub Pages in Settings

## ⚠️ Important Notes

### Data Storage
- All data is stored in browser localStorage
- Data persists until you clear browser cache
- Each browser/device has separate data

### Export Your Data
If you want to backup:
1. Open Admin Panel
2. Press F12 (Developer Tools)
3. Go to Console
4. Type: `localStorage.getItem('almirah_data')`
5. Copy the result

### Images
- Stored as base64 in localStorage
- Best for ~10-20 images
- For more, use image URLs instead

## 🎨 Color Presets

| Color | Hex | Use |
|-------|-----|-----|
| Primary Brown | #8b5a2b | Main color, buttons |
| Accent Gold | #d4a574 | Highlights, badges |
| Background | #faf8f5 | Page background |

## 📱 Responsive

Works on:
- Desktop
- Tablet
- Mobile

---

Made with ❤️ for ALMIRAH
