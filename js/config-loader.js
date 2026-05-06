/**
 * Config Loader - Loads content from config.json
 * 
 * HOW TO EDIT CONTENT:
 * 1. Open content/config.json
 * 2. Edit the text values (name, description, prices, etc.)
 * 3. Save the file - content updates automatically
 */

let siteConfig = {
    brand: { name: "ALMIRAH", tagline: "Elegant Fashion", description: "" },
    hero: { collection: "New Collection 2026", title: "Timeless", titleAccent: "Elegance", description: "" },
    about: { title: "Crafted With Passion", description: "", description2: "", stats: [] },
    featured: { tag: "Limited Edition", title: "The Festive Collection", description: "" },
    categories: [],
    products: [],
    testimonials: [],
    contact: { email: "info@almirah.com", phone: "+1 (555) 123-4567", location: "New York, USA" }
};

// Load config and initialize content
async function loadConfig() {
    try {
        const response = await fetch('content/config.json');
        siteConfig = await response.json();
        initializeContent();
        loadProducts();
        loadTestimonials();
        updateContactInfo();
    } catch (error) {
        console.log('Config file not found - using default content');
        loadProducts();
        loadTestimonials();
    }
}

function initializeContent() {
    // Update hero section
    const heroSubtitle = document.querySelector('.hero-subtitle');
    if (heroSubtitle && siteConfig.hero.collection) {
        heroSubtitle.textContent = siteConfig.hero.collection;
    }
    
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle && siteConfig.hero.title && siteConfig.hero.titleAccent) {
        heroTitle.innerHTML = `${siteConfig.hero.title}<br><em>${siteConfig.hero.titleAccent}</em>`;
    }
    
    const heroDesc = document.querySelector('.hero-desc');
    if (heroDesc && siteConfig.hero.description) {
        heroDesc.textContent = siteConfig.hero.description;
    }
    
    // Update about section
    const aboutTitle = document.querySelector('.about-content .section-title');
    if (aboutTitle && siteConfig.about.title) {
        aboutTitle.textContent = siteConfig.about.title;
    }
    
    // Update stats
    if (siteConfig.about.stats && siteConfig.about.stats.length > 0) {
        const features = document.querySelectorAll('.about-features .feature');
        siteConfig.about.stats.forEach((stat, index) => {
            if (features[index]) {
                features[index].querySelector('.feature-number').textContent = stat.number;
                features[index].querySelector('.feature-text').textContent = stat.label;
            }
        });
    }
    
    // Update featured section
    const featuredTag = document.querySelector('.featured-tag');
    if (featuredTag && siteConfig.featured.tag) {
        featuredTag.textContent = siteConfig.featured.tag;
    }
    
    const featuredTitle = document.querySelector('.featured-content h2');
    if (featuredTitle && siteConfig.featured.title) {
        featuredTitle.textContent = siteConfig.featured.title;
    }
    
    const featuredDesc = document.querySelector('.featured-content p');
    if (featuredDesc && siteConfig.featured.description) {
        featuredDesc.textContent = siteConfig.featured.description;
    }
}

function loadProducts() {
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) return;
    
    const products = siteConfig.products.length > 0 ? siteConfig.products : getDefaultProducts();
    
    productsGrid.innerHTML = products.map(product => `
        <div class="product-card" data-category="${product.categoryKey}">
            <div class="product-image">
                <img src="images/${product.image}" alt="${product.name}" class="product-img" onerror="this.style.display='none'">
                <div class="product-overlay">
                    <button class="quick-view">Quick View</button>
                </div>
                ${product.badge ? `<span class="product-badge ${product.badge.toLowerCase() === 'sale' ? 'sale' : ''}">${product.badge}</span>` : ''}
                <button class="wishlist-btn">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                    </svg>
                </button>
            </div>
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-price">
                    <span class="price">${product.price}</span>
                    ${product.originalPrice ? `<span class="original-price">${product.originalPrice}</span>` : ''}
                </div>
                <button class="add-to-cart">Add to Cart</button>
            </div>
        </div>
    `).join('');
    
    // Re-attach event listeners to new elements
    attachProductListeners();
}

