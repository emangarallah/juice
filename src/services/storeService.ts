import {
  Product,
  Category,
  CartItem,
  Order,
  Branch,
  Coupon,
  CustomerUser,
  StoreSettings,
  OrderStatus,
  CustomMixIngredient,
  AddOnOption,
  ProductSize
} from '../types';

export const ASSET_IMAGES = {
  hero: '/src/assets/images/hero_juice_splash_1797761120709.jpg',
  orange: '/src/assets/images/product_fresh_orange_1797761122096.jpg',
  mangoCocktail: '/src/assets/images/product_mango_cocktail_1797761122153.jpg',
  berrySmoothie: '/src/assets/images/product_berry_smoothie_1797761122045.jpg',
  fruitSalad: '/src/assets/images/product_fruit_salad_box_1797761123269.jpg',
};

const DEFAULT_SIZES: ProductSize[] = [
  { id: 'S', nameAr: 'صغير', nameEn: 'Small', volume: '330 ml', priceDiff: 0 },
  { id: 'M', nameAr: 'وسط', nameEn: 'Medium', volume: '500 ml', priceDiff: 5 },
  { id: 'L', nameAr: 'كبير', nameEn: 'Large', volume: '750 ml', priceDiff: 9 }
];

export const AVAILABLE_ADDONS: AddOnOption[] = [
  { id: 'honey', nameAr: 'عسل جبلي طبيعي', nameEn: 'Pure Mountain Honey', price: 4, calories: 45 },
  { id: 'icecream', nameAr: 'آيس كريم فانيليا', nameEn: 'Vanilla Ice Cream Scoop', price: 6, calories: 120 },
  { id: 'nuts', nameAr: 'فستق حلبي ومكسرات', nameEn: 'Pistachios & Mixed Nuts', price: 5, calories: 85 },
  { id: 'chia', nameAr: 'بذور الشيا العضوية', nameEn: 'Organic Chia Seeds', price: 3, calories: 30 },
  { id: 'boba', nameAr: 'كرات البوبا اللذيذة', nameEn: 'Chewy Boba Pearls', price: 5, calories: 75 },
  { id: 'protein', nameAr: 'جرعة واي بروتين (20g)', nameEn: 'Whey Protein Scoop (20g)', price: 8, calories: 110 }
];

export const COFFEE_SIZES: ProductSize[] = [
  { id: 'S', nameAr: 'صغير', nameEn: 'Small', volume: '240 ml / 8 oz', priceDiff: 0 },
  { id: 'M', nameAr: 'وسط', nameEn: 'Medium', volume: '355 ml / 12 oz', priceDiff: 5 },
  { id: 'L', nameAr: 'كبير', nameEn: 'Large', volume: '475 ml / 16 oz', priceDiff: 9 }
];

export const COFFEE_ADDONS: AddOnOption[] = [
  { id: 'coffee-extra-shot', nameAr: 'شوت إسبريسو إضافي', nameEn: 'Extra Espresso Shot', price: 6, calories: 5 },
  { id: 'coffee-vanilla', nameAr: 'سيروب فانيليا', nameEn: 'Vanilla Syrup', price: 3, calories: 35 },
  { id: 'coffee-caramel', nameAr: 'سيروب كراميل', nameEn: 'Caramel Syrup', price: 3, calories: 40 },
  { id: 'coffee-hazelnut', nameAr: 'سيروب بندق', nameEn: 'Hazelnut Syrup', price: 3, calories: 40 },
  { id: 'coffee-oat-milk', nameAr: 'حليب الشوفان', nameEn: 'Oat Milk', price: 5, calories: 45 },
  { id: 'coffee-whipped-cream', nameAr: 'كريمة مخفوقة', nameEn: 'Whipped Cream', price: 4, calories: 70 }
];

export const MIX_BASE_INGREDIENTS: CustomMixIngredient[] = [
  { id: 'base-orange', nameAr: 'برتقال طبيعي معصور', nameEn: 'Fresh Squeezed Orange', color: '#ea580c', extraPrice: 0, category: 'base', icon: '🍊' },
  { id: 'base-mango', nameAr: 'مانجو فرغلي كريمي', nameEn: 'Creamy Mango Puree', color: '#eab308', extraPrice: 2, category: 'base', icon: '🥭' },
  { id: 'base-strawberry', nameAr: 'فراولة طازجة نقية', nameEn: 'Pure Fresh Strawberry', color: '#e11d48', extraPrice: 2, category: 'base', icon: '🍓' },
  { id: 'base-pomegranate', nameAr: 'رمان يمني فاخر', nameEn: 'Luxury Pomegranate', color: '#9f1239', extraPrice: 4, category: 'base', icon: '🫐' },
  { id: 'base-pineapple', nameAr: 'أناناس استوائي بارد', nameEn: 'Tropical Pineapple', color: '#facc15', extraPrice: 2, category: 'base', icon: '🍍' },
  { id: 'base-avocado', nameAr: 'أفوكادو صحي غني', nameEn: 'Rich Fresh Avocado', color: '#65a30d', extraPrice: 4, category: 'base', icon: '🥑' },
  { id: 'base-banana', nameAr: 'موز وحليب نقي', nameEn: 'Banana & Fresh Milk', color: '#fef08a', extraPrice: 1, category: 'base', icon: '🍌' },
  { id: 'base-watermelon', nameAr: 'بطيخ صيفي منعش', nameEn: 'Crisp Summer Watermelon', color: '#f43f5e', extraPrice: 0, category: 'base', icon: '🍉' }
];

