import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  Clock,
  Copy,
  MapPin,
  MessageCircle,
  Minus,
  Pencil,
  Phone,
  Plus,
  Search,
  ShieldCheck,
  ShoppingBag,
  Store,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { ArtworkId, ProductArtwork } from './components/ProductArtwork';

type Category =
  | 'All Products'
  | 'Atta, Rice & Dal'
  | 'Cooking Oil & Ghee'
  | 'Tea, Coffee & Snacks'
  | 'Personal & Home Care';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'discount';
type PaymentMode = 'Cash on Delivery' | 'UPI on Delivery';

interface Product {
  id: string;
  name: string;
  category: Exclude<Category, 'All Products'>;
  unit: string;
  description: string;
  mrp: number;
  price: number;
  image?: string;
  artwork?: ArtworkId;
  featuredOrder: number;
  searchTags: string[];
}

const WHATSAPP_NUMBER = '919876543210';
const FREE_DELIVERY_THRESHOLD = 499;
const DELIVERY_FEE = 30;
const CART_STORAGE_KEY = 'atmanirbhar_mart_cart_v1';
const DISTRICT_STORAGE_KEY = 'atmanirbhar_mart_district_v1';
const CUSTOMER_PROFILE_STORAGE_KEY = 'atmanirbhar_mart_customer_profile_v1';

interface CustomerProfile {
  name: string;
  phone: string;
  email: string;
  districtId: string;
  address: string;
  savedAt: string;
}

function readSavedProfile(): CustomerProfile | null {
  try {
    const raw = localStorage.getItem(CUSTOMER_PROFILE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') {
      const profile: CustomerProfile = {
        name: typeof parsed.name === 'string' ? parsed.name : '',
        phone: typeof parsed.phone === 'string' ? parsed.phone : '',
        email: typeof parsed.email === 'string' ? parsed.email : '',
        districtId: typeof parsed.districtId === 'string' ? parsed.districtId : 'palwal',
        address: typeof parsed.address === 'string' ? parsed.address : '',
        savedAt: typeof parsed.savedAt === 'string' ? parsed.savedAt : '',
      };
      if (profile.name.trim() || profile.phone.trim() || profile.address.trim()) {
        return profile;
      }
    }
  } catch {
    // Ignore storage errors in private mode
  }
  return null;
}

interface DistrictStore {
  id: string;
  name: string;
  storeTitle: string;
  address: string;
  pincode: string;
}

const DISTRICT_STORES: DistrictStore[] = [
  {
    id: 'palwal',
    name: 'Palwal',
    storeTitle: 'Palwal District Headquarters Store',
    address: 'Shop No. 12–14, Agra Chowk Main Market, Old GT Road, Palwal, Haryana',
    pincode: '121102',
  },
  {
    id: 'nuh',
    name: 'Nuh',
    storeTitle: 'Nuh District Headquarters Store',
    address: 'Plot No. 8, Alwar–Gurugram Highway, Near Mini Secretariat, Nuh, Haryana',
    pincode: '122107',
  },
  {
    id: 'faridabad',
    name: 'Faridabad',
    storeTitle: 'Faridabad District Headquarters Store',
    address: 'SCF 24–26, Sector 15 Market, Main Mathura Road, Faridabad, Haryana',
    pincode: '121007',
  },
  {
    id: 'gurugram',
    name: 'Gurugram',
    storeTitle: 'Gurugram District Headquarters Store',
    address: 'Unit 4, Sadar Bazar Link Road, Near Civil Hospital, Gurugram, Haryana',
    pincode: '122001',
  },
  {
    id: 'alwar',
    name: 'Alwar',
    storeTitle: 'Alwar District Headquarters Store',
    address: 'Shop No. 5–7, Bhagat Singh Circle, Station Road, Alwar, Rajasthan',
    pincode: '301001',
  },
  {
    id: 'mathura',
    name: 'Mathura',
    storeTitle: 'Mathura District Headquarters Store',
    address: '18, Holi Gate Bazaar, Near Vikas Market, Mathura, Uttar Pradesh',
    pincode: '281001',
  },
  {
    id: 'bharatpur',
    name: 'Bharatpur',
    storeTitle: 'Bharatpur District Headquarters Store',
    address: 'Plot 11, Kumher Gate Road, Near Collectorate Circle, Bharatpur, Rajasthan',
    pincode: '321001',
  },
];

const RATION_COMBO_ITEMS = [
  'Sharbati Atta 5kg',
  'Basmati Rice 2kg',
  'Toor Dal 1kg',
  'Mustard Oil 1L',
  'Desi Cow Ghee 250ml',
  'Assam Tea 250g',
  'Salt 1kg',
  'Sugar 2kg',
  'Bathing Soap (Pack of 2)',
  'Detergent Powder 1kg',
];

const MONTHLY_RATION_COMBO: Product = {
  id: 'monthly-ration-combo',
  name: 'Monthly Family Ration Saver Pack',
  category: 'Atta, Rice & Dal',
  unit: '10 Essentials',
  description:
    'Atta, Basmati Rice, Toor Dal, Mustard Oil, Desi Ghee, Assam Tea, Salt, Sugar, Soap & Detergent',
  mrp: 1949,
  price: 1499,
  image: '/src/assets/images/hero_indian_grocery_1798191368274.jpg',
  featuredOrder: 0,
  searchTags: [
    'combo',
    'ration',
    'rashan',
    'family',
    'monthly',
    'pack',
    'bundle',
    'cheeni',
    'chini',
    'sugar',
    'namak',
    'salt',
    'haldi',
    'turmeric',
    'masala',
    'spices',
    'atta',
    'chawal',
    'dal',
    'tel',
    'ghee',
    'chai',
    'sabun',
    'surf',
    'चीनी',
    'नमक',
    'हल्दी',
    'राशन',
  ],
};

const HERO_IMAGE = '/src/assets/images/hero_indian_grocery_1798191368274.jpg';

const CATEGORIES: Category[] = [
  'All Products',
  'Atta, Rice & Dal',
  'Cooking Oil & Ghee',
  'Tea, Coffee & Snacks',
  'Personal & Home Care',
];

const PRODUCTS: Product[] = [
  {
    id: 'sharbati-atta',
    name: 'Sharbati Whole Wheat Atta',
    category: 'Atta, Rice & Dal',
    unit: '5 kg',
    description: 'Stone-ground MP Sharbati wheat for soft, golden rotis',
    mrp: 310,
    price: 248,
    image: '/src/assets/images/product_sharbati_atta_1798191367875.jpg',
    featuredOrder: 1,
    searchTags: ['atta', 'aata', 'ata', 'gehu', 'gehun', 'wheat', 'flour', 'chakki', 'roti', 'chapati', 'sharbati', 'pisai', 'आटा', 'गेहूं'],
  },
  {
    id: 'basmati-rice',
    name: 'Royal Aged Basmati Rice',
    category: 'Atta, Rice & Dal',
    unit: '5 kg',
    description: 'Extra-long aromatic grains aged 18 months for biryani & pulao',
    mrp: 650,
    price: 499,
    image: '/src/assets/images/product_basmati_rice_1798191367760.jpg',
    featuredOrder: 2,
    searchTags: ['chawal', 'chaawal', 'rice', 'basmati', 'biryani', 'pulao', 'khichdi', 'grain', 'चावल', 'बासमती'],
  },
  {
    id: 'cow-ghee',
    name: 'Pure Desi Cow Ghee',
    category: 'Cooking Oil & Ghee',
    unit: '1 L Jar',
    description: 'Traditional granular bilona ghee with rich natural aroma',
    mrp: 790,
    price: 645,
    image: '/src/assets/images/product_cow_ghee_1798191370293.jpg',
    featuredOrder: 3,
    searchTags: ['ghee', 'ghi', 'desi', 'cow', 'gai', 'gaay', 'makkhan', 'butter', 'bilona', 'shuddh', 'tadka', 'घी'],
  },
  {
    id: 'mustard-oil',
    name: 'Kachi Ghani Mustard Oil',
    category: 'Cooking Oil & Ghee',
    unit: '1 L Bottle',
    description: 'Cold-pressed pungent mustard oil ideal for everyday tadka',
    mrp: 220,
    price: 176,
    artwork: 'mustard-oil',
    featuredOrder: 4,
    searchTags: ['tel', 'tail', 'oil', 'sarso', 'sarson', 'mustard', 'kachi ghani', 'cooking oil', 'tadka', 'तेल', 'सरसों'],
  },
  {
    id: 'toor-dal',
    name: 'Unpolished Toor Dal',
    category: 'Atta, Rice & Dal',
    unit: '1 kg Pack',
    description: 'Farm-sourced protein-rich arhar dal, zero artificial polish',
    mrp: 210,
    price: 168,
    artwork: 'toor-dal',
    featuredOrder: 5,
    searchTags: ['dal', 'daal', 'toor', 'arhar', 'tur', 'pulse', 'lentil', 'sambhar', 'khichdi', 'दाल', 'अरहर', 'तूर'],
  },
  {
    id: 'assam-tea',
    name: 'Premium Assam Leaf Tea',
    category: 'Tea, Coffee & Snacks',
    unit: '500 g Tin',
    description: 'Brisk, full-bodied upper Assam black tea leaves for morning chai',
    mrp: 320,
    price: 249,
    image: '/src/assets/images/product_assam_tea_1798191370074.jpg',
    featuredOrder: 6,
    searchTags: ['chai', 'chay', 'tea', 'patti', 'chaipatti', 'chai patti', 'assam', 'kadak', 'milk tea', 'चाय', 'पत्ती'],
  },
  {
    id: 'raw-almonds',
    name: 'California Raw Almonds',
    category: 'Tea, Coffee & Snacks',
    unit: '500 g',
    description: 'Whole crunchy badam packed fresh without oil or salt',
    mrp: 560,
    price: 420,
    image: '/src/assets/images/product_raw_almonds_1798191370604.jpg',
    featuredOrder: 7,
    searchTags: ['badam', 'badaam', 'almond', 'almonds', 'dry fruit', 'dryfruit', 'nuts', 'mewa', 'snack', 'बादाम'],
  },
  {
    id: 'groundnut-oil',
    name: 'Cold-Pressed Groundnut Oil',
    category: 'Cooking Oil & Ghee',
    unit: '1 L Can',
    description: 'Wood-pressed nutty filtered oil with high smoking point',
    mrp: 340,
    price: 279,
    artwork: 'groundnut-oil',
    featuredOrder: 8,
    searchTags: ['tel', 'tail', 'oil', 'moongfali', 'mungfali', 'groundnut', 'peanut', 'cooking oil', 'refined', 'तेल', 'मूंगफली'],
  },
  {
    id: 'filter-coffee',
    name: 'Filter Coffee Roast Blend',
    category: 'Tea, Coffee & Snacks',
    unit: '250 g Pouch',
    description: 'Classic 80:20 Arabica-chicory dark roast for rich decoction',
    mrp: 240,
    price: 195,
    artwork: 'filter-coffee',
    featuredOrder: 9,
    searchTags: ['coffee', 'kafi', 'kaapi', 'filter', 'roast', 'beverage', 'drink', 'कॉफी'],
  },
  {
    id: 'bathing-soap',
    name: 'Sandalwood & Neem Soap Pack',
    category: 'Personal & Home Care',
    unit: '4 × 125 g',
    description: 'Gentle cleansing herbal bath bars with natural sandal oils',
    mrp: 220,
    price: 172,
    artwork: 'bathing-soap',
    featuredOrder: 10,
    searchTags: ['sabun', 'saabun', 'soap', 'bath', 'nahane', 'chandan', 'neem', 'personal care', 'body', 'साबुन'],
  },
  {
    id: 'detergent-powder',
    name: 'Active Fresh Detergent Powder',
    category: 'Personal & Home Care',
    unit: '2 kg Pack',
    description: 'Tough stain removal formula with fresh lemon fragrance',
    mrp: 310,
    price: 235,
    artwork: 'detergent-powder',
    featuredOrder: 11,
    searchTags: ['surf', 'saraf', 'detergent', 'powder', 'washing', 'kapde', 'dhone', 'laundry', 'cleaner', 'सर्फ', 'डिटर्जेंट'],
  },
  {
    id: 'herbal-toothpaste',
    name: 'Herbal Clove & Mint Toothpaste',
    category: 'Personal & Home Care',
    unit: '2 × 150 g',
    description: 'Ayurvedic oral care saver twin pack for strong gums',
    mrp: 195,
    price: 156,
    artwork: 'herbal-toothpaste',
    featuredOrder: 12,
    searchTags: ['manjan', 'paste', 'toothpaste', 'dant', 'daant', 'brush', 'clove', 'laung', 'mint', 'oral', 'टूथपेस्ट', 'मंजन'],
  },
];