function getDefaultProducts() {
    return [
        { name: "Embroidered Kurta Set", category: "Ethnic Wear", categoryKey: "ethnic", price: "$85", originalPrice: "$120", badge: "New", image: "product-1.jpg" },
        { name: "Premium Blazer Set", category: "Formal", categoryKey: "formal", price: "$150", originalPrice: null, badge: null, image: "product-2.jpg" },
        { name: "Silk Sherwani", category: "Ethnic Wear", categoryKey: "ethnic", price: "$180", originalPrice: "$250", badge: "Sale", image: "product-3.jpg" },
        { name: "Linen Shirt", category: "Casual", categoryKey: "casual", price: "$35", originalPrice: null, badge: null, image: "product-4.jpg" },
        { name: "Chikankari Lawn", category: "Ethnic Wear", categoryKey: "ethnic", price: "$65", originalPrice: null, badge: "New", image: "product-5.jpg" },
        { name: "Cotton Kurti", category: "Casual", categoryKey: "casual", price: "$28", originalPrice: null, badge: null, image: "product-6.jpg" }
    ];
}

function loadTestimonials() {
    const testimonialsGrid = document.getElementById('testimonialsGrid');
    if (!testimonialsGrid) return;
    
    const testimonials = siteConfig.testimonials.length > 0 ? siteConfig.testimonials : getDefaultTestimonials();
    
    testimonialsGrid.innerHTML = testimonials.map(t => `
        <div class="testimonial-card ${t.featured ? 'featured-testimonial' : ''}">
            <div class="testimonial-stars">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
            </div>
            <p class="testimonial-text">"${t.text}"</p>
            <div class="testimonial-author">
                <div class="author-avatar">${t.avatar}</div>
                <div class="author-info">
                    <span class="author-name">${t.name}</span>
                    <span class="author-location">${t.location}</span>
                </div>
            </div>
        </div>
    `).join('');
}

function getDefaultTestimonials() {
    return [
        { name: "Sarah Johnson", location: "New York, USA", text: "Absolutely stunning collection! The quality of fabric and craftsmanship exceeded my expectations. Will definitely be ordering again.", avatar: "S", featured: false },
        { name: "Michael Chen", location: "Los Angeles, USA", text: "The blazer I got for my event was absolutely perfect. Everyone complimented the design and quality. ALMIRAH truly understands fashion.", avatar: "M", featured: true },
        { name: "Emily Davis", location: "Chicago, USA", text: "Fast delivery, beautiful packaging, and the clothes are even prettier in person. My go-to store now!", avatar: "E", featured: false }
    ];
}

function updateContactInfo() {
    const footerContact = document.querySelector('.footer-contact ul');
    if (!footerContact || !siteConfig.contact) return;
    
    footerContact.innerHTML = `
        <li>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                <polyline points="22,6 12,13 2,6"></polyline>
            </svg>
            ${siteConfig.contact.email}
        </li>
        <li>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
            </svg>
            ${siteConfig.contact.phone}
        </li>
        <li>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
            </svg>
            ${siteConfig.contact.location}
        </li>
    `;
}

function attachProductListeners() {
    // Re-attach add to cart listeners
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', function() {
            const cartCount = document.getElementById('cartCount');
            let count = parseInt(cartCount.textContent) || 0;
            cartCount.textContent = count + 1;
            
            const originalText = this.textContent;
            this.textContent = 'Added!';
            this.style.background = '#8b5a2b';
            this.style.color = 'white';
            this.style.borderColor = '#8b5a2b';
            
            setTimeout(() => {
                this.textContent = originalText;
                this.style.background = '';
                this.style.color = '';
                this.style.borderColor = '';
            }, 1500);
        });
    });
    
    // Re-attach wishlist listeners
    document.querySelectorAll('.wishlist-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const svg = this.querySelector('svg');
            const isFilled = svg.getAttribute('fill') === 'currentColor';
            svg.setAttribute('fill', isFilled ? 'none' : 'currentColor');
            if (!isFilled) {
                this.style.background = '#c9a9a6';
                this.style.color = 'white';
            } else {
                this.style.background = 'white';
                this.style.color = '';
            }
        });
    });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', loadConfig);