export const MIX_FRUIT_INGREDIENTS: CustomMixIngredient[] = [
  { id: 'fruit-kiwi', nameAr: 'قطع كيوي ذهبي', nameEn: 'Golden Kiwi Chunks', color: '#84cc16', extraPrice: 3, category: 'fruit', icon: '🥝' },
  { id: 'fruit-blueberry', nameAr: 'توت أزرق بري', nameEn: 'Wild Blueberries', color: '#4338ca', extraPrice: 4, category: 'fruit', icon: '🫐' },
  { id: 'fruit-peach', nameAr: 'خوخ صيفي حلو', nameEn: 'Sweet Summer Peach', color: '#fb923c', extraPrice: 3, category: 'fruit', icon: '🍑' },
  { id: 'fruit-passion', nameAr: 'باشن فروت مركز', nameEn: 'Exotic Passionfruit', color: '#ea580c', extraPrice: 4, category: 'fruit', icon: '🍈' },
  { id: 'fruit-mint', nameAr: 'أوراق نعناع فريش', nameEn: 'Fresh Mint Leaves', color: '#16a34a', extraPrice: 1, category: 'fruit', icon: '🌿' },
  { id: 'fruit-ginger', nameAr: 'لمسة زنجبيل حار', nameEn: 'Spicy Fresh Ginger', color: '#d97706', extraPrice: 2, category: 'fruit', icon: '🫚' },
  { id: 'fruit-apple', nameAr: 'تفاح أخضر كرانشي', nameEn: 'Crisp Green Apple', color: '#a3e635', extraPrice: 2, category: 'fruit', icon: '🍏' },
  { id: 'fruit-coconut', nameAr: 'حليب جوز الهند الناعم', nameEn: 'Smooth Coconut Milk', color: '#f8fafc', extraPrice: 3, category: 'fruit', icon: '🥥' }
];