function getDiscountPercent(mrp: number, price: number): number {
  return Math.round(((mrp - price) / mrp) * 100);
}

function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

function ProductMedia({ product, className = '' }: { product: Product; className?: string }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (product.image && !imgFailed) {
    return (
      <img
        src={product.image}
        alt={`${product.name} ${product.unit}`}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03] ${className}`}
      />
    );
  }

  if (product.artwork) {
    return (
      <div className="w-full h-full transition-transform duration-300 ease-out group-hover:scale-[1.03]">
        <ProductArtwork id={product.artwork} className={className} />
      </div>
    );
  }

  return (
    <div
      className={`w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#ECF2EE] to-[#DDE6E0] text-emerald-900 p-4 text-center ${className}`}
    >
      <ShoppingBag className="w-8 h-8 mb-2 opacity-60" strokeWidth={1.6} />
      <span className="text-xs font-semibold">{product.name}</span>
    </div>
  );
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState<Category>('All Products');
  const [selectedDistrictId, setSelectedDistrictId] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(DISTRICT_STORAGE_KEY);
      if (saved && DISTRICT_STORES.some((d) => d.id === saved)) {
        return saved;
      }
    } catch {
      // Ignore storage errors
    }
    return 'palwal';
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [cart, setCart] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') {
          return parsed;
        }
      }
    } catch {
      // Ignore storage errors in private mode
    }
    return {};
  });

  const [savedProfile, setSavedProfile] = useState<CustomerProfile | null>(() =>
    readSavedProfile()
  );
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [customerName, setCustomerName] = useState(() => readSavedProfile()?.name || '');
  const [customerPhone, setCustomerPhone] = useState(() => readSavedProfile()?.phone || '');
  const [customerEmail, setCustomerEmail] = useState(() => readSavedProfile()?.email || '');
  const [deliveryAddress, setDeliveryAddress] = useState(
    () => readSavedProfile()?.address || ''
  );
  const [draftName, setDraftName] = useState('');
  const [draftPhone, setDraftPhone] = useState('');
  const [draftEmail, setDraftEmail] = useState('');
  const [draftDistrictId, setDraftDistrictId] = useState('palwal');
  const [draftAddress, setDraftAddress] = useState('');
  const [justSavedAddress, setJustSavedAddress] = useState(false);
  const [paymentMode, setPaymentMode] = useState<PaymentMode>('Cash on Delivery');
  const [showBillPreview, setShowBillPreview] = useState(false);
  const [copiedBill, setCopiedBill] = useState(false);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const desktopSearchRef = useRef<HTMLDivElement | null>(null);
  const mobileSearchRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (
      savedProfile?.districtId &&
      DISTRICT_STORES.some((d) => d.id === savedProfile.districtId)
    ) {
      setSelectedDistrictId(savedProfile.districtId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      const target = event.target as Node;
      const inDesktop = desktopSearchRef.current?.contains(target);
      const inMobile = mobileSearchRef.current?.contains(target);
      if (!inDesktop && !inMobile) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const selectedDistrict = useMemo(
    () => DISTRICT_STORES.find((d) => d.id === selectedDistrictId) || DISTRICT_STORES[0],
    [selectedDistrictId]
  );

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(DISTRICT_STORAGE_KEY, selectedDistrictId);
    } catch {
      // Ignore storage errors
    }
  }, [selectedDistrictId]);

  const persistCustomerProfile = (
    data: {
      name: string;
      phone: string;
      email: string;
      districtId: string;
      address: string;
    },
    silent = false
  ) => {
    const cleaned: CustomerProfile = {
      name: data.name.trim(),
      phone: data.phone.trim(),
      email: data.email.trim(),
      districtId: DISTRICT_STORES.some((d) => d.id === data.districtId)
        ? data.districtId
        : selectedDistrictId,
      address: data.address.trim(),
      savedAt: new Date().toISOString(),
    };

    if (!cleaned.name && !cleaned.phone && !cleaned.address && !cleaned.email) {
      return;
    }

    try {
      localStorage.setItem(CUSTOMER_PROFILE_STORAGE_KEY, JSON.stringify(cleaned));
    } catch {
      // Ignore storage errors
    }

    setSavedProfile(cleaned);
    setCustomerName(cleaned.name);
    setCustomerPhone(cleaned.phone);
    setCustomerEmail(cleaned.email);
    setDeliveryAddress(cleaned.address);
    setSelectedDistrictId(cleaned.districtId);

    setJustSavedAddress(true);
    window.setTimeout(() => setJustSavedAddress(false), 2200);

    if (!silent) {
      showToast('Delivery details saved for faster checkout');
    }
  };

  const handleSaveCheckoutAddress = () => {
    if (
      !customerName.trim() &&
      !customerPhone.trim() &&
      !customerEmail.trim() &&
      !deliveryAddress.trim()
    ) {
      showToast('Please enter your name or delivery address first');
      return;
    }
    persistCustomerProfile({
      name: customerName,
      phone: customerPhone,
      email: customerEmail,
      districtId: selectedDistrictId,
      address: deliveryAddress,
    });
  };

  const openLocationModal = () => {
    setDraftName(customerName);
    setDraftPhone(customerPhone);
    setDraftEmail(customerEmail);
    setDraftDistrictId(selectedDistrictId);
    setDraftAddress(deliveryAddress);
    setIsLocationModalOpen(true);
  };

  const handleModalSaveLocation = (e: React.FormEvent) => {
    e.preventDefault();
    setSelectedDistrictId(draftDistrictId);
    if (
      !draftName.trim() &&
      !draftPhone.trim() &&
      !draftEmail.trim() &&
      !draftAddress.trim()
    ) {
      const match = DISTRICT_STORES.find((d) => d.id === draftDistrictId);
      setIsLocationModalOpen(false);
      if (match) {
        showToast(`Store switched to ${match.name}`);
      }
      return;
    }
    persistCustomerProfile({
      name: draftName,
      phone: draftPhone,
      email: draftEmail,
      districtId: draftDistrictId,
      address: draftAddress,
    });
    setIsLocationModalOpen(false);
  };

  const handleClearSavedProfile = () => {
    try {
      localStorage.removeItem(CUSTOMER_PROFILE_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    setSavedProfile(null);
    setCustomerName('');
    setCustomerPhone('');
    setCustomerEmail('');
    setDeliveryAddress('');
    setDraftName('');
    setDraftPhone('');
    setDraftEmail('');
    setDraftAddress('');
    setIsLocationModalOpen(false);
    showToast('Saved customer details cleared');
  };

  const handleDistrictChange = (districtId: string) => {
    setSelectedDistrictId(districtId);
    if (savedProfile) {
      const updated: CustomerProfile = {
        ...savedProfile,
        districtId,
        savedAt: new Date().toISOString(),
      };
      try {
        localStorage.setItem(CUSTOMER_PROFILE_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // Ignore storage errors
      }
      setSavedProfile(updated);
    }
    const match = DISTRICT_STORES.find((d) => d.id === districtId);
    if (match) {
      showToast(`Store switched to ${match.name}`);
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isLocationModalOpen) {
          setIsLocationModalOpen(false);
        } else if (isCartOpen) {
          setIsCartOpen(false);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isCartOpen, isLocationModalOpen]);

  useEffect(() => {
    if (isCartOpen || isLocationModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isCartOpen, isLocationModalOpen]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => setToastMessage(null), 2200);
  };

  const addToCart = (product: Product) => {
    setCart((prev) => ({
      ...prev,
      [product.id]: (prev[product.id] || 0) + 1,
    }));
    showToast(`Added ${product.name}`);
  };

  const updateQty = (productId: string, delta: number) => {
    setCart((prev) => {
      const nextQty = (prev[productId] || 0) + delta;
      if (nextQty <= 0) {
        const copy = { ...prev };
        delete copy[productId];
        return copy;
      }
      return { ...prev, [productId]: nextQty };
    });
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => {
      const copy = { ...prev };
      delete copy[productId];
      return copy;
    });
  };

  const clearCart = () => setCart({});

  const allCartCatalog = useMemo(() => [MONTHLY_RATION_COMBO, ...PRODUCTS], []);

  const cartItems = useMemo(() => {
    return allCartCatalog
      .filter((p) => (cart[p.id] || 0) > 0)
      .map((product) => ({
        product,
        quantity: cart[product.id],
        lineTotal: product.price * cart[product.id],
        lineMrp: product.mrp * cart[product.id],
      }));
  }, [allCartCatalog, cart]);

  const comboQty = cart[MONTHLY_RATION_COMBO.id] || 0;

  const totalItems = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const subtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.lineTotal, 0),
    [cartItems]
  );

  const mrpTotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.lineMrp, 0),
    [cartItems]
  );

  const totalSavings = Math.max(0, mrpTotal - subtotal);
  const deliveryFee = subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  const grandTotal = subtotal + deliveryFee;
  const amountToFreeDelivery = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const freeDeliveryProgress = Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD) * 100);

  const matchesSearch = (product: Product, rawQuery: string): boolean => {
    const query = rawQuery.trim().toLowerCase();
    if (!query) return true;
    if (
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query) ||
      product.unit.toLowerCase().includes(query)
    ) {
      return true;
    }
    return product.searchTags.some(
      (tag) => tag.toLowerCase().includes(query) || query.includes(tag.toLowerCase())
    );
  };

  const instantSearchResults = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return [];
    const catalog = [...PRODUCTS, MONTHLY_RATION_COMBO];
    return catalog
      .filter((product) => matchesSearch(product, query))
      .sort((a, b) => {
        const aIsCombo = a.id === MONTHLY_RATION_COMBO.id ? 1 : 0;
        const bIsCombo = b.id === MONTHLY_RATION_COMBO.id ? 1 : 0;
        const aNameHit = a.name.toLowerCase().includes(query) ? 0 : 1;
        const bNameHit = b.name.toLowerCase().includes(query) ? 0 : 1;
        if (aIsCombo !== bIsCombo) return aIsCombo - bIsCombo;
        if (aNameHit !== bNameHit) return aNameHit - bNameHit;
        return a.featuredOrder - b.featuredOrder;
      });
  }, [searchQuery]);

  const filteredProducts = useMemo(() => {
    const list = PRODUCTS.filter((product) => {
      const matchesCategory =
        activeCategory === 'All Products' || product.category === activeCategory;
      if (!matchesCategory) return false;
      return matchesSearch(product, searchQuery);
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'discount') {
      sorted.sort(
        (a, b) => getDiscountPercent(b.mrp, b.price) - getDiscountPercent(a.mrp, a.price)
      );
    } else {
      sorted.sort((a, b) => a.featuredOrder - b.featuredOrder);
    }
    return sorted;
  }, [activeCategory, searchQuery, sortBy]);

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      setIsSearchFocused(false);
      e.currentTarget.blur();
      return;
    }
    if (e.key === 'Enter') {
      e.preventDefault();
      setIsSearchFocused(false);
      setActiveCategory('All Products');
      e.currentTarget.blur();
      scrollToCatalog('All Products');
    }
  };

  const renderInstantDropdown = () => {
    if (!isSearchFocused || !searchQuery.trim()) return null;

    return (
      <div
        role="listbox"
        aria-label="Instant search results"
        className="absolute left-0 right-0 top-[calc(100%+6px)] z-50 bg-white rounded-xl border border-[#D4DFD7] shadow-[0_18px_42px_-12px_rgba(16,34,24,0.28)] overflow-hidden"
      >
        {instantSearchResults.length === 0 ? (
          <div className="px-4 py-5 text-center">
            <p className="text-xs font-semibold text-[#102218]">
              No items found for “{searchQuery.trim()}”
            </p>
            <p className="mt-1 text-[11px] text-[#5A6E62]">
              Try searching: atta, chawal, tel, ghee, dal, chai, badam, sabun, cheeni, namak, haldi
            </p>
          </div>
        ) : (
          <>
            <div className="max-h-[320px] overflow-y-auto divide-y divide-[#EEF2EE]">
              {instantSearchResults.slice(0, 6).map((item) => {
                const qty = cart[item.id] || 0;
                const isCombo = item.id === MONTHLY_RATION_COMBO.id;
                return (
                  <div
                    key={item.id}
                    className="px-3 py-2.5 flex items-center gap-3 hover:bg-[#F5F9F6] transition-colors"
                  >
                    <div className="w-12 h-10 rounded-lg overflow-hidden bg-[#EEF1EE] border border-[#E2E8E3] shrink-0">
                      <ProductMedia product={item} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-display font-bold text-xs sm:text-[13px] text-[#102218] truncate">
                        {item.name}
                      </p>
                      <p className="text-[11px] text-[#5A6E62] flex items-center gap-1.5 tabular-nums">
                        <span className="font-semibold text-[#047857]">
                          {formatINR(item.price)}
                        </span>
                        <span className="line-through text-[#87968D]">
                          {formatINR(item.mrp)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="truncate">
                          {isCombo ? 'Combo · 10 Essentials' : item.unit}
                        </span>
                      </p>
                    </div>
                    {qty === 0 ? (
                      <button
                        type="button"
                        onClick={() => addToCart(item)}
                        className="h-8 px-2.5 rounded-lg border border-[#047857] bg-[#F2FBF7] hover:bg-[#047857] text-[#047857] hover:text-white text-[11px] font-bold flex items-center gap-1 shrink-0 transition-colors cursor-pointer"
                      >
                        <Plus className="w-3 h-3" strokeWidth={2.6} />
                        <span>Add</span>
                      </button>
                    ) : (
                      <div className="h-8 rounded-lg bg-[#047857] text-white flex items-center shrink-0 overflow-hidden">
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="w-7 h-full flex items-center justify-center hover:bg-[#065F46] cursor-pointer"
                        >
                          <Minus className="w-3 h-3" strokeWidth={2.6} />
                        </button>
                        <span className="min-w-[20px] text-center text-[11px] font-bold tabular-nums">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="w-7 h-full flex items-center justify-center hover:bg-[#065F46] cursor-pointer"
                        >
                          <Plus className="w-3 h-3" strokeWidth={2.6} />
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => {
                setIsSearchFocused(false);
                scrollToCatalog('All Products');
              }}
              className="w-full py-2.5 px-4 bg-[#F4F8F5] hover:bg-[#E7F2EC] border-t border-[#E2E8E3] text-xs font-bold text-[#047857] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <span>
                View all {instantSearchResults.length}{' '}
                {instantSearchResults.length === 1 ? 'result' : 'results'} in store
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </>
        )}
      </div>
    );
  };

  const categoryCounts = useMemo(() => {
    const counts: Record<Category, number> = {
      'All Products': PRODUCTS.length,
      'Atta, Rice & Dal': 0,
      'Cooking Oil & Ghee': 0,
      'Tea, Coffee & Snacks': 0,
      'Personal & Home Care': 0,
    };
    PRODUCTS.forEach((p) => {
      counts[p.category] += 1;
    });
    return counts;
  }, []);

  const whatsappMessage = useMemo(() => {
    const lines = [
      '*New Order — ATMANIRBHAR SHOPPING MART*',
      `Store: ${selectedDistrict.storeTitle}`,
      `District: ${selectedDistrict.name} (${selectedDistrict.pincode})`,
      '--------------------------------',
    ];

    cartItems.forEach((item, index) => {
      lines.push(
        `${index + 1}. ${item.product.name} (${item.product.unit}) × ${item.quantity} = ₹${item.lineTotal}`
      );
      if (item.product.id === MONTHLY_RATION_COMBO.id) {
        lines.push(`   Includes: ${RATION_COMBO_ITEMS.join(', ')}`);
      }
    });

    lines.push('--------------------------------');
    lines.push(`Subtotal: ₹${subtotal}`);
    lines.push(`Total Savings: ₹${totalSavings}`);
    lines.push(`Delivery: ${deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}`);
    lines.push(`*Total Payable: ₹${grandTotal}*`);
    lines.push(`Payment Mode: ${paymentMode}`);
    lines.push('--------------------------------');
    lines.push(`Customer Name: ${customerName.trim() || 'Not provided'}`);
    if (customerPhone.trim()) {
      lines.push(`Mobile: ${customerPhone.trim()}`);
    }
    if (customerEmail.trim()) {
      lines.push(`Email: ${customerEmail.trim()}`);
    }
    lines.push(`Delivery Address: ${deliveryAddress.trim() || 'Will share on WhatsApp'}`);
    lines.push('');
    lines.push('Please confirm my order and estimated same-day delivery time. Thank you!');

    return lines.join('\n');
  }, [
    selectedDistrict,
    cartItems,
    subtotal,
    totalSavings,
    deliveryFee,
    grandTotal,
    paymentMode,
    customerName,
    customerPhone,
    customerEmail,
    deliveryAddress,
  ]);

  const whatsappCheckoutUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    whatsappMessage
  )}`;
  const whatsappInquiryUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hello Atmanirbhar Shopping Mart (${selectedDistrict.storeTitle})! I would like to inquire about grocery availability and same-day home delivery.`
  )}`;

  const handleCopyBill = async () => {
    try {
      await navigator.clipboard.writeText(whatsappMessage);
      setCopiedBill(true);
      window.setTimeout(() => setCopiedBill(false), 2000);
    } catch {
      setShowBillPreview(true);
    }
  };

  const scrollToCatalog = (category?: Category) => {
    if (category) {
      setActiveCategory(category);
    }
    const el = document.getElementById('products');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip flex flex-col bg-[#F6F8F6] text-[#12241A]">
      {/* Compact Sticky Header */}
      <header className="sticky top-0 z-40 w-full max-w-full bg-white/95 backdrop-blur-md border-b border-[#E2E8E3]">
        <div className="max-w-7xl mx-auto px-2.5 sm:px-6 lg:px-8">
          <div className="h-[52px] sm:h-[66px] w-full flex items-center justify-between gap-1.5 sm:gap-4 lg:gap-6 min-w-0">
            {/* Brand Logo */}
            <a
              href="#top"
              className="flex items-center gap-1.5 sm:gap-2 min-w-0 shrink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 rounded-lg"
            >
              <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg bg-[#047857] text-white flex items-center justify-center shrink-0">
                <Store className="w-3.5 h-3.5 sm:w-5 sm:h-5" strokeWidth={2} />
              </div>
              <div className="leading-tight min-w-0">
                <span className="block font-display font-extrabold text-[12px] min-[375px]:text-sm sm:text-[17px] tracking-tight text-[#102218] whitespace-nowrap truncate">
                  ATMANIRBHAR <span className="text-[#047857]">MART</span>
                </span>
                <span className="hidden sm:block text-[11px] font-medium text-[#4D6155] whitespace-nowrap">
                  Har Zile Ka Apna Store
                </span>
              </div>
            </a>

            {/* Desktop Search Bar */}
            <div ref={desktopSearchRef} className="hidden md:flex flex-1 max-w-lg relative">
              <Search
                className="w-4 h-4 text-[#5A6E62] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                strokeWidth={2}
              />
              <input
                type="text"
                role="searchbox"
                inputMode="search"
                enterKeyHint="search"
                autoComplete="off"
                value={searchQuery}
                onFocus={() => setIsSearchFocused(true)}
                onKeyDown={handleSearchKeyDown}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setIsSearchFocused(true);
                  if (e.target.value.trim() && activeCategory !== 'All Products') {
                    setActiveCategory('All Products');
                  }
                }}
                placeholder="Search atta, chawal, tel, chai, sabun..."
                aria-label="Search groceries, staples, personal care"
                className="w-full h-10 pl-10 pr-9 rounded-lg bg-[#F3F6F3] border border-[#DCE4DE] text-sm text-[#12241A] placeholder:text-[#65776C] focus:outline-none focus:bg-white focus:border-[#047857] focus:ring-2 focus:ring-[#047857]/15 transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setIsSearchFocused(false);
                  }}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-6 h-6 rounded-md flex items-center justify-center text-[#5A6E62] hover:text-[#102218] hover:bg-[#E5ECE7] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
              {renderInstantDropdown()}
            </div>

            {/* Right Controls: District Switcher & Cart */}
            <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
              <label className="relative flex items-center gap-0.5 sm:gap-1 h-8 sm:h-10 px-1.5 sm:px-3 rounded-lg bg-[#F2F7F4] border border-[#D4E0D8] hover:border-[#047857] transition-colors cursor-pointer shrink-0">
                <MapPin className="w-3 h-3 sm:w-4 sm:h-4 text-[#047857] shrink-0" strokeWidth={2.2} />
                <span className="sr-only">Select District</span>
                <select
                  value={selectedDistrictId}
                  onChange={(e) => handleDistrictChange(e.target.value)}
                  aria-label="Select your district store"
                  className="bg-transparent text-[11px] sm:text-xs font-bold text-emerald-950 pr-0.5 focus:outline-none cursor-pointer max-w-[70px] min-[375px]:max-w-[78px] sm:max-w-[118px] truncate"
                >
                  {DISTRICT_STORES.map((district) => (
                    <option
                      key={district.id}
                      value={district.id}
                      className="bg-white text-emerald-950"
                      style={{ backgroundColor: '#ffffff', color: '#064e3b' }}
                    >
                      {district.name}
                    </option>
                  ))}
                </select>
              </label>

              <button
                type="button"
                onClick={() => setIsCartOpen(true)}
                className="h-8 sm:h-10 px-2 sm:px-4 rounded-lg bg-[#047857] hover:bg-[#065F46] active:scale-[0.98] text-white font-semibold text-xs sm:text-sm flex items-center gap-1 sm:gap-2.5 transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
                aria-label={`Open cart with ${totalItems} items`}
              >
                <ShoppingBag className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" strokeWidth={2.2} />
                <span className="hidden sm:inline">Cart</span>
                {totalItems > 0 ? (
                  <span className="flex items-center gap-1.5 sm:pl-2 sm:border-l sm:border-white/25 tabular-nums text-[11px] sm:text-[13px]">
                    <span className="min-w-[18px] h-[18px] px-1 rounded bg-white text-[#065F46] font-bold flex items-center justify-center text-[11px]">
                      {totalItems}
                    </span>
                    <span className="hidden sm:inline font-semibold">{formatINR(subtotal)}</span>
                  </span>
                ) : (
                  <span className="min-w-[18px] h-[18px] px-1 rounded bg-emerald-800/60 text-emerald-50 font-bold flex items-center justify-center text-[10px] sm:text-[11px] tabular-nums">
                    0
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Compact Mobile Search Bar */}
          <div className="md:hidden pb-2">
            <div ref={mobileSearchRef} className="relative">
              <Search
                className="w-3.5 h-3.5 text-[#5A6E62] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                strokeWidth={2}
              />
              <input
                type="text"
                role="searchbox"
                inputMode="search"
                enterKeyHint="search"
                autoComplete="off"
                value={searchQuery}
                onFocus={() => setIsSearchFocused(true)}
                onKeyDown={handleSearchKeyDown}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setIsSearchFocused(true);
                  if (e.target.value.trim() && activeCategory !== 'All Products') {
                    setActiveCategory('All Products');
                  }
                }}
                placeholder="Search atta, chawal, tel, chai, sabun..."
                aria-label="Search groceries, staples, personal care"
                className="w-full h-9 pl-8 pr-8 rounded-lg bg-[#F3F6F3] border border-[#DCE4DE] text-xs text-[#12241A] placeholder:text-[#65776C] focus:outline-none focus:bg-white focus:border-[#047857]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setIsSearchFocused(false);
                  }}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-5 h-5 rounded flex items-center justify-center text-[#5A6E62] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
              {renderInstantDropdown()}
            </div>
          </div>
        </div>
      </header>

      {/* Sleek Saved Location Strip Right Below Top Navbar */}
      <div className="bg-[#EEF5F0] border-b border-[#D9E6DD]">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0 text-xs text-[#1B3726]">
            <MapPin className="w-3.5 h-3.5 text-[#047857] shrink-0" strokeWidth={2.2} />
            {savedProfile && (savedProfile.name || savedProfile.address) ? (
              <p className="truncate">
                <span className="font-semibold text-[#065F46]">Delivering to:</span>{' '}
                {savedProfile.name && (
                  <span className="font-bold text-[#102218]">{savedProfile.name}</span>
                )}
                {savedProfile.name && savedProfile.address && (
                  <span className="text-[#6B8073]"> — </span>
                )}
                {savedProfile.address && <span>{savedProfile.address}</span>}
                <span className="text-[#4A6153]">, {selectedDistrict.name}</span>
              </p>
            ) : (
              <p className="truncate">
                <span className="font-semibold text-[#065F46]">Delivering from:</span>{' '}
                <span className="font-bold text-[#102218]">{selectedDistrict.storeTitle}</span>
                <span className="hidden sm:inline text-[#4D6155]">
                  {' '}
                  · Save your address once for instant repeat checkout
                </span>
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={openLocationModal}
            className="text-[11px] sm:text-xs font-bold text-[#047857] hover:text-[#065F46] hover:underline flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Pencil className="w-3 h-3" strokeWidth={2.4} />
            <span>{savedProfile ? 'Change Location' : 'Set Location'}</span>
          </button>
        </div>
      </div>

      <main id="top" className="flex-1">
        {/* Hero Banner Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 sm:pt-7">
          <div className="bg-white rounded-2xl border border-[#E2E8E3] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Hero Copy */}
            <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-center">
              <p className="text-xs font-semibold text-[#047857] tracking-wide mb-3 flex flex-wrap items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                <span>{selectedDistrict.storeTitle}</span>
                <span aria-hidden="true" className="text-[#9AA89F]">
                  ·
                </span>
                <span className="text-[#4D6155]">Open 8:00 AM – 10:00 PM</span>
              </p>

              <h1 className="font-display font-extrabold text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.1] tracking-tight text-[#102218] text-balance">
                Fresh Groceries &amp; Daily Essentials Delivered to Your Doorstep
              </h1>

              <p className="mt-4 text-[15px] sm:text-base text-[#4A5E52] leading-relaxed max-w-xl">
                Direct from Our District Shopping Mart — genuine staples, pure oils, morning tea,
                and home care at fair everyday prices below MRP.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => scrollToCatalog()}
                  className="h-12 px-6 rounded-xl bg-[#047857] hover:bg-[#065F46] text-white font-semibold text-sm flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
                >
                  <span>Shop Now</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={whatsappInquiryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-12 px-5 rounded-xl border border-[#CED9D1] hover:border-[#047857] hover:bg-[#F3F8F5] text-[#102218] font-semibold text-sm flex items-center gap-2 transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[#16A34A]" strokeWidth={2.2} />
                  <span>WhatsApp Help Desk</span>
                </a>
              </div>

              <div className="mt-7 pt-5 border-t border-[#EBF0EC] flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#4D6155]">
                <span>Free delivery on orders ₹499+</span>
                <span aria-hidden="true" className="text-[#BDC8C0]">
                  ·
                </span>
                <span>Cash or UPI on Delivery</span>
                <span aria-hidden="true" className="text-[#BDC8C0]">
                  ·
                </span>
                <span>Up to 25% off MRP</span>
              </div>
            </div>

            {/* Hero Media */}
            <div className="lg:col-span-6 relative min-h-[250px] sm:min-h-[340px] lg:min-h-full bg-[#ECEFEB]">
              {!heroImgFailed ? (
                <img
                  src={HERO_IMAGE}
                  alt="Fresh Indian groceries including Sharbati atta, basmati rice, pure desi cow ghee, mustard oil, toor dal, and almonds"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-full object-cover lg:absolute lg:inset-0"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-emerald-50 to-emerald-100 text-emerald-900 p-10 text-center">
                  <Store className="w-12 h-12 mb-3 text-[#047857]" />
                  <p className="font-display font-bold text-lg">Fresh District Essentials</p>
                </div>
              )}
              <div
                className="hidden lg:block absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white/50 to-transparent pointer-events-none"
                aria-hidden="true"
              />
            </div>
          </div>

          {/* 3-Column Trust Strip */}
          <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-4">
            <div className="bg-white rounded-xl border border-[#E2E8E3] px-5 py-4 flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-[#ECFDF5] text-[#047857] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" strokeWidth={2} />
              </div>
              <div>
                <h2 className="font-display font-bold text-sm text-[#102218]">
                  100% Genuine Products
                </h2>
                <p className="mt-0.5 text-xs text-[#54685C] leading-relaxed">
                  Direct-from-source sealed packs inspected for freshness and accurate weight.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-[#E2E8E3] px-5 py-4 flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-[#ECFDF5] text-[#047857] flex items-center justify-center shrink-0">
                <Truck className="w-5 h-5" strokeWidth={2} />
              </div>
              <div>
                <h2 className="font-display font-bold text-sm text-[#102218]">
                  Same-Day Home Delivery
                </h2>
                <p className="mt-0.5 text-xs text-[#54685C] leading-relaxed">
                  Fast local dispatch across {selectedDistrict.name} from our {selectedDistrict.name}{' '}
                  District Store.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-[#E2E8E3] px-5 py-4 flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-[#ECFDF5] text-[#047857] flex items-center justify-center shrink-0">
                <MessageCircle className="w-5 h-5" strokeWidth={2} />
              </div>
              <div>
                <h2 className="font-display font-bold text-sm text-[#102218]">
                  Easy WhatsApp Ordering &amp; COD
                </h2>
                <p className="mt-0.5 text-xs text-[#54685C] leading-relaxed">
                  No account or password needed. Send your itemized bill and pay on delivery.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Monthly Family Ration Saver Combo Banner */}
        <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-8 sm:pt-10">
          <div className="rounded-2xl bg-gradient-to-r from-[#064E3B] via-[#047857] to-[#059669] text-white p-5 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5 shadow-[0_14px_32px_-16px_rgba(4,120,87,0.45)]">
            <div className="max-w-2xl">
              <p className="text-[11px] font-bold tracking-wide text-emerald-100 uppercase">
                Best-Value Household Bundle · {selectedDistrict.name} Special
              </p>
              <h2 className="mt-1 font-display font-extrabold text-xl sm:text-2xl tracking-tight text-white">
                Monthly Family Ration Saver Pack
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-emerald-50/90 leading-relaxed">
                10 Essentials — Atta 5kg, Basmati Rice 2kg, Toor Dal 1kg, Mustard Oil 1L, Desi
                Ghee, Assam Tea, Salt, Sugar, Soap Pack &amp; Detergent. Free delivery included.
              </p>
              <div className="mt-3 flex flex-wrap items-baseline gap-2.5 tabular-nums">
                <span className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                  ₹1,499
                </span>
                <span className="text-sm text-emerald-200 line-through">₹1,949</span>
                <span className="px-2 py-0.5 rounded bg-amber-400 text-[#102218] text-xs font-extrabold">
                  Save ₹450
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              {comboQty === 0 ? (
                <button
                  type="button"
                  onClick={() => addToCart(MONTHLY_RATION_COMBO)}
                  className="h-12 px-6 rounded-xl bg-white hover:bg-emerald-50 text-[#065F46] font-display font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap shadow-sm"
                >
                  <Plus className="w-4 h-4" strokeWidth={2.6} />
                  <span>Add Full Combo to Cart</span>
                </button>
              ) : (
                <div className="h-12 rounded-xl bg-white text-[#065F46] flex items-center justify-between px-2 gap-3 shadow-sm">
                  <button
                    type="button"
                    onClick={() => updateQty(MONTHLY_RATION_COMBO.id, -1)}
                    aria-label="Decrease Monthly Ration Combo quantity"
                    className="w-9 h-9 rounded-lg hover:bg-emerald-50 flex items-center justify-center cursor-pointer"
                  >
                    <Minus className="w-4 h-4" strokeWidth={2.6} />
                  </button>
                  <span className="text-sm font-extrabold tabular-nums">
                    {comboQty} in Cart
                  </span>
                  <button
                    type="button"
                    onClick={() => updateQty(MONTHLY_RATION_COMBO.id, 1)}
                    aria-label="Increase Monthly Ration Combo quantity"
                    className="w-9 h-9 rounded-lg hover:bg-emerald-50 flex items-center justify-center cursor-pointer"
                  >
                    <Plus className="w-4 h-4" strokeWidth={2.6} />
                  </button>
                </div>
              )}
              <button
                type="button"
                onClick={() => setIsCartOpen(true)}
                className="h-12 px-4 rounded-xl border border-white/30 hover:bg-white/10 text-white font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                Open Cart
              </button>
            </div>
          </div>
        </section>

        {/* Product Catalog Section */}
        <section id="products" className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-10 sm:pt-12 pb-16 scroll-mt-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 pb-5 border-b border-[#DCE4DE]">
            <div>
              <h2 className="font-display font-extrabold text-xl sm:text-3xl tracking-tight text-[#102218]">
                Daily Grocery Essentials
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-[#54685C]">
                Showing{' '}
                <span className="font-semibold text-[#102218] tabular-nums">
                  {filteredProducts.length}
                </span>{' '}
                {filteredProducts.length === 1 ? 'product' : 'products'}
                {activeCategory !== 'All Products' && ` in ${activeCategory}`}
                {searchQuery.trim() && ` matching “${searchQuery.trim()}”`}
              </p>
            </div>

            <div className="flex items-center gap-2.5 self-start md:self-auto">
              <label htmlFor="sort-products" className="text-xs font-medium text-[#54685C] whitespace-nowrap">
                Sort by
              </label>
              <select
                id="sort-products"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="h-9 px-3 pr-8 rounded-lg bg-white border border-[#D4DFD7] text-xs font-semibold text-[#102218] focus:outline-none focus:border-[#047857] cursor-pointer"
              >
                <option value="featured">Featured Essentials</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="discount">Highest Discount</option>
              </select>
            </div>
          </div>

          {/* Interactive Category Filter Pills */}
          <div
            className="mt-4 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
            role="tablist"
            aria-label="Product categories"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`h-9 sm:h-10 px-3 sm:px-4 rounded-lg text-xs sm:text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${
                    isActive
                      ? 'bg-[#047857] text-white border-[#047857]'
                      : 'bg-white text-[#294032] border-[#DAE3DC] hover:border-[#047857] hover:text-[#047857]'
                  }`}
                >
                  {category}{' '}
                  <span
                    className={`text-[11px] tabular-nums ${
                      isActive ? 'text-emerald-100' : 'text-[#6A7D72]'
                    }`}
                  >
                    ({categoryCounts[category]})
                  </span>
                </button>
              );
            })}
          </div>

          {/* Product Grid: 2 Columns on Mobile, 3 on Tablet/MD, 4 on Desktop/LG+ */}
          {filteredProducts.length === 0 ? (
            <div className="mt-8 bg-white rounded-2xl border border-[#E2E8E3] px-6 py-14 text-center">
              <Search className="w-10 h-10 mx-auto text-[#8A9B91] mb-3" strokeWidth={1.6} />
              <h3 className="font-display font-bold text-lg text-[#102218]">
                No matching groceries found
              </h3>
              <p className="mt-1 text-sm text-[#54685C] max-w-md mx-auto">
                Try searching for atta, basmati rice, ghee, mustard oil, dal, tea, almonds, or soap.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('All Products');
                }}
                className="mt-5 h-10 px-5 rounded-lg bg-[#047857] hover:bg-[#065F46] text-white text-sm font-semibold cursor-pointer"
              >
                Show All 12 Products
              </button>
            </div>
          ) : (
            <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
              {filteredProducts.map((product) => {
                const qty = cart[product.id] || 0;
                const discount = getDiscountPercent(product.mrp, product.price);
                return (
                  <article
                    key={product.id}
                    className="group bg-white rounded-xl border border-[#E2E8E3] hover:border-[#BFD0C4] hover:-translate-y-0.5 hover:shadow-[0_10px_26px_-14px_rgba(16,34,24,0.22)] transition-all duration-200 flex flex-col overflow-hidden"
                  >
                    {/* Image Slot (Uniform 4:3) */}
                    <div className="relative aspect-[4/3] bg-[#EEF1EE] overflow-hidden">
                      <ProductMedia product={product} />
                      <span className="absolute top-2 left-2 sm:top-3 sm:left-3 px-1.5 py-0.5 sm:px-2 sm:py-1 rounded-md bg-[#102218]/90 text-white text-[10px] sm:text-[11px] font-bold tracking-wide tabular-nums">
                        {discount}% OFF
                      </span>
                    </div>

                    {/* Product Info */}
                    <div className="p-2.5 sm:p-4 flex flex-col flex-1">
                      <p className="text-[10px] sm:text-[11px] font-medium text-[#5A6E62] flex items-center gap-1">
                        <span className="truncate">{product.unit}</span>
                        <span aria-hidden="true" className="hidden sm:inline text-[#BCC7C0]">
                          ·
                        </span>
                        <span className="hidden sm:inline truncate text-[#6D7F74]">
                          {product.category}
                        </span>
                      </p>

                      <h3 className="mt-1 font-display font-bold text-[13px] sm:text-[15px] leading-snug text-[#102218] line-clamp-2">
                        {product.name}
                      </h3>

                      <p className="mt-1 hidden sm:block text-xs text-[#596D61] leading-relaxed line-clamp-2">
                        {product.description}
                      </p>

                      {/* Contiguous Price + Compact + Add / Stepper Row */}
                      <div className="mt-auto pt-2.5 sm:pt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                        <div className="flex items-baseline gap-1.5 sm:gap-2">
                          <span className="font-display font-extrabold text-[15px] sm:text-lg text-[#102218] tabular-nums">
                            {formatINR(product.price)}
                          </span>
                          <span className="text-[11px] sm:text-xs text-[#73847A] line-through tabular-nums">
                            {formatINR(product.mrp)}
                          </span>
                        </div>

                        {qty === 0 ? (
                          <button
                            type="button"
                            onClick={() => addToCart(product)}
                            className="h-8 sm:h-9 w-full sm:w-auto px-3 sm:px-3.5 rounded-lg border border-[#047857] bg-[#F2FBF7] hover:bg-[#047857] text-[#047857] hover:text-white font-bold text-xs flex items-center justify-center gap-1 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                          >
                            <Plus className="w-3.5 h-3.5" strokeWidth={2.6} />
                            <span>Add</span>
                          </button>
                        ) : (
                          <div className="h-8 sm:h-9 w-full sm:w-auto rounded-lg bg-[#047857] text-white flex items-center justify-between sm:justify-center shrink-0 overflow-hidden">
                            <button
                              type="button"
                              onClick={() => updateQty(product.id, -1)}
                              aria-label={`Decrease quantity of ${product.name}`}
                              className="w-9 sm:w-8 h-full flex items-center justify-center hover:bg-[#065F46] transition-colors cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" strokeWidth={2.6} />
                            </button>
                            <span className="min-w-[26px] text-center text-xs font-bold tabular-nums">
                              {qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQty(product.id, 1)}
                              aria-label={`Increase quantity of ${product.name}`}
                              className="w-9 sm:w-8 h-full flex items-center justify-center hover:bg-[#065F46] transition-colors cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" strokeWidth={2.6} />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Our Vision: District-Level Shopping Marts & Store Locator */}
        <section
          id="store-locator"
          className="bg-[#102218] text-white py-14 sm:py-16 scroll-mt-16"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              {/* Vision Narrative */}
              <div className="lg:col-span-7 flex flex-col justify-center">
                <p className="text-xs font-semibold text-emerald-300 tracking-wide">
                  Atmanirbhar Initiative · Community Retail
                </p>
                <h2 className="mt-2 font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl leading-tight tracking-tight text-white text-balance">
                  Our Vision: District-Level Shopping Marts
                </h2>
                <p className="mt-4 text-[15px] text-emerald-50/80 leading-relaxed max-w-2xl">
                  Built to make every Indian district self-reliant in everyday essentials. By
                  connecting local families directly with regional mills, farmer cooperatives, and
                  trusted brands, every purchase strengthens jobs and keeps fair value inside our
                  own community.
                </p>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 pt-7 border-t border-white/10">
                  <div>
                    <h3 className="font-display font-bold text-sm text-white">
                      Local Youth Employment
                    </h3>
                    <p className="mt-1 text-xs text-emerald-100/75 leading-relaxed">
                      Store operations, packing, and same-day doorstep delivery powered by trained
                      district teams.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-sm text-white">
                      Direct Farmer &amp; FPO Sourcing
                    </h3>
                    <p className="mt-1 text-xs text-emerald-100/75 leading-relaxed">
                      Unpolished dals, Sharbati wheat, and cold-pressed oils procured cleanly from
                      regional growers.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-sm text-white">
                      Honest Below-MRP Pricing
                    </h3>
                    <p className="mt-1 text-xs text-emerald-100/75 leading-relaxed">
                      Transparent savings on every monthly ration basket with zero hidden charges.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-sm text-white">
                      Simple WhatsApp Ordering
                    </h3>
                    <p className="mt-1 text-xs text-emerald-100/75 leading-relaxed">
                      Easy enough for every household — review your itemized bill and pay cash or
                      UPI at home.
                    </p>
                  </div>
                </div>
              </div>

              {/* District Store Locator Card */}
              <div className="lg:col-span-5 bg-[#173022] rounded-2xl border border-white/10 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 pb-4 border-b border-white/10">
                    <div className="w-10 h-10 rounded-lg bg-[#047857] text-white flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-base text-white">
                        {selectedDistrict.storeTitle}
                      </h3>
                      <p className="text-xs text-emerald-200/80">Har Zile Ka Apna Store</p>
                    </div>
                  </div>

                  {/* Interactive District Switcher inside Store Card */}
                  <div className="mt-4">
                    <label
                      htmlFor="store-card-district"
                      className="block text-[11px] font-semibold text-emerald-200/80 mb-1.5"
                    >
                      Select Your District
                    </label>
                    <select
                      id="store-card-district"
                      value={selectedDistrictId}
                      onChange={(e) => handleDistrictChange(e.target.value)}
                      className="w-full h-10 px-3 rounded-lg bg-[#102218] border border-white/20 text-sm font-semibold text-white focus:outline-none focus:border-emerald-400 cursor-pointer"
                    >
                      {DISTRICT_STORES.map((district) => (
                        <option
                          key={district.id}
                          value={district.id}
                          className="bg-white text-emerald-950"
                          style={{ backgroundColor: '#ffffff', color: '#064e3b' }}
                        >
                          {district.name} ({district.pincode})
                        </option>
                      ))}
                    </select>
                  </div>

                  <dl className="mt-5 space-y-4 text-sm">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-4 h-4 text-emerald-300 mt-0.5 shrink-0" />
                      <div>
                        <dt className="text-xs font-semibold text-emerald-200/75">Store Address</dt>
                        <dd className="mt-0.5 text-white/95 leading-snug">
                          {selectedDistrict.address} – {selectedDistrict.pincode}
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Clock className="w-4 h-4 text-emerald-300 mt-0.5 shrink-0" />
                      <div>
                        <dt className="text-xs font-semibold text-emerald-200/75">Store Timings</dt>
                        <dd className="mt-0.5 text-white/95 tabular-nums">
                          Open Daily: 8:00 AM – 10:00 PM
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Phone className="w-4 h-4 text-emerald-300 mt-0.5 shrink-0" />
                      <div>
                        <dt className="text-xs font-semibold text-emerald-200/75">
                          Customer Helpline &amp; WhatsApp Desk
                        </dt>
                        <dd className="mt-0.5 text-white/95 tabular-nums">
                          <a href="tel:+919876543210" className="hover:underline">
                            +91 98765 43210
                          </a>
                        </dd>
                      </div>
                    </div>
                  </dl>
                </div>

                <div className="mt-7 pt-5 border-t border-white/10 flex flex-col sm:flex-row gap-3">
                  <a
                    href={whatsappInquiryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 h-11 px-4 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" strokeWidth={2.2} />
                    <span>Message Store</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => scrollToCatalog()}
                    className="h-11 px-4 rounded-xl border border-white/20 hover:bg-white/10 text-white font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Browse Products
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#0B1811] text-emerald-50/80 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="sm:col-span-2 lg:col-span-1">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#047857] text-white flex items-center justify-center">
                  <Store className="w-4 h-4" />
                </div>
                <span className="font-display font-extrabold text-base text-white tracking-tight">
                  ATMANIRBHAR <span className="text-emerald-400">MART</span>
                </span>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-emerald-100/70 max-w-xs">
                Har Zile Ka Apna Store — fresh groceries, daily staples, and household care
                delivered straight to your doorstep with Cash &amp; UPI on Delivery.
              </p>
            </div>

            <div>
              <h3 className="font-display font-bold text-sm text-white mb-3">Quick Categories</h3>
              <ul className="space-y-2 text-xs">
                {CATEGORIES.filter((c) => c !== 'All Products').map((cat) => (
                  <li key={cat}>
                    <button
                      type="button"
                      onClick={() => scrollToCatalog(cat)}
                      className="text-emerald-100/75 hover:text-emerald-300 transition-colors cursor-pointer text-left"
                    >
                      {cat}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display font-bold text-sm text-white mb-3">Quick Links</h3>
              <ul className="space-y-2 text-xs">
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToCatalog('All Products')}
                    className="text-emerald-100/75 hover:text-emerald-300 transition-colors cursor-pointer"
                  >
                    All Products
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setIsCartOpen(true)}
                    className="text-emerald-100/75 hover:text-emerald-300 transition-colors cursor-pointer"
                  >
                    View Shopping Cart ({totalItems})
                  </button>
                </li>
                <li>
                  <a
                    href="#store-locator"
                    className="text-emerald-100/75 hover:text-emerald-300 transition-colors"
                  >
                    Our District Vision
                  </a>
                </li>
                <li>
                  <a
                    href={whatsappInquiryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-100/75 hover:text-emerald-300 transition-colors"
                  >
                    WhatsApp Order Desk
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display font-bold text-sm text-white mb-3">Store &amp; Helpline</h3>
              <ul className="space-y-2 text-xs text-emerald-100/75">
                <li className="tabular-nums">Timings: 8:00 AM – 10:00 PM (All Days)</li>
                <li className="tabular-nums">
                  Helpline:{' '}
                  <a href="tel:+919876543210" className="text-white hover:underline">
                    +91 98765 43210
                  </a>
                </li>
                <li>Location: {selectedDistrict.storeTitle}</li>
                <li>Free delivery on orders ₹499 &amp; above</li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-emerald-100/55">
            <p>© {new Date().getFullYear()} Atmanirbhar Shopping Mart. All rights reserved.</p>
            <p>Har Zile Ka Apna Store</p>
          </div>
        </div>
      </footer>

      {/* Mobile Floating Cart Summary Bar (only shown when cart has items & drawer is closed) */}
      {totalItems > 0 && !isCartOpen && (
        <div className="sm:hidden fixed bottom-3 inset-x-3 z-30">
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="w-full h-13 px-4 rounded-xl bg-[#047857] text-white shadow-[0_12px_30px_-8px_rgba(4,120,87,0.55)] flex items-center justify-between cursor-pointer"
          >
            <div className="text-left leading-tight">
              <span className="block text-[11px] font-medium text-emerald-100 tabular-nums">
                {totalItems} {totalItems === 1 ? 'item' : 'items'} in cart
              </span>
              <span className="block font-display font-bold text-sm tabular-nums">
                {formatINR(grandTotal)}
                {totalSavings > 0 && (
                  <span className="ml-2 text-[11px] font-normal text-emerald-100">
                    Saved {formatINR(totalSavings)}
                  </span>
                )}
              </span>
            </div>
            <span className="flex items-center gap-1.5 text-xs font-bold">
              View Cart
              <ArrowRight className="w-4 h-4" />
            </span>
          </button>
        </div>
      )}

      {/* Floating Green WhatsApp Help/Order Button */}
      {!isCartOpen && (
        <a
          href={whatsappInquiryUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Atmanirbhar Mart on WhatsApp"
          className={`fixed right-3.5 sm:right-6 z-40 h-12 sm:h-13 px-4 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white font-display font-bold text-xs sm:text-sm flex items-center gap-2 shadow-[0_10px_28px_-6px_rgba(22,163,74,0.65)] transition-all hover:-translate-y-0.5 ${
            totalItems > 0 ? 'bottom-[74px] sm:bottom-6' : 'bottom-4 sm:bottom-6'
          }`}
        >
          <MessageCircle className="w-5 h-5 shrink-0" strokeWidth={2.2} />
          <span className="whitespace-nowrap">WhatsApp</span>
        </a>
      )}

      {/* Subtle Add-to-Cart Toast */}
      {toastMessage && !isCartOpen && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-5 z-30 hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#102218] text-white text-xs font-semibold shadow-lg"
        >
          <Check className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Slide-Over Cart & Direct WhatsApp Checkout Drawer */}
      <div
        className={`fixed inset-0 z-50 transition-opacity duration-200 ${
          isCartOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!isCartOpen}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-[#0A1810]/55 backdrop-blur-[2px]"
          onClick={() => setIsCartOpen(false)}
        />

        {/* Drawer Panel */}
        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Shopping Cart and WhatsApp Checkout"
          className={`absolute top-0 right-0 h-full w-full max-w-[440px] bg-white shadow-2xl flex flex-col transform transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            isCartOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {/* Drawer Header */}
          <div className="px-5 py-4 border-b border-[#E2E8E3] flex items-center justify-between shrink-0">
            <div>
              <h2 className="font-display font-extrabold text-lg text-[#102218] flex items-center gap-2">
                <span>Your Grocery Cart</span>
                <span className="text-xs font-semibold text-[#5A6E62] tabular-nums">
                  ({totalItems})
                </span>
              </h2>
              {totalSavings > 0 && (
                <p className="text-xs font-semibold text-[#047857] tabular-nums">
                  Total MRP savings: {formatINR(totalSavings)}
                </p>
              )}
            </div>

            <div className="flex items-center gap-1">
              {cartItems.length > 0 && (
                <button
                  type="button"
                  onClick={clearCart}
                  className="px-2.5 py-1.5 rounded-lg text-xs font-medium text-[#6A7B71] hover:text-red-700 hover:bg-red-50 transition-colors cursor-pointer"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                aria-label="Close cart"
                className="w-9 h-9 rounded-lg flex items-center justify-center text-[#3D5245] hover:bg-[#F1F5F2] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Drawer Body */}
          {cartItems.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
              <div className="w-16 h-16 rounded-2xl bg-[#EEF4F0] text-[#047857] flex items-center justify-center mb-4">
                <ShoppingBag className="w-8 h-8" strokeWidth={1.6} />
              </div>
              <h3 className="font-display font-bold text-lg text-[#102218]">
                Your cart is empty
              </h3>
              <p className="mt-1.5 text-sm text-[#54685C] max-w-xs">
                Add fresh atta, basmati rice, pure ghee, tea, or daily care items to place your
                WhatsApp order.
              </p>
              <button
                type="button"
                onClick={() => {
                  setIsCartOpen(false);
                  scrollToCatalog();
                }}
                className="mt-6 h-11 px-6 rounded-xl bg-[#047857] hover:bg-[#065F46] text-white text-sm font-semibold cursor-pointer"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
                {/* Free Delivery Progress */}
                <div className="rounded-xl bg-[#F4F8F5] border border-[#DFEAE2] p-3.5">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    {amountToFreeDelivery > 0 ? (
                      <span className="text-[#264030]">
                        Add{' '}
                        <span className="text-[#047857] tabular-nums">
                          {formatINR(amountToFreeDelivery)}
                        </span>{' '}
                        more for Free Delivery
                      </span>
                    ) : (
                      <span className="text-[#047857] flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5" strokeWidth={2.6} />
                        Free Same-Day Home Delivery Unlocked
                      </span>
                    )}
                    <span className="text-[#5E7266] tabular-nums">₹499</span>
                  </div>
                  <div className="mt-2 h-1.5 w-full rounded-full bg-[#DCE6DF] overflow-hidden">
                    <div
                      className="h-full bg-[#047857] transition-all duration-300"
                      style={{ width: `${freeDeliveryProgress}%` }}
                    />
                  </div>
                </div>

                {/* Item List */}
                <ul className="divide-y divide-[#EDF1EE]">
                  {cartItems.map(({ product, quantity, lineTotal, lineMrp }) => (
                    <li key={product.id} className="py-3.5 flex gap-3.5 items-center">
                      <div className="w-16 h-14 rounded-lg overflow-hidden bg-[#EEF1EE] border border-[#E2E8E3] shrink-0">
                        <ProductMedia product={product} />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-display font-bold text-[13px] leading-snug text-[#102218] truncate">
                            {product.name}
                          </h3>
                          <button
                            type="button"
                            onClick={() => removeFromCart(product.id)}
                            aria-label={`Remove ${product.name}`}
                            className="text-[#819187] hover:text-red-600 p-0.5 transition-colors cursor-pointer shrink-0"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <p className="text-[11px] text-[#5E7266] tabular-nums">
                          {product.unit} · {formatINR(product.price)} each
                        </p>

                        <div className="mt-2 flex items-center justify-between gap-2">
                          <div className="h-7 rounded-md bg-[#F2F6F3] border border-[#D4DFD7] flex items-center">
                            <button
                              type="button"
                              onClick={() => updateQty(product.id, -1)}
                              aria-label={`Decrease quantity of ${product.name}`}
                              className="w-7 h-full flex items-center justify-center text-[#047857] hover:bg-[#E2EFE8] cursor-pointer"
                            >
                              <Minus className="w-3 h-3" strokeWidth={2.5} />
                            </button>
                            <span className="min-w-[24px] text-center text-xs font-bold text-[#102218] tabular-nums">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQty(product.id, 1)}
                              aria-label={`Increase quantity of ${product.name}`}
                              className="w-7 h-full flex items-center justify-center text-[#047857] hover:bg-[#E2EFE8] cursor-pointer"
                            >
                              <Plus className="w-3 h-3" strokeWidth={2.5} />
                            </button>
                          </div>

                          <div className="text-right tabular-nums">
                            <span className="font-display font-bold text-sm text-[#102218]">
                              {formatINR(lineTotal)}
                            </span>
                            {lineMrp > lineTotal && (
                              <span className="ml-1.5 text-[11px] text-[#7A8A80] line-through">
                                {formatINR(lineMrp)}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>

                {/* Bill Details */}
                <div className="rounded-xl bg-[#F8FAF8] border border-[#E4EBE6] p-4 space-y-2 text-xs">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-display font-bold text-[13px] text-[#102218]">
                      Itemized Bill Summary
                    </h3>
                    {deliveryFee === 0 && (
                      <span className="px-2 py-0.5 rounded bg-[#DCFCE7] text-[#166534] text-[10px] font-bold">
                        Free Delivery
                      </span>
                    )}
                  </div>
                  <div className="flex justify-between text-[#4A5E52]">
                    <span>Subtotal (MRP {formatINR(mrpTotal)})</span>
                    <span className="font-semibold text-[#102218] tabular-nums">
                      {formatINR(subtotal)}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#047857] font-medium">
                    <span>Your Discount Savings</span>
                    <span className="tabular-nums">− {formatINR(totalSavings)}</span>
                  </div>
                  <div className="flex justify-between text-[#4A5E52]">
                    <span>Delivery Charge (₹499+ Free)</span>
                    <span
                      className={`font-semibold tabular-nums ${
                        deliveryFee === 0 ? 'text-[#047857]' : 'text-[#102218]'
                      }`}
                    >
                      {deliveryFee === 0 ? 'FREE' : formatINR(deliveryFee)}
                    </span>
                  </div>
                  <div className="pt-2.5 mt-2 border-t border-[#DCE4DE] flex justify-between items-baseline">
                    <span className="font-display font-extrabold text-sm text-[#102218]">
                      Total Payable
                    </span>
                    <span className="font-display font-extrabold text-lg text-[#102218] tabular-nums">
                      {formatINR(grandTotal)}
                    </span>
                  </div>
                </div>

                {/* Delivery Address & Contact Details */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display font-bold text-[13px] text-[#102218]">
                      Delivery Details
                    </h3>
                    <button
                      type="button"
                      onClick={openLocationModal}
                      className="text-[11px] font-bold text-[#047857] hover:underline flex items-center gap-1 cursor-pointer whitespace-nowrap"
                    >
                      <Pencil className="w-3 h-3" strokeWidth={2.4} />
                      <span>Change Location</span>
                    </button>
                  </div>

                  {savedProfile && (
                    <div className="px-3 py-2 rounded-lg bg-[#ECFDF5] border border-[#BBF7D0] text-[11px] text-[#065F46] flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 shrink-0" strokeWidth={2.5} />
                      <span className="truncate">
                        Auto-filled from your saved profile ({selectedDistrict.name})
                      </span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="customer-name"
                        className="block text-[11px] font-semibold text-[#4D6155] mb-1"
                      >
                        Full Name
                      </label>
                      <input
                        id="customer-name"
                        type="text"
                        autoComplete="name"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="e.g. Rajesh Verma"
                        className="w-full h-9 px-3 rounded-lg border border-[#D4DFD7] text-xs text-[#102218] placeholder:text-[#86978D] focus:outline-none focus:border-[#047857]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="customer-phone"
                        className="block text-[11px] font-semibold text-[#4D6155] mb-1"
                      >
                        Mobile Number
                      </label>
                      <input
                        id="customer-phone"
                        type="tel"
                        autoComplete="tel"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="10-digit number"
                        className="w-full h-9 px-3 rounded-lg border border-[#D4DFD7] text-xs text-[#102218] placeholder:text-[#86978D] focus:outline-none focus:border-[#047857] tabular-nums"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="customer-email"
                        className="block text-[11px] font-semibold text-[#4D6155] mb-1"
                      >
                        Email ID
                      </label>
                      <input
                        id="customer-email"
                        type="email"
                        autoComplete="email"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full h-9 px-3 rounded-lg border border-[#D4DFD7] text-xs text-[#102218] placeholder:text-[#86978D] focus:outline-none focus:border-[#047857]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="checkout-district"
                        className="block text-[11px] font-semibold text-[#4D6155] mb-1"
                      >
                        District
                      </label>
                      <select
                        id="checkout-district"
                        value={selectedDistrictId}
                        onChange={(e) => handleDistrictChange(e.target.value)}
                        className="w-full h-9 px-2.5 rounded-lg border border-[#D4DFD7] bg-white text-xs font-semibold text-emerald-950 focus:outline-none focus:border-[#047857] cursor-pointer"
                      >
                        {DISTRICT_STORES.map((district) => (
                          <option
                            key={district.id}
                            value={district.id}
                            className="bg-white text-emerald-950"
                            style={{ backgroundColor: '#ffffff', color: '#064e3b' }}
                          >
                            {district.name} ({district.pincode})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="delivery-address"
                      className="block text-[11px] font-semibold text-[#4D6155] mb-1"
                    >
                      Complete Delivery Address / Landmark
                    </label>
                    <textarea
                      id="delivery-address"
                      rows={2}
                      autoComplete="street-address"
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                      placeholder="House / Flat No., Mohalla / Colony, Nearby Landmark, Pincode"
                      className="w-full p-2.5 rounded-lg border border-[#D4DFD7] text-xs text-[#102218] placeholder:text-[#86978D] focus:outline-none focus:border-[#047857] resize-none"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={handleSaveCheckoutAddress}
                    className="w-full h-9 rounded-lg border border-[#047857] bg-[#F2FBF7] hover:bg-[#E1F5EC] text-[#065F46] text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    {justSavedAddress ? (
                      <>
                        <Check className="w-3.5 h-3.5" strokeWidth={2.6} />
                        <span>Address Saved for Next Visit</span>
                      </>
                    ) : (
                      <span>Save Address</span>
                    )}
                  </button>

                  <div>
                    <span className="block text-[11px] font-semibold text-[#4D6155] mb-1.5">
                      Payment Mode
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {(['Cash on Delivery', 'UPI on Delivery'] as PaymentMode[]).map((mode) => (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setPaymentMode(mode)}
                          className={`h-9 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                            paymentMode === mode
                              ? 'bg-[#ECFDF5] border-[#047857] text-[#065F46]'
                              : 'bg-white border-[#D4DFD7] text-[#4A5E52] hover:border-[#9EB5A6]'
                          }`}
                        >
                          {mode}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Expandable WhatsApp Bill Preview */}
                <div>
                  <button
                    type="button"
                    onClick={() => setShowBillPreview((prev) => !prev)}
                    className="text-xs font-semibold text-[#047857] hover:underline cursor-pointer"
                  >
                    {showBillPreview ? 'Hide WhatsApp bill preview' : 'Preview formatted WhatsApp bill'}
                  </button>
                  {showBillPreview && (
                    <pre className="mt-2 p-3 rounded-lg bg-[#102218] text-emerald-50 text-[11px] leading-relaxed whitespace-pre-wrap font-mono overflow-x-auto">
                      {whatsappMessage}
                    </pre>
                  )}
                </div>
              </div>

              {/* Sticky Drawer Checkout Footer */}
              <div className="p-4 sm:p-5 border-t border-[#E2E8E3] bg-white space-y-2.5 shrink-0">
                <a
                  href={whatsappCheckoutUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    persistCustomerProfile(
                      {
                        name: customerName,
                        phone: customerPhone,
                        email: customerEmail,
                        districtId: selectedDistrictId,
                        address: deliveryAddress,
                      },
                      true
                    );
                  }}
                  className="w-full h-12 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white font-display font-bold text-sm flex items-center justify-center gap-2 transition-colors shadow-[0_6px_18px_-6px_rgba(22,163,74,0.5)]"
                >
                  <MessageCircle className="w-5 h-5" strokeWidth={2.2} />
                  <span>Send Order on WhatsApp · {formatINR(grandTotal)}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyBill}
                  className="w-full h-9 rounded-lg border border-[#D4DFD7] hover:bg-[#F4F7F4] text-[#294032] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  {copiedBill ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#047857]" />
                      <span>Bill Copied — Ready to Paste in WhatsApp</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Itemized Bill Text</span>
                    </>
                  )}
                </button>
              </div>
            </>
          )}
        </aside>
      </div>

      {/* One-Click "Change Location" Customer Profile Modal */}
      {isLocationModalOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Update saved delivery profile and location"
        >
          <div
            className="absolute inset-0 bg-[#0A1810]/60 backdrop-blur-[2px]"
            onClick={() => setIsLocationModalOpen(false)}
          />
          <div className="relative w-full max-w-md bg-white rounded-2xl border border-[#DCE4DE] shadow-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-[#E2E8E3] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-[#ECFDF5] text-[#047857] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" strokeWidth={2.2} />
                </div>
                <div>
                  <h2 className="font-display font-extrabold text-base text-[#102218]">
                    Delivery Location &amp; Profile
                  </h2>
                  <p className="text-[11px] text-[#5A6E62]">
                    Saved securely on this device for repeat orders
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsLocationModalOpen(false)}
                aria-label="Close location modal"
                className="w-8 h-8 rounded-lg flex items-center justify-center text-[#4A5E52] hover:bg-[#F1F5F2] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleModalSaveLocation} className="p-5 space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="modal-name"
                    className="block text-[11px] font-semibold text-[#4D6155] mb-1"
                  >
                    Full Name
                  </label>
                  <input
                    id="modal-name"
                    type="text"
                    autoComplete="name"
                    value={draftName}
                    onChange={(e) => setDraftName(e.target.value)}
                    placeholder="e.g. Rajesh Verma"
                    className="w-full h-10 px-3 rounded-lg border border-[#D4DFD7] text-xs text-[#102218] placeholder:text-[#86978D] focus:outline-none focus:border-[#047857]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="modal-phone"
                    className="block text-[11px] font-semibold text-[#4D6155] mb-1"
                  >
                    Mobile Number
                  </label>
                  <input
                    id="modal-phone"
                    type="tel"
                    autoComplete="tel"
                    value={draftPhone}
                    onChange={(e) => setDraftPhone(e.target.value)}
                    placeholder="10-digit number"
                    className="w-full h-10 px-3 rounded-lg border border-[#D4DFD7] text-xs text-[#102218] placeholder:text-[#86978D] focus:outline-none focus:border-[#047857] tabular-nums"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="modal-email"
                    className="block text-[11px] font-semibold text-[#4D6155] mb-1"
                  >
                    Email ID
                  </label>
                  <input
                    id="modal-email"
                    type="email"
                    autoComplete="email"
                    value={draftEmail}
                    onChange={(e) => setDraftEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full h-10 px-3 rounded-lg border border-[#D4DFD7] text-xs text-[#102218] placeholder:text-[#86978D] focus:outline-none focus:border-[#047857]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="modal-district"
                    className="block text-[11px] font-semibold text-[#4D6155] mb-1"
                  >
                    District
                  </label>
                  <select
                    id="modal-district"
                    value={draftDistrictId}
                    onChange={(e) => setDraftDistrictId(e.target.value)}
                    className="w-full h-10 px-2.5 rounded-lg border border-[#D4DFD7] bg-white text-xs font-semibold text-emerald-950 focus:outline-none focus:border-[#047857] cursor-pointer"
                  >
                    {DISTRICT_STORES.map((district) => (
                      <option
                        key={district.id}
                        value={district.id}
                        className="bg-white text-emerald-950"
                        style={{ backgroundColor: '#ffffff', color: '#064e3b' }}
                      >
                        {district.name} ({district.pincode})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="modal-address"
                  className="block text-[11px] font-semibold text-[#4D6155] mb-1"
                >
                  Complete Delivery Address / Landmark
                </label>
                <textarea
                  id="modal-address"
                  rows={3}
                  autoComplete="street-address"
                  value={draftAddress}
                  onChange={(e) => setDraftAddress(e.target.value)}
                  placeholder="House / Flat No., Mohalla / Colony, Nearby Landmark, Pincode"
                  className="w-full p-2.5 rounded-lg border border-[#D4DFD7] text-xs text-[#102218] placeholder:text-[#86978D] focus:outline-none focus:border-[#047857] resize-none"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
                <button
                  type="submit"
                  className="flex-1 h-11 px-4 rounded-xl bg-[#047857] hover:bg-[#065F46] text-white font-display font-bold text-sm transition-colors cursor-pointer"
                >
                  Save Details
                </button>
                <button
                  type="button"
                  onClick={() => setIsLocationModalOpen(false)}
                  className="h-11 px-4 rounded-xl border border-[#D4DFD7] hover:bg-[#F4F7F4] text-[#294032] font-semibold text-sm transition-colors cursor-pointer"
                >
                  Cancel
                </button>
              </div>

              {savedProfile && (
                <div className="pt-2 border-t border-[#EDF1EE] flex items-center justify-between">
                  <span className="text-[11px] text-[#65776C]">
                    Need to remove your saved details?
                  </span>
                  <button
                    type="button"
                    onClick={handleClearSavedProfile}
                    className="text-[11px] font-bold text-red-700 hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Clear Saved Data</span>
                  </button>
                </div>
              )}
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
