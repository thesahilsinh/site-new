// Firebase Configuration for ALMIRAH
// HYBRID MODE: Firebase first, localStorage fallback + auto-sync

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyCG3qv1kJFksiJhxYBb51ugp-m8ExTzN1Q",
  authDomain: "almirah-store.firebaseapp.com",
  projectId: "almirah-store",
  storageBucket: "almirah-store.firebasestorage.app",
  messagingSenderId: "699882560705",
  appId: "1:699882560705:web:7499c0c555e1ae304b0840"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
const storage = firebase.storage();

// Default site data
const defaultSiteData = {
  brand: { name: 'ALMIRAH', tagline: 'Elegant Fashion', description: '' },
  hero: { collection: 'New Collection 2026', title: 'Timeless', titleAccent: 'Elegance', description: 'Discover our curated collection of premium ethnic wear.' },
  featured: { tag: 'Limited Edition', title: 'The Festive Collection', description: 'Handcrafted pieces that celebrate tradition.' },
  about: { title: 'Crafted With Passion', desc1: 'At ALMIRAH, we believe that every piece of clothing should be a work of art.', desc2: 'Each piece is carefully curated with premium fabrics.', stat1: { num: '100%', label: 'Premium Fabrics' }, stat2: { num: '50+', label: 'Unique Designs' }, stat3: { num: '500+', label: 'Happy Customers' } },
  colors: { primary: '#8b5a2b', accent: '#d4a574', bg: '#faf8f5' },
  contact: { email: 'info@almirah.com', phone: '+1 (555) 123-4567', location: 'New York, USA' },
  promo: [
    { icon: 'truck', text: 'Free Shipping' },
    { icon: 'refresh', text: 'Easy Returns' },
    { icon: 'shield', text: 'Secure Payment' },
    { icon: 'chat', text: '24/7 Support' }
  ],
  products: [],
  categories: [
    { id: '1', name: 'Ethnic Wear', categoryKey: 'ethnic', count: 24, color: '#d4a574' },
    { id: '2', name: 'Formal', categoryKey: 'formal', count: 18, color: '#2c3e50' },
    { id: '3', name: 'Casual', categoryKey: 'casual', count: 32, color: '#e8d5b7' },
    { id: '4', name: 'Festive', categoryKey: 'festive', count: 15, color: '#8b4557' },
    { id: '5', name: 'Accessories', categoryKey: 'accessories', count: 21, color: '#1a1a2e' }
  ],
  testimonials: [],
  images: {}
};

// Check if Firebase is available
let firebaseAvailable = false;

// Check Firebase connection
function checkFirebaseConnection() {
  return new Promise((resolve) => {
    db.collection('_health').doc('check').get()
      .then(() => {
        firebaseAvailable = true;
        resolve(true);
      })
      .catch(() => {
        firebaseAvailable = false;
        resolve(false);
      });
  });
}

// Load data from Firestore only (no localStorage fallback for site data)
async function loadSiteData() {
  try {
    const doc = await db.collection('siteData').doc('almirah').get();
    if (doc.exists) {
      const data = doc.data();
      console.log('Loaded from Firebase');
      return data;
    } else {
      // Create default data in Firebase
      await db.collection('siteData').doc('almirah').set(defaultSiteData);
      return defaultSiteData;
    }
  } catch (error) {
    console.log('Firebase unavailable:', error.message);
    return defaultSiteData;
  }
}
      // Create default and save to both
      await db.collection('siteData').doc('almirah').set(defaultSiteData);
      localStorage.setItem('almirah_data', JSON.stringify(defaultSiteData));
      return defaultSiteData;
    }
  } catch (error) {
    console.log('Firebase unavailable, using localStorage:', error.message);
    // Fallback to localStorage
    const saved = localStorage.getItem('almirah_data');
    return saved ? JSON.parse(saved) : defaultSiteData;
  }
}

// Save data to Firestore - with localStorage backup
async function saveSiteData(data) {
  try {
    // Always save to localStorage first as backup
    localStorage.setItem('almirah_data', JSON.stringify(data));
    
    // Try to save to Firebase
        await db.collection('siteData').doc('almirah').set(data, { merge: true });
    console.log('Saved to Firebase + localStorage');
    return true;
  } catch (error) {
    console.log('Firebase save failed, localStorage only:', error.message);
    return false;
  }
}

// Upload image to Firebase Storage
async function uploadImage(file, imageKey) {
  try {
    if (!file || !file.type.startsWith('image/')) {
      throw new Error('Please select a valid image file');
    }
    
    if (file.size > 5 * 1024 * 1024) {
      throw new Error('Image size must be less than 5MB');
    }
    
    const storageRef = storage.ref();
    const imagesRef = storageRef.child('images/' + imageKey + '_' + Date.now() + '_' + file.name);
    
    const snapshot = await imagesRef.put(file);
    const downloadURL = await snapshot.ref.getDownloadURL();
    
    return downloadURL;
  } catch (error) {
    console.error('Error uploading image:', error);
    throw error;
  }
}

// Check if Firebase is connected
function isFirebaseConnected() {
  return firebaseAvailable;
}

// Migration function - upload all localStorage data to Firebase
async function migrateLocalToCloud() {
  const localData = localStorage.getItem('almirah_data');
  if (localData) {
    try {
      const parsed = JSON.parse(localData);
      await db.collection('siteData').doc('almirah').set(parsed);
      console.log('Migration complete - all data synced to Firebase');
      return true;
    } catch (error) {
      console.log('Migration failed:', error);
      return false;
    }
  }
  return false;
}