export const INITIAL_CATEGORIES: Category[] = [
  {
    id: 'fresh-juice',
    nameAr: 'العصائر الطازجة',
    nameEn: 'Fresh Juices',
    descriptionAr: 'معصورة يومياً على البارد من أجود أنواع الفواكه الطبيعية 100%',
    descriptionEn: 'Daily cold-pressed 100% natural pure fruit juices',
    iconName: 'Citrus',
    order: 1
  },
  {
    id: 'cocktails',
    nameAr: 'الكوكتيلات',
    nameEn: 'Signature Cocktails',
    descriptionAr: 'خلطات خاصة مبتكرة بطبقات متناسقة من ألذ الفواكه الاستوائية',
    descriptionEn: 'Layered signature cocktails crafted with exotic fresh fruits',
    iconName: 'GlassWater',
    order: 2
  },
  {
    id: 'coffee',
    nameAr: 'القهوة المختصة',
    nameEn: 'Specialty Coffee',
    descriptionAr: 'قهوة محضرة طازجاً مع خيارات ساخنة وباردة وإضافات حسب ذوقك',
    descriptionEn: 'Freshly prepared hot and iced coffee with customizable add-ons',
    iconName: 'Coffee',
    order: 3
  },
  {
    id: 'smoothies',
    nameAr: 'السموذي',
    nameEn: 'Rich Smoothies',
    descriptionAr: 'مشروبات كثيفة مثلجة تجمع بين الفواكه والمكونات الصحية المنعشة',
    descriptionEn: 'Thick, frosty smoothies packed with pure fruit nutrients',
    iconName: 'Sparkles',
    order: 3
  },
  {
    id: 'milkshakes',
    nameAr: 'الميلك شيك',
    nameEn: 'Milkshakes',
    descriptionAr: 'شيك كريمي غني بألذ نكهات الآيس كريم واللوتس والشوكولاتة الفاخرة',
    descriptionEn: 'Creamy milkshakes with premium ice cream and gourmet toppings',
    iconName: 'CupSoda',
    order: 4
  },
  {
    id: 'natural-pure',
    nameAr: 'العصائر الطبيعية',
    nameEn: 'Pure Detox',
    descriptionAr: 'مستخلصات نباتية وفواكه 100% نقية بدون أي إضافات',
    descriptionEn: 'Cold-pressed single origins with zero added sugars',
    iconName: 'Leaf',
    order: 5
  },
  {
    id: 'custom-mix',
    nameAr: 'خلطتك الخاصة',
    nameEn: 'Custom Mix Studio',
    descriptionAr: 'اصنع عصيرك بنفسك مع خيارات لا نهائية من القواعد والفواكه والإضافات',
    descriptionEn: 'Build your personalized juice cup step-by-step in real-time',
    iconName: 'Wand2',
    order: 6
  },
  {
    id: 'fruit-salads',
    nameAr: 'سلطات الفواكه',
    nameEn: 'Fruit Salads',
    descriptionAr: 'أطباق ملونة من مكعبات الفواكه الموسمية مع العسل والمكسرات',
    descriptionEn: 'Artisanal bowls loaded with seasonal fresh fruits and honey',
    iconName: 'Apple',
    order: 7
  },
  {
    id: 'fruit-boxes',
    nameAr: 'بوكسات العصير',
    nameEn: 'Juice Boxes',
    descriptionAr: 'بوكسات أنيقة مثالية للجمعات والمناسبات ودوام العمل',
    descriptionEn: 'Multi-bottle party and office boxes for shared moments',
    iconName: 'Package',
    order: 8
  },
  {
    id: 'special-offers',
    nameAr: 'العروض الخاصة',
    nameEn: 'Special Offers',
    descriptionAr: 'توفير استثنائي على باقات العصائر الأكثر طلباً وأسعار حصرية',
    descriptionEn: 'Limited time combo deals and seasonal promotional packages',
    iconName: 'Flame',
    order: 9
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-orange-fresh',
    nameAr: 'عصير برتقال طازج 100%',
    nameEn: '100% Fresh Squeezed Orange',
    descriptionAr: 'برتقال فالنسيا معصور على البارد عند الطلب بدون إضافة قطرة ماء أو سكر.',
    descriptionEn: 'Cold-pressed Valencia oranges prepared to order with zero added sugar or water.',
    categoryId: 'fresh-juice',
    basePrice: 16,
    image: ASSET_IMAGES.orange,
    rating: 4.9,
    reviewsCount: 184,
    calories: 140,
    isBestSeller: true,
    isFeatured: true,
    inStock: true,
    sizes: DEFAULT_SIZES,
    availableAddOns: AVAILABLE_ADDONS,
    allowedSugarLevels: ['0%', '25%', '50%', '100%'],
    allowedIceLevels: ['none', 'light', 'normal']
  },
  {
    id: 'prod-cocktail-signature',
    nameAr: 'كوكتيل عصير تايم الملكي',
    nameEn: 'Juice Time Signature Royal Cocktail',
    descriptionAr: 'طبقات بديعة من المانجو الكثيف، الفراولة البلدي، قطع الأناناس ولمسة من الآيس كريم الفاخر.',
    descriptionEn: 'Exquisite layered blend of thick mango puree, fresh strawberries, pineapple and a touch of gourmet ice cream.',
    categoryId: 'cocktails',
    basePrice: 24,
    image: ASSET_IMAGES.mangoCocktail,
    rating: 4.95,
    reviewsCount: 320,
    calories: 260,
    isBestSeller: true,
    isFeatured: true,
    inStock: true,
    sizes: DEFAULT_SIZES,
    availableAddOns: AVAILABLE_ADDONS,
    allowedSugarLevels: ['0%', '25%', '50%', '100%'],
    allowedIceLevels: ['none', 'light', 'normal']
  },
  {
    id: 'prod-berry-smoothie',
    nameAr: 'سموذي التوت المشكل الفاخر',
    nameEn: 'Wild Forest Berry Blast Smoothie',
    descriptionAr: 'مزيج منعش من التوت الأزرق، التوت الأسود، الفراولة وبذور الشيا لمذاق غني ومغذي.',
    descriptionEn: 'Vibrant chilled blend of wild blueberries, blackberries, fresh strawberries and organic chia seeds.',
    categoryId: 'smoothies',
    basePrice: 26,
    image: ASSET_IMAGES.berrySmoothie,
    rating: 4.88,
    reviewsCount: 142,
    calories: 210,
    isNew: true,
    isFeatured: true,
    inStock: true,
    sizes: DEFAULT_SIZES,
    availableAddOns: AVAILABLE_ADDONS,
    allowedSugarLevels: ['0%', '25%', '50%', '100%'],
    allowedIceLevels: ['none', 'light', 'normal']
  },
  {
    id: 'prod-fruit-salad-royal',
    nameAr: 'سلطة فواكه رويال مع العسل والمكسرات',
    nameEn: 'Royal Fruit Salad Bowl with Honey & Nuts',
    descriptionAr: 'تشكيلة فاخرة من الكيوي الذهبي، حب الرمان، الفراولة، المانجو والأناناس مع العسل الجبلي والفستق الحلبي.',
    descriptionEn: 'Generous bowl of diced golden kiwi, ruby pomegranate seeds, mango cubes and berries topped with pure honey & pistachios.',
    categoryId: 'fruit-salads',
    basePrice: 28,
    image: ASSET_IMAGES.fruitSalad,
    rating: 4.92,
    reviewsCount: 96,
    calories: 290,
    isBestSeller: true,
    isFeatured: true,
    inStock: true,
    sizes: [
      { id: 'S', nameAr: 'وسط', nameEn: 'Regular', volume: '400 g', priceDiff: 0 },
      { id: 'L', nameAr: 'كبير فاخر', nameEn: 'Large Premium', volume: '700 g', priceDiff: 10 }
    ],
    availableAddOns: AVAILABLE_ADDONS,
    allowedSugarLevels: ['0%', '25%', '50%', '100%'],
    allowedIceLevels: ['none']
  },
  {
    id: 'prod-mango-farghali',
    nameAr: 'عصير مانجو فرغلي مصري فريش',
    nameEn: 'Fresh Egyptian Farghali Mango',
    descriptionAr: 'مانجو فرغلي أصلي غني بالقوام الحريري والنكهة الطبيعية الآسرة، معصور بدون ماء إضافي.',
    descriptionEn: 'Pure Egyptian Farghali mango puree celebrated for its velvety mouthfeel and authentic tropical sweet aroma.',
    categoryId: 'fresh-juice',
    basePrice: 19,
    image: ASSET_IMAGES.mangoCocktail,
    rating: 4.9,
    reviewsCount: 215,
    calories: 195,
    isBestSeller: true,
    inStock: true,
    sizes: DEFAULT_SIZES,
    availableAddOns: AVAILABLE_ADDONS,
    allowedSugarLevels: ['0%', '25%', '50%', '100%'],
    allowedIceLevels: ['none', 'light', 'normal']
  },
  {
    id: 'prod-pomegranate-pure',
    nameAr: 'عصير رمان طبيعي 100%',
    nameEn: '100% Pure Ruby Pomegranate',
    descriptionAr: 'رمان يمني فاخر معصور مباشرة بطريقة الضغط البارد للحفاظ على جميع مضادات الأكسدة.',
    descriptionEn: 'Direct-pressed mountain pomegranate bursting with natural antioxidants and tart crisp sweetness.',
    categoryId: 'natural-pure',
    basePrice: 22,
    image: ASSET_IMAGES.hero,
    rating: 4.85,
    reviewsCount: 160,
    calories: 130,
    isNew: false,
    inStock: true,
    sizes: DEFAULT_SIZES,
    availableAddOns: AVAILABLE_ADDONS,
    allowedSugarLevels: ['0%', '25%', '50%', '100%'],
    allowedIceLevels: ['none', 'light', 'normal']
  },
  {
    id: 'prod-milkshake-lotus',
    nameAr: 'ميلك شيك لوتس كرانش',
    nameEn: 'Lotus Biscoff Crunch Milkshake',
    descriptionAr: 'شيك الحليب الدسم مع بسكويت لوتس البلجيكي المقرمش، زبدة اللوتس الغنية وآيس كريم فانيليا إيطالي.',
    descriptionEn: 'Gourmet whole-milk shake blended with crushed Lotus Biscoff biscuits, spiced spread, and Italian vanilla cream.',
    categoryId: 'milkshakes',
    basePrice: 25,
    image: ASSET_IMAGES.mangoCocktail,
    rating: 4.89,
    reviewsCount: 178,
    calories: 420,
    isBestSeller: true,
    inStock: true,
    sizes: DEFAULT_SIZES,
    availableAddOns: AVAILABLE_ADDONS,
    allowedSugarLevels: ['25%', '50%', '100%'],
    allowedIceLevels: ['light', 'normal']
  },
  {
    id: 'prod-milkshake-belgian-choco',
    nameAr: 'ميلك شيك شوكولاتة بلجيكية',
    nameEn: 'Belgian Dark Chocolate Milkshake',
    descriptionAr: 'حليب مثلج ممزوج بصوص الشوكولاتة البلجيكية الداكنة ورشة كاكاو فاخرة مع الكريمة المخفوقة.',
    descriptionEn: 'Rich decadent milkshake prepared with authentic Belgian chocolate ganache, cocoa dust, and whipped cream.',
    categoryId: 'milkshakes',
    basePrice: 25,
    image: ASSET_IMAGES.berrySmoothie,
    rating: 4.87,
    reviewsCount: 130,
    calories: 390,
    inStock: true,
    sizes: DEFAULT_SIZES,
    availableAddOns: AVAILABLE_ADDONS,
    allowedSugarLevels: ['25%', '50%', '100%'],
    allowedIceLevels: ['light', 'normal']
  },
  {
    id: 'prod-avocado-honey-nuts',
    nameAr: 'كوكتيل أفوكادو سوبر باور بالعسل والمكسرات',
    nameEn: 'Avocado Super Power Honey & Nuts',
    descriptionAr: 'أفوكادو هاس طازج ممزوج مع الحليب البارد والعسل الجبلي وغطاء سخي من الفستق واللوز والجرجير.',
    descriptionEn: 'Fresh Hass avocado blended with cold milk, mountain honey, and a generous topping of pistachios & almonds.',
    categoryId: 'cocktails',
    basePrice: 27,
    image: ASSET_IMAGES.hero,
    rating: 4.96,
    reviewsCount: 280,
    calories: 360,
    isBestSeller: true,
    inStock: true,
    sizes: DEFAULT_SIZES,
    availableAddOns: AVAILABLE_ADDONS,
    allowedSugarLevels: ['0%', '25%', '50%', '100%'],
    allowedIceLevels: ['none', 'light', 'normal']
  },
  {
    id: 'prod-box-family-gathering',
    nameAr: 'بوكس الجمعات (6 قوارير عصير 330 مل)',
    nameEn: 'Family Gathering Box (6 x 330ml)',
    descriptionAr: 'بوكس كرتوني معزول حرارياً يحتوي على 6 قوارير من اختيارك مع أكواب وثلج وشفاطات ورقية.',
    descriptionEn: 'Insulated luxury gift box with 6 bottles of assorted juices, crushed ice cups and branded paper straws.',
    categoryId: 'fruit-boxes',
    basePrice: 89,
    image: ASSET_IMAGES.hero,
    rating: 4.98,
    reviewsCount: 94,
    calories: 780,
    isBestSeller: true,
    isFeatured: true,
    inStock: true,
    sizes: [
      { id: 'M', nameAr: 'بوكس 6 قوارير (330 مل)', nameEn: '6 Bottles Box (330ml)', volume: '6 x 330ml', priceDiff: 0 },
      { id: 'L', nameAr: 'بوكس 10 قوارير (330 مل)', nameEn: '10 Bottles Box (330ml)', volume: '10 x 330ml', priceDiff: 45 }
    ],
    availableAddOns: AVAILABLE_ADDONS,
    allowedSugarLevels: ['0%', '25%', '50%', '100%'],
    allowedIceLevels: ['none', 'light']
  },
  {
    id: 'prod-combo-summer-fresh',
    nameAr: 'عرض الصيف المنعش: 2 سموذي + سلطة فواكه',
    nameEn: 'Summer Refresh Combo: 2 Smoothies + Fruit Salad',
    descriptionAr: 'وفر 20% مع باقة التوفير الصيفية: 2 سموذي من اختيارك مع سلطة فواكه وسط.',
    descriptionEn: 'Save 20% with our seasonal duo: choice of 2 smoothies paired with an artisanal fresh fruit salad.',
    categoryId: 'special-offers',
    basePrice: 58,
    image: ASSET_IMAGES.fruitSalad,
    rating: 4.94,
    reviewsCount: 112,
    calories: 620,
    isBestSeller: false,
    isFeatured: true,
    inStock: true,
    sizes: [
      { id: 'M', nameAr: 'باقة الحجم الوسط', nameEn: 'Medium Combo Pack', volume: 'Set', priceDiff: 0 }
    ],
    availableAddOns: AVAILABLE_ADDONS,
    allowedSugarLevels: ['0%', '25%', '50%', '100%'],
    allowedIceLevels: ['light', 'normal']
  },
  {
    id: 'prod-coffee-espresso',
    nameAr: 'إسبريسو',
    nameEn: 'Espresso',
    descriptionAr: 'جرعة قهوة مركزة بطبقة كريما ذهبية ونكهة متوازنة.',
    descriptionEn: 'A concentrated espresso shot with a golden crema and balanced flavor.',
    categoryId: 'coffee',
    basePrice: 10,
    image: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?auto=format&fit=crop&w=900&q=85',
    rating: 4.9,
    reviewsCount: 86,
    calories: 5,
    isBestSeller: true,
    inStock: true,
    sizes: COFFEE_SIZES,
    availableAddOns: COFFEE_ADDONS,
    allowedSugarLevels: ['0%', '25%', '50%', '100%']
  },
  {
    id: 'prod-coffee-americano',
    nameAr: 'أمريكانو',
    nameEn: 'Americano',
    descriptionAr: 'إسبريسو ممزوج بالماء الساخن لقهوة سوداء ناعمة ومتوازنة.',
    descriptionEn: 'Espresso topped with hot water for a smooth, balanced black coffee.',
    categoryId: 'coffee',
    basePrice: 14,
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=900&q=85',
    rating: 4.8,
    reviewsCount: 74,
    calories: 10,
    inStock: true,
    sizes: COFFEE_SIZES,
    availableAddOns: COFFEE_ADDONS,
    allowedSugarLevels: ['0%', '25%', '50%', '100%']
  },
  {
    id: 'prod-coffee-cappuccino',
    nameAr: 'كابتشينو',
    nameEn: 'Cappuccino',
    descriptionAr: 'إسبريسو مع الحليب المبخر ورغوة ناعمة.',
    descriptionEn: 'Espresso with steamed milk and a silky foam finish.',
    categoryId: 'coffee',
    basePrice: 18,
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=900&q=85',
    rating: 4.9,
    reviewsCount: 109,
    inStock: true,
    sizes: COFFEE_SIZES,
    availableAddOns: COFFEE_ADDONS,
    allowedSugarLevels: ['0%', '25%', '50%', '100%']
  },
  {
    id: 'prod-coffee-latte',
    nameAr: 'لاتيه',
    nameEn: 'Caffè Latte',
    descriptionAr: 'إسبريسو مخملي مع الحليب المبخر بطعم غني ومتوازن.',
    descriptionEn: 'Velvety espresso blended with steamed milk for a rich, balanced cup.',
    categoryId: 'coffee',
    basePrice: 19,
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=900&q=85',
    rating: 4.9,
    reviewsCount: 132,
    isBestSeller: true,
    inStock: true,
    sizes: COFFEE_SIZES,
    availableAddOns: COFFEE_ADDONS,
    allowedSugarLevels: ['0%', '25%', '50%', '100%']
  },
  {
    id: 'prod-coffee-spanish-latte',
    nameAr: 'سبانش لاتيه',
    nameEn: 'Spanish Latte',
    descriptionAr: 'لاتيه بلمسة حليب مكثف حلو وقوام كريمي.',
    descriptionEn: 'A creamy latte gently sweetened with condensed milk.',
    categoryId: 'coffee',
    basePrice: 22,
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=85',
    rating: 4.95,
    reviewsCount: 158,
    isNew: true,
    inStock: true,
    sizes: COFFEE_SIZES,
    availableAddOns: COFFEE_ADDONS,
    allowedSugarLevels: ['0%', '25%', '50%', '100%']
  },
  {
    id: 'prod-coffee-iced-mocha',
    nameAr: 'آيس موكا',
    nameEn: 'Iced Mocha',
    descriptionAr: 'قهوة باردة ممزوجة بالشوكولاتة والحليب والثلج.',
    descriptionEn: 'Chilled espresso blended with chocolate, milk and ice.',
    categoryId: 'coffee',
    basePrice: 24,
    image: 'https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=900&q=85',
    rating: 4.9,
    reviewsCount: 91,
    inStock: true,
    sizes: COFFEE_SIZES,
    availableAddOns: COFFEE_ADDONS,
    allowedSugarLevels: ['0%', '25%', '50%', '100%'],
    allowedIceLevels: ['none', 'light', 'normal']
  },
  {
    id: 'prod-coffee-cold-brew',
    nameAr: 'كولد برو',
    nameEn: 'Cold Brew',
    descriptionAr: 'قهوة مستخلصة على البارد لنكهة ناعمة ومنعشة.',
    descriptionEn: 'Slow-steeped cold coffee with a smooth, refreshing finish.',
    categoryId: 'coffee',
    basePrice: 21,
    image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=900&q=85',
    rating: 4.85,
    reviewsCount: 67,
    inStock: true,
    sizes: COFFEE_SIZES,
    availableAddOns: COFFEE_ADDONS,
    allowedSugarLevels: ['0%', '25%', '50%', '100%'],
    allowedIceLevels: ['none', 'light', 'normal']
  }
];

export const INITIAL_BRANCHES: Branch[] = [
  {
    id: 'branch-1',
    nameAr: 'فرع التحلية - الرياض',
    nameEn: 'Tahlia Street - Riyadh',
    cityAr: 'الرياض',
    cityEn: 'Riyadh',
    addressAr: 'طريق الأمير محمد بن عبد العزيز (التحلية)، مقابل سنتريا مول',
    addressEn: 'Prince Mohammed Bin Abdulaziz St, Opp. Centria Mall',
    phone: '+966 11 465 8900',
    workingHoursAr: 'يومياً: 08:00 ص – 02:00 ص',
    workingHoursEn: 'Daily: 08:00 AM – 02:00 AM',
    isOpen: true
  },
  {
    id: 'branch-2',
    nameAr: 'فرع النخيل - الرياض',
    nameEn: 'Al Nakheel - Riyadh',
    cityAr: 'الرياض',
    cityEn: 'Riyadh',
    addressAr: 'طريق الإمام سعود بن عبد العزيز، بجوار النخيل مول',
    addressEn: 'Imam Saud Bin Abdulaziz St, Near Nakheel Mall',
    phone: '+966 11 200 4567',
    workingHoursAr: 'يومياً: 09:00 ص – 01:30 ص',
    workingHoursEn: 'Daily: 09:00 AM – 01:30 AM',
    isOpen: true
  },
  {
    id: 'branch-3',
    nameAr: 'فرع الكورنيش - جدة',
    nameEn: 'Corniche - Jeddah',
    cityAr: 'جدة',
    cityEn: 'Jeddah',
    addressAr: 'طريق الكورنيش الشمالي، حي الشاطئ، ممشى الواجهة البحرية',
    addressEn: 'North Corniche Road, Al Shate’e District, Waterfront',
    phone: '+966 12 607 1122',
    workingHoursAr: 'يومياً: 10:00 ص – 03:00 ص',
    workingHoursEn: 'Daily: 10:00 AM – 03:00 AM',
    isOpen: true
  },
  {
    id: 'branch-4',
    nameAr: 'فرع الشاطئ - الدمام',
    nameEn: 'Al Shatea - Dammam',
    cityAr: 'الدمام',
    cityEn: 'Dammam',
    addressAr: 'شارع الأمير محمد بن فهد، كورنيش الدمام',
    addressEn: 'Prince Mohammed Bin Fahd St, Dammam Corniche',
    phone: '+966 13 833 9988',
    workingHoursAr: 'يومياً: 09:00 ص – 01:00 ص',
    workingHoursEn: 'Daily: 09:00 AM – 01:00 AM',
    isOpen: true
  }
];

export const INITIAL_COUPONS: Coupon[] = [
  {
    code: 'JUICE20',
    discountType: 'percentage',
    value: 20,
    minOrder: 40,
    maxDiscount: 25,
    validUntil: '2027-12-31',
    usageCount: 142,
    isActive: true
  },
  {
    code: 'WELCOME10',
    discountType: 'percentage',
    value: 10,
    minOrder: 20,
    maxDiscount: 15,
    validUntil: '2027-12-31',
    usageCount: 89,
    isActive: true
  },
  {
    code: 'SUMMER',
    discountType: 'fixed',
    value: 15,
    minOrder: 60,
    validUntil: '2027-12-31',
    usageCount: 57,
    isActive: true
  }
];

export const INITIAL_SETTINGS: StoreSettings = {
  storeNameAr: 'عصير تايم',
  storeNameEn: 'JUICE TIME',
  taglineAr: 'انتعاشك يبدأ من هنا!',
  taglineEn: 'Your Refreshment Starts Here!',
  currencyAr: 'ر.س',
  currencyEn: 'SAR',
  deliveryFee: 12,
  freeDeliveryThreshold: 75,
  minOrderAmount: 25,
  whatsappPhone: '+966500123456',
  contactPhone: '920001234',
  email: 'info@juicetime.sa',
  instagram: '@juicetime_sa',
  tiktok: '@juicetime_official',
  primaryColor: '#ea580c',
  accentColor: '#84cc16',
  defaultLanguage: 'ar'
};

export const INITIAL_USER: CustomerUser = {
  id: 'usr-demo-1',
  name: 'أحمد المنصوري',
  phone: '0555123456',
  email: 'ahmed.m@example.com',
  city: 'الرياض',
  district: 'حطين',
  addressDetails: 'شارع الأمير تركي الأول، عمارة 14، شقة 5',
  loyaltyPoints: 340,
  pointsHistory: [
    {
      id: 'pt-1',
      points: 50,
      type: 'earned',
      descriptionAr: 'نقاط مكافأة الترحيب بالتطبيق',
      descriptionEn: 'Welcome signup reward points',
      date: '2026-12-01'
    },
    {
      id: 'pt-2',
      orderId: 'JT-7820',
      points: 120,
      type: 'earned',
      descriptionAr: 'مكافأة طلبية #JT-7820 (120 ر.س)',
      descriptionEn: 'Points from order #JT-7820',
      date: '2026-12-10'
    },
    {
      id: 'pt-3',
      orderId: 'JT-8195',
      points: 170,
      type: 'earned',
      descriptionAr: 'مكافأة طلبية #JT-8195 (170 ر.س)',
      descriptionEn: 'Points from order #JT-8195',
      date: '2026-12-18'
    }
  ],
  favoriteProductIds: ['prod-orange-fresh', 'prod-cocktail-signature', 'prod-berry-smoothie'],
  isAdmin: false
};

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ord-8195',
    orderNumber: 'JT-8195',
    customerId: 'usr-demo-1',
    customerName: 'أحمد المنصوري',
    customerPhone: '0555123456',
    deliveryType: 'delivery',
    city: 'الرياض',
    district: 'حطين',
    addressDetails: 'شارع الأمير تركي الأول، عمارة 14، شقة 5',
    deliveryNotes: 'يرجى الاتصال عند الوصول وترك الطلب عند الباب',
    paymentMethod: 'cash_on_delivery',
    items: [
      {
        id: 'ci-prev-1',
        productId: 'prod-cocktail-signature',
        productNameAr: 'كوكتيل عصير تايم الملكي',
        productNameEn: 'Juice Time Signature Royal Cocktail',
        productImage: ASSET_IMAGES.mangoCocktail,
        size: DEFAULT_SIZES[1], // M
        sugarLevel: '50%',
        iceLevel: 'light',
        selectedAddOns: [AVAILABLE_ADDONS[0]], // Honey
        unitPrice: 33,
        quantity: 2,
        totalPrice: 66
      },
      {
        id: 'ci-prev-2',
        productId: 'prod-berry-smoothie',
        productNameAr: 'سموذي التوت المشكل الفاخر',
        productNameEn: 'Wild Forest Berry Blast Smoothie',
        productImage: ASSET_IMAGES.berrySmoothie,
        size: DEFAULT_SIZES[2], // L
        sugarLevel: '25%',
        iceLevel: 'normal',
        selectedAddOns: [],
        unitPrice: 35,
        quantity: 1,
        totalPrice: 35
      }
    ],
    subtotal: 101,
    discount: 0,
    deliveryFee: 12,
    total: 113,
    status: 'preparing',
    createdAt: new Date(Date.now() - 18 * 60 * 1000).toISOString(),
    estimatedPreparationMinutes: 20,
    statusHistory: [
      { status: 'received', timestamp: new Date(Date.now() - 18 * 60 * 1000).toISOString(), note: 'تم استلام الطلب وتأكيد توفر الفواكه الطازجة' },
      { status: 'confirmed', timestamp: new Date(Date.now() - 14 * 60 * 1000).toISOString(), note: 'تم تأكيد الطلب وإرساله إلى محطة العصائر' },
      { status: 'preparing', timestamp: new Date(Date.now() - 8 * 60 * 1000).toISOString(), note: 'جاري عصر الفواكه ومزج المكونات وتجهيز الأكواب' }
    ]
  },
  {
    id: 'ord-7820',
    orderNumber: 'JT-7820',
    customerId: 'usr-demo-1',
    customerName: 'أحمد المنصوري',
    customerPhone: '0555123456',
    deliveryType: 'pickup',
    branchId: 'branch-1',
    city: 'الرياض',
    district: 'التحلية',
    addressDetails: 'استلام من فرع التحلية',
    paymentMethod: 'pay_at_branch',
    items: [
      {
        id: 'ci-prev-3',
        productId: 'prod-orange-fresh',
        productNameAr: 'عصير برتقال طازج 100%',
        productNameEn: '100% Fresh Squeezed Orange',
        productImage: ASSET_IMAGES.orange,
        size: DEFAULT_SIZES[1],
        sugarLevel: '0%',
        iceLevel: 'none',
        selectedAddOns: [],
        unitPrice: 21,
        quantity: 2,
        totalPrice: 42
      }
    ],
    subtotal: 42,
    discount: 0,
    deliveryFee: 0,
    total: 42,
    status: 'delivered',
    createdAt: '2026-12-10T14:30:00Z',
    estimatedPreparationMinutes: 15,
    statusHistory: [
      { status: 'received', timestamp: '2026-12-10T14:30:00Z' },
      { status: 'confirmed', timestamp: '2026-12-10T14:32:00Z' },
      { status: 'preparing', timestamp: '2026-12-10T14:35:00Z' },
      { status: 'ready', timestamp: '2026-12-10T14:45:00Z' },
      { status: 'delivered', timestamp: '2026-12-10T15:00:00Z', note: 'تم استلام الطلب من الفرع بنجاح' }
    ]
  }
];

class StoreService {
  private getStorageItem<T>(key: string, defaultValue: T): T {
    try {
      const item = localStorage.getItem(`juicetime_${key}`);
      return item ? JSON.parse(item) : defaultValue;
    } catch (e) {
      console.warn(`Error reading localStorage for key ${key}`, e);
      return defaultValue;
    }
  }

  private setStorageItem<T>(key: string, value: T): void {
    try {
      localStorage.setItem(`juicetime_${key}`, JSON.stringify(value));
    } catch (e) {
      console.warn(`Error setting localStorage for key ${key}`, e);
    }
  }

  private migrateCoffeeMenu(): void {
    const migrationKey = 'juicetime_coffee_menu_v1';
    try {
      if (localStorage.getItem(migrationKey) === 'done') return;

      const savedCategories = localStorage.getItem('juicetime_categories');
      if (savedCategories) {
        const categories = JSON.parse(savedCategories) as Category[];
        const coffeeCategory = INITIAL_CATEGORIES.find(category => category.id === 'coffee');
        if (coffeeCategory && !categories.some(category => category.id === 'coffee')) {
          categories.push(coffeeCategory);
          localStorage.setItem('juicetime_categories', JSON.stringify(categories));
        }
      }

      const savedProducts = localStorage.getItem('juicetime_products');
      if (savedProducts) {
        const products = JSON.parse(savedProducts) as Product[];
        INITIAL_PRODUCTS.filter(product => product.categoryId === 'coffee').forEach(product => {
          if (!products.some(saved => saved.id === product.id)) products.push(product);
        });
        localStorage.setItem('juicetime_products', JSON.stringify(products));
      }

      localStorage.setItem(migrationKey, 'done');
    } catch (error) {
      console.warn('Coffee menu migration could not be completed.', error);
    }
  }

  // Categories
  getCategories(): Category[] {
    this.migrateCoffeeMenu();
    return this.getStorageItem<Category[]>('categories', INITIAL_CATEGORIES);
  }

  saveCategory(category: Category): void {
    const list = this.getCategories();
    const index = list.findIndex(c => c.id === category.id);
    if (index >= 0) {
      list[index] = category;
    } else {
      list.push(category);
    }
    this.setStorageItem('categories', list);
  }

  deleteCategory(id: string): void {
    const list = this.getCategories().filter(c => c.id !== id);
    this.setStorageItem('categories', list);
  }

  // Products
  getProducts(): Product[] {
    this.migrateCoffeeMenu();
    return this.getStorageItem<Product[]>('products', INITIAL_PRODUCTS);
  }

  getProductById(id: string): Product | undefined {
    return this.getProducts().find(p => p.id === id);
  }

  saveProduct(product: Product): void {
    const list = this.getProducts();
    const index = list.findIndex(p => p.id === product.id);
    if (index >= 0) {
      list[index] = product;
    } else {
      list.unshift(product);
    }
    this.setStorageItem('products', list);
  }

  deleteProduct(id: string): void {
    const list = this.getProducts().filter(p => p.id !== id);
    this.setStorageItem('products', list);
  }

  toggleProductStatus(id: string): void {
    const list = this.getProducts();
    const prod = list.find(p => p.id === id);
    if (prod) {
      prod.inStock = !prod.inStock;
      this.setStorageItem('products', list);
    }
  }

  // Cart
  getCart(): CartItem[] {
    return this.getStorageItem<CartItem[]>('cart', []);
  }

  saveCart(cart: CartItem[]): void {
    this.setStorageItem('cart', cart);
  }

  addToCart(item: CartItem): CartItem[] {
    const cart = this.getCart();
    // Check if an identical item exists (same product, size, sugar, ice, addons, notes)
    const existingIndex = cart.findIndex(c => 
      c.productId === item.productId &&
      c.size.id === item.size.id &&
      c.sugarLevel === item.sugarLevel &&
      c.iceLevel === item.iceLevel &&
      JSON.stringify(c.selectedAddOns.map(a => a.id).sort()) === JSON.stringify(item.selectedAddOns.map(a => a.id).sort()) &&
      (c.specialNotes || '') === (item.specialNotes || '') &&
      c.isCustomMix === item.isCustomMix
    );

    if (existingIndex >= 0) {
      cart[existingIndex].quantity += item.quantity;
      cart[existingIndex].totalPrice = cart[existingIndex].unitPrice * cart[existingIndex].quantity;
    } else {
      cart.push(item);
    }

    this.saveCart(cart);
    return cart;
  }

  updateCartQuantity(cartItemId: string, newQuantity: number): CartItem[] {
    let cart = this.getCart();
    if (newQuantity <= 0) {
      cart = cart.filter(c => c.id !== cartItemId);
    } else {
      const item = cart.find(c => c.id === cartItemId);
      if (item) {
        item.quantity = newQuantity;
        item.totalPrice = item.unitPrice * newQuantity;
      }
    }
    this.saveCart(cart);
    return cart;
  }

  removeCartItem(cartItemId: string): CartItem[] {
    const cart = this.getCart().filter(c => c.id !== cartItemId);
    this.saveCart(cart);
    return cart;
  }

  updateCartItem(cartItemId: string, updatedItem: Partial<CartItem>): CartItem[] {
    const cart = this.getCart();
    const index = cart.findIndex(c => c.id === cartItemId);
    if (index >= 0) {
      cart[index] = { ...cart[index], ...updatedItem };
      cart[index].totalPrice = cart[index].unitPrice * cart[index].quantity;
      this.saveCart(cart);
    }
    return cart;
  }

  clearCart(): void {
    this.setStorageItem('cart', []);
  }

  // Orders
  getOrders(): Order[] {
    return this.getStorageItem<Order[]>('orders', INITIAL_ORDERS);
  }

  getOrderById(id: string): Order | undefined {
    return this.getOrders().find(o => o.id === id || o.orderNumber === id);
  }

  createOrder(orderData: Omit<Order, 'id' | 'orderNumber' | 'createdAt' | 'statusHistory'>): Order {
    const orders = this.getOrders();
    const orderNum = `JT-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder: Order = {
      ...orderData,
      id: `ord-${Date.now()}`,
      orderNumber: orderNum,
      createdAt: new Date().toISOString(),
      statusHistory: [
        {
          status: 'received',
          timestamp: new Date().toISOString(),
          note: 'تم استلام طلبك بنجاح وجاري إرساله إلى باريستا العصائر'
        }
      ]
    };

    orders.unshift(newOrder);
    this.setStorageItem('orders', orders);

    // Add loyalty points to customer
    const user = this.getUser();
    const pointsEarned = Math.floor(newOrder.total);
    if (pointsEarned > 0) {
      user.loyaltyPoints += pointsEarned;
      user.pointsHistory.unshift({
        id: `pt-${Date.now()}`,
        orderId: newOrder.orderNumber,
        points: pointsEarned,
        type: 'earned',
        descriptionAr: `نقاط مكتسبة من طلب #${newOrder.orderNumber}`,
        descriptionEn: `Points earned from order #${newOrder.orderNumber}`,
        date: new Date().toISOString().split('T')[0]
      });
      this.saveUser(user);
    }

    // Clear cart on successful order
    this.clearCart();

    return newOrder;
  }

  updateOrderStatus(orderId: string, status: OrderStatus, note?: string): Order | undefined {
    const orders = this.getOrders();
    const order = orders.find(o => o.id === orderId || o.orderNumber === orderId);
    if (order) {
      order.status = status;
      order.statusHistory.push({
        status,
        timestamp: new Date().toISOString(),
        note: note || this.getDefaultStatusNote(status)
      });
      this.setStorageItem('orders', orders);
    }
    return order;
  }

  private getDefaultStatusNote(status: OrderStatus): string {
    switch (status) {
      case 'received': return 'تم استلام الطلب بنجاح';
      case 'confirmed': return 'تم تأكيد الطلب وتجهيز الفواكه الطازجة';
      case 'preparing': return 'جاري العصر والخلط على البارد';
      case 'ready': return 'الطلب جاهز للاستلام أو الخروج للتوصيل';
      case 'out_for_delivery': return 'الكابتن في طريقه إليك بالعصائر المثلجة';
      case 'delivered': return 'تم تسليم الطلب، بالعافية والصحة!';
      case 'cancelled': return 'تم إلغاء الطلب';
    }
  }

  cancelOrder(orderId: string, reason?: string): Order | undefined {
    return this.updateOrderStatus(orderId, 'cancelled', reason || 'تم إلغاء الطلب من قبل الإدارة أو العميل');
  }

  // Branches
  getBranches(): Branch[] {
    return this.getStorageItem<Branch[]>('branches', INITIAL_BRANCHES);
  }

  saveBranch(branch: Branch): void {
    const list = this.getBranches();
    const index = list.findIndex(b => b.id === branch.id);
    if (index >= 0) {
      list[index] = branch;
    } else {
      list.push(branch);
    }
    this.setStorageItem('branches', list);
  }

  deleteBranch(id: string): void {
    const list = this.getBranches().filter(b => b.id !== id);
    this.setStorageItem('branches', list);
  }

  // Coupons
  getCoupons(): Coupon[] {
    return this.getStorageItem<Coupon[]>('coupons', INITIAL_COUPONS);
  }

  validateCoupon(code: string, subtotal: number): { valid: boolean; coupon?: Coupon; discount: number; messageAr: string; messageEn: string } {
    const cleanedCode = code.trim().toUpperCase();
    const coupon = this.getCoupons().find(c => c.code.toUpperCase() === cleanedCode && c.isActive);

    if (!coupon) {
      return {
        valid: false,
        discount: 0,
        messageAr: 'كوبون الخصم غير صحيح أو منتهي الصلاحية',
        messageEn: 'Invalid or expired coupon code'
      };
    }

    if (subtotal < coupon.minOrder) {
      return {
        valid: false,
        discount: 0,
        messageAr: `الحد الأدنى لتطبيق هذا الكوبون هو ${coupon.minOrder} ر.س`,
        messageEn: `Minimum order for this coupon is ${coupon.minOrder} SAR`
      };
    }

    let discount = 0;
    if (coupon.discountType === 'percentage') {
      discount = (subtotal * coupon.value) / 100;
      if (coupon.maxDiscount && discount > coupon.maxDiscount) {
        discount = coupon.maxDiscount;
      }
    } else {
      discount = coupon.value;
    }

    discount = Math.min(discount, subtotal);

    return {
      valid: true,
      coupon,
      discount,
      messageAr: `تم تفعيل خصم بقيمة ${discount.toFixed(0)} ر.س بنجاح!`,
      messageEn: `Coupon applied! You saved ${discount.toFixed(0)} SAR`
    };
  }

  saveCoupon(coupon: Coupon): void {
    const list = this.getCoupons();
    const index = list.findIndex(c => c.code.toUpperCase() === coupon.code.toUpperCase());
    if (index >= 0) {
      list[index] = coupon;
    } else {
      list.push(coupon);
    }
    this.setStorageItem('coupons', list);
  }

  deleteCoupon(code: string): void {
    const list = this.getCoupons().filter(c => c.code.toUpperCase() !== code.toUpperCase());
    this.setStorageItem('coupons', list);
  }

  // Store Settings
  getSettings(): StoreSettings {
    return this.getStorageItem<StoreSettings>('settings', INITIAL_SETTINGS);
  }

  saveSettings(settings: StoreSettings): void {
    this.setStorageItem('settings', settings);
  }

  // User Profile & Loyalty
  getUser(): CustomerUser {
    return this.getStorageItem<CustomerUser>('user', INITIAL_USER);
  }

  saveUser(user: CustomerUser): void {
    this.setStorageItem('user', user);
  }

  toggleFavorite(productId: string): boolean {
    const user = this.getUser();
    const index = user.favoriteProductIds.indexOf(productId);
    let isFav = false;
    if (index >= 0) {
      user.favoriteProductIds.splice(index, 1);
      isFav = false;
    } else {
      user.favoriteProductIds.push(productId);
      isFav = true;
    }
    this.saveUser(user);
    return isFav;
  }

  isFavorite(productId: string): boolean {
    return this.getUser().favoriteProductIds.includes(productId);
  }

  redeemPoints(pointsToRedeem: number, discountAmount: number): Coupon {
    const user = this.getUser();
    if (user.loyaltyPoints < pointsToRedeem) {
      throw new Error('Insufficient points');
    }

    user.loyaltyPoints -= pointsToRedeem;
    const generatedCode = `REWARD-${Math.floor(1000 + Math.random() * 9000)}`;

    user.pointsHistory.unshift({
      id: `pt-${Date.now()}`,
      points: pointsToRedeem,
      type: 'redeemed',
      descriptionAr: `استبدال ${pointsToRedeem} نقطة بكوبون ${generatedCode} بقيمة ${discountAmount} ر.س`,
      descriptionEn: `Redeemed ${pointsToRedeem} points for voucher ${generatedCode} (${discountAmount} SAR)`,
      date: new Date().toISOString().split('T')[0]
    });

    this.saveUser(user);

    const newCoupon: Coupon = {
      code: generatedCode,
      discountType: 'fixed',
      value: discountAmount,
      minOrder: discountAmount + 10,
      validUntil: '2027-12-31',
      usageCount: 0,
      isActive: true
    };

    this.saveCoupon(newCoupon);
    return newCoupon;
  }

  // Reset to demo data
  resetAllDemoData(): void {
    localStorage.removeItem('juicetime_categories');
    localStorage.removeItem('juicetime_products');
    localStorage.removeItem('juicetime_cart');
    localStorage.removeItem('juicetime_orders');
    localStorage.removeItem('juicetime_branches');
    localStorage.removeItem('juicetime_coupons');
    localStorage.removeItem('juicetime_settings');
    localStorage.removeItem('juicetime_user');
  }
}

export const storeService = new StoreService();
