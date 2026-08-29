import classicMassageImg from './assets/images/classic_massage_1786299424678.jpg';
import aromaMassageImg from './assets/images/aroma_massage_1786299438219.jpg';
import backMassageImg from './assets/images/back_massage_1786299451871.jpg';
import hotStoneMassageImg from './assets/images/hot_stone_massage_1786299465772.jpg';
import sportMassageImg from './assets/images/sport_massage_1786299484199.jpg';
import headMassageImg from './assets/images/new_head_massage_1787373826156.jpg';
import marmaHeadMassageImg from './assets/images/marma_head_massage_new_1786300594405.jpg';
import footMassageImg from './assets/images/thai_foot_reflexology_1787633390270.jpg';
import dryScrubMassageImg from './assets/images/dry_scrub_massage_1786299525702.jpg';
import bambuMassageImg from './assets/images/bambu_massage_1786299542966.jpg';
import herbalKnotMassageImg from './assets/images/herbal_knot_massage_1786299553763.jpg';
import oliveScrubMassageImg from './assets/images/olive_scrub_massage_1786299567680.jpg';
import guaShaMassageImg from './assets/images/gua_sha_massage_1786299582265.jpg';
import abhyangaMassageImg from './assets/images/abhyanga_massage_1787678404884.jpg';

// Colorful Oil Images
import botanicalOilsImg from './assets/images/colorful_botanical_oils_1787515100074.jpg';
import lavenderLotusOilsImg from './assets/images/lavender_lotus_oils_1787515120994.jpg';
import citrusAlmondOilsImg from './assets/images/citrus_almond_oils_1787515133460.jpg';
import jasmineCoconutOilsImg from './assets/images/jasmine_coconut_oils_1787515156003.jpg';
import ayurvedicHerbalOilsImg from './assets/images/ayurvedic_herbal_oils_1787515168459.jpg';
import jojobaOilImg from './assets/images/jojoba_oil_bottle_1787632992355.jpg';
import sesameOilImg from './assets/images/premium_sesame_oil_1787739494412.jpg';
import mustardOilImg from './assets/images/mustard_oil_bottle_1787633877330.jpg';
import almondOilImg from './assets/images/pure_almond_oil_dropper_1787634004534.jpg';
import oliveOilImg from './assets/images/olive_oil_pure_1787639302139.jpg';
import coconutOilImg from './assets/images/virgin_organic_coconut_oil_1787639828561.jpg';
import brahmiOilImg from './assets/images/brahmi_bacopa_oil_1787635029144.jpg';
import amlaOilImg from './assets/images/amla_oil_aluminum_bottle_1787638090765.jpg';
import lotusOilImg from './assets/images/lotus_oil_trio_bottles_1787638407134.jpg';
import lavenderOilImg from './assets/images/lavender_essential_oil_1787638521526.jpg';
import jasmineEssentialOilImg from './assets/images/jasmine_essential_oil_premium_1787739378032.jpg';
import celluliteOilImg from './assets/images/cellulite_toning_oil_1787639195496.jpg';
import lemonEssentialOilImg from './assets/images/lemon_essential_oil_1787639398109.jpg';
import orangeEssentialOilImg from './assets/images/orange_essential_oil_1787639412381.jpg';
import rosemaryEssentialOilImg from './assets/images/rosemary_essential_oil_1787639424341.jpg';

export interface TreatmentOption {
  duration: string;
  price: string;
  numericPrice: number;
  badge?: string;
}

export interface Treatment {
  name: string;
  shortDesc: string;
  image: string;
  description: string;
  options: TreatmentOption[];
  // Fallbacks for display
  duration: string;
  price: string;
}

export const treatments: Treatment[] = [
  {
    name: 'Classic Massage',
    duration: '55 min',
    price: '60€',
    shortDesc: 'Classic full-body relaxation & circulation renewal',
    image: classicMassageImg,
    description: 'Our Classic Massage is the cornerstone of the Brahakmi menu and the perfect introduction to therapeutic bodywork. Using smooth, flowing, and relaxing strokes — including effleurage, petrissage, and gentle friction — this treatment works systematically to release muscular tension, improve circulation, and induce a state of deep calm.',
    options: [
      { duration: '55 min', price: '60€', numericPrice: 60, badge: 'Full Classic Relaxation (55 min)' },
    ],
  },
  {
    name: 'Aroma Massage',
    duration: '55 min',
    price: '60€',
    shortDesc: 'Essential botanical oils for mind & body harmony',
    image: aromaMassageImg,
    description: 'The Aroma Massage combines the physical benefits of massage with the therapeutic power of pure essential oils. Before your session begins, your therapist guides you through selecting a bespoke blend of plant-based oils tailored to your mood and needs. As the warm, aromatic oils are absorbed into the skin, they soothe muscle tightness while calming the nervous system.',
    options: [
      { duration: '55 min', price: '60€', numericPrice: 60, badge: 'Holistic Aromatherapy (55 min)' },
    ],
  },
  {
    name: 'Back & Shoulders',
    duration: '25 min / 55 min',
    price: '35€ / 60€',
    shortDesc: 'Targeted relief for upper-body posture & tension',
    image: backMassageImg,
    description: 'Designed for those who carry tension in their upper body, the Back & Shoulders Massage delivers concentrated relief right where you need it most. Using deep kneading, trigger-point therapy, and targeted stretching, your therapist works through the trapezius, rhomboids, and neck muscles to release chronic knots from desk work or strain.',
    options: [
      { duration: '25 min', price: '35€', numericPrice: 35, badge: 'Express Desk Relief (25 min)' },
      { duration: '55 min', price: '60€', numericPrice: 60, badge: 'Deep Postural Release (55 min)' },
    ],
  },
  {
    name: 'Head Massage',
    duration: '25 min / 55 min',
    price: '35€ / 60€',
    shortDesc: 'Scalp, cranial & facial tension release',
    image: headMassageImg,
    description: 'Our Head Massage is a deeply soothing cranial treatment focusing on the scalp, temples, forehead, and base of the skull. Using circular pressure and rhythmic kneading, your therapist releases tension accumulated from screen fatigue, headaches, and stress, inducing clarity and profound peace.',
    options: [
      { duration: '25 min', price: '35€', numericPrice: 35, badge: 'Express Cranial & Scalp (25 min)' },
      { duration: '55 min', price: '60€', numericPrice: 60, badge: 'Head, Neck & Shoulders (55 min)' },
    ],
  },
  {
    name: 'Foot Massage',
    duration: '25 min / 55 min',
    price: '35€ / 60€',
    shortDesc: 'Reflexology-based foot, ankle & plantar therapy',
    image: footMassageImg,
    description: 'Drawing on the principles of reflexology, this treatment stimulates specific meridian points on the feet that correspond to systems throughout the entire body. Firm thumb pressure, kneading, and stretching relieve plantar tightness, reduce fatigue, and restore full-body equilibrium.',
    options: [
      { duration: '25 min', price: '35€', numericPrice: 35, badge: 'Express Tired Feet Relief (25 min)' },
      { duration: '55 min', price: '60€', numericPrice: 60, badge: 'Foot & Calf Reflexology (55 min)' },
    ],
  },
  {
    name: 'Sport Massage',
    duration: '55 min',
    price: '60€',
    shortDesc: 'Athletic recovery, myofascial release & performance',
    image: sportMassageImg,
    description: 'The Sport Massage is a performance-oriented treatment designed for active individuals, athletes, and physically demanding routines. Combining deep tissue strokes, myofascial release, and assisted stretching, this massage targets overworked muscles, accelerates lactic acid flushing, and restores range of motion.',
    options: [
      { duration: '55 min', price: '60€', numericPrice: 60, badge: 'Full Athletic Recovery (55 min)' },
    ],
  },
  {
    name: 'Hot Stone Massage',
    duration: '55 min / 85 min',
    price: '60€ / 85€',
    shortDesc: 'Warm natural basalt river stones for soothing muscle relief',
    image: hotStoneMassageImg,
    description: 'A classic and deeply comforting therapy utilizing smooth, heated natural basalt river stones. The warm stones are placed along key tension zones and used in long, fluid massage strokes to gently warm the muscular tissue, melt tightness, and restore deep physical comfort.',
    options: [
      { duration: '55 min', price: '60€', numericPrice: 60, badge: 'Warm Basalt Stone Body Session (55 min)' },
      { duration: '85 min', price: '85€', numericPrice: 85, badge: 'Grand Basalt Stone Ritual (85 min)' },
    ],
  },
  {
    name: 'Marma Head Massage',
    duration: '55 min',
    price: '60€',
    shortDesc: 'Traditional Ayurvedic energy-point therapy with warm herbal oil',
    image: marmaHeadMassageImg,
    description: 'Rooted in 5,000 years of Ayurvedic science, the Marma Head Massage works with vital energy centers (Marma points) located across the head, neck, and face. Using warm organic herbal oil with gentle acupressure and soothing cranial strokes, it balances the flow of Prana (life energy), relieving mental exhaustion, stress, and insomnia.',
    options: [
      { duration: '55 min', price: '60€', numericPrice: 60, badge: 'Warm Oil Prana Flow (55 min)' },
    ],
  },
  {
    name: 'Herbal Knot Massage',
    duration: '85 min',
    price: '85€',
    shortDesc: 'Steamed herbal compress bundles for chronic muscle knots',
    image: herbalKnotMassageImg,
    description: 'Therapeutic bundles packed with lemongrass, turmeric, ginger, and eucalyptus are steamed and pressed rhythmically over muscle knots. The penetrating herbal warmth melts stubborn stiffness and disperses fatigue with soothing natural aromas in a royal 85 min ritual.',
    options: [
      { duration: '85 min', price: '85€', numericPrice: 85, badge: 'Royal Steamed Herbal Compress (85 min)' },
    ],
  },
  {
    name: 'Dry Scrub & Oil Massage',
    duration: '55 min / 85 min',
    price: '60€ / 85€',
    shortDesc: 'Natural exfoliation followed by nourishing botanical oils',
    image: dryScrubMassageImg,
    description: 'This revitalizing ritual begins with gentle full-body dry scrubbing to polish away dead skin cells and boost microcirculation, followed immediately by warm organic botanical oil massage that sinks deeply into fresh, receptive skin for supreme silkiness and muscle ease.',
    options: [
      { duration: '55 min', price: '60€', numericPrice: 60, badge: 'Full Body Exfoliation & Oil (55 min)' },
      { duration: '85 min', price: '85€', numericPrice: 85, badge: 'Grand Exfoliation & Extended Oil Ritual (85 min)' },
    ],
  },
  {
    name: 'Gua Sha Full Body',
    duration: '55 min',
    price: '60€',
    shortDesc: 'Smooth gemstone scraping for lymphatic drainage & detox',
    image: guaShaMassageImg,
    description: 'Using smooth natural jade and rose quartz stones, your practitioner performs long, intentional scraping strokes that stimulate microcirculation, flush lymphatic stagnation, release fascial restrictions, and promote full-body revitalization.',
    options: [
      { duration: '55 min', price: '60€', numericPrice: 60, badge: 'Lymphatic Detox Flow (55 min)' },
    ],
  },
  {
    name: 'Bambu Massage',
    duration: '55 min',
    price: '60€',
    shortDesc: 'Warm bamboo stick rolling for deep tissue sculpting',
    image: bambuMassageImg,
    description: 'The Bambu Massage utilizes smooth heated bamboo sticks of varying diameters to glide, roll, and knead through dense muscle fibers. The rhythmic rolling distributes firm, even pressure to break down fascial adhesions and sculpt muscle contours with invigorating comfort.',
    options: [
      { duration: '55 min', price: '60€', numericPrice: 60, badge: 'Full Body Bamboo Flow (55 min)' },
    ],
  },
  {
    name: 'Abhyanga Massage',
    duration: '55 min',
    price: '60€',
    shortDesc: 'Traditional full-body warm herbal oil Ayurvedic rejuvenation',
    image: abhyangaMassageImg,
    description: 'Abhyanga is the classic Ayurvedic whole-body warm herbal oil therapy. Using rhythmic, synchronized long strokes along energy meridians with warm medicated herbal oils, it deeply lubricates tissues and joints, soothes the nervous system, stimulates lymphatic detox, and restores whole-body harmony.',
    options: [
      { duration: '55 min', price: '60€', numericPrice: 60, badge: 'Warm Herbal Oil Abhyanga (55 min)' },
    ],
  },
];

export const philosophy = [
  {
    title: 'Intentional Care',
    description: 'Every treatment is personalized to your body, your history, and your goals. We do not believe in one-size-fits-all massage.',
    icon: 'heart'
  },
  {
    title: 'Natural Healing',
    description: 'We prioritize natural oils, herbal ingredients, and time-tested techniques that work with the body\'s own healing intelligence.',
    icon: 'leaf'
  },
  {
    title: 'Holistic Balance',
    description: 'We address the whole person — body, mind, and spirit — recognizing that true wellness cannot be compartmentalized.',
    icon: 'scale'
  },
  {
    title: 'Skilled Touch',
    description: 'Our therapists undergo rigorous training and ongoing education to ensure every session meets the highest professional standards.',
    icon: 'hand'
  }
];

export interface OilItem {
  name: string;
  subtitle?: string;
  benefits: string;
  image: string;
  colorTheme: string;
  tag: string;
  scentNote: string;
}

export const oils: OilItem[] = [
  {
    name: 'Coconut Oil',
    benefits: 'Deeply moisturizes, nourishes skin, improves elasticity & has natural antibacterial and cooling properties.',
    image: coconutOilImg,
    colorTheme: 'from-amber-100 to-emerald-50 text-emerald-900 border-emerald-200',
    tag: '100% Virgin Organic',
    scentNote: 'Mild Tropical Coconut'
  },
  {
    name: 'Almond Oil',
    benefits: 'Rich in Vitamin E, improves complexion, reduces dryness & promotes ultra-soft, supple, radiant skin.',
    image: almondOilImg,
    colorTheme: 'from-amber-100 to-yellow-50 text-amber-900 border-amber-200',
    tag: 'Cold Pressed Golden',
    scentNote: 'Sweet Nutty Aroma'
  },
  {
    name: 'Jujuba Oil',
    benefits: 'Soothes and calms sensitive skin, strengthens the lipid barrier & locks in long-lasting cellular hydration.',
    image: jojobaOilImg,
    colorTheme: 'from-amber-100 to-yellow-50 text-amber-900 border-amber-200',
    tag: 'Sensitive Skin Shield',
    scentNote: 'Gentle Earthy Sweet'
  },
  {
    name: 'Brahakmi Oil',
    subtitle: '(Brahmi / Bacopa in Sesame Oil)',
    benefits: 'Signature Ayurvedic herbal elixir: reduces stress, calms the mind, enhances focus & deeply restores the nervous system.',
    image: brahmiOilImg,
    colorTheme: 'from-emerald-100 to-teal-50 text-emerald-950 border-emerald-300',
    tag: 'Signature Ayurvedic Elixir',
    scentNote: 'Rich Herbal Essence'
  },
  {
    name: 'Sesam Oil (Til Oil)',
    benefits: 'Traditional warming oil: detoxifies tissues, improves blood circulation, strengthens joints & eases deep muscle pain.',
    image: sesameOilImg,
    colorTheme: 'from-amber-200 to-orange-50 text-amber-950 border-amber-300',
    tag: 'Deep Tissue Warming',
    scentNote: 'Warm Toasted Nut'
  },
  {
    name: 'Olive Oil',
    benefits: 'Cold-pressed Mediterranean oil: packed with antioxidants and polyphenols, anti-inflammatory & powerfully hydrating.',
    image: oliveOilImg,
    colorTheme: 'from-lime-100 to-amber-50 text-emerald-900 border-lime-200',
    tag: 'Antioxidant Rich',
    scentNote: 'Fresh Fruity Olive'
  },
  {
    name: 'Essence Oils',
    subtitle: '(Orange, Lemon, Rosemary, Lavender)',
    benefits: 'Uplifts mood, eases chronic mental stress, improves sleep quality, refreshes mental clarity & energizes the body.',
    image: botanicalOilsImg,
    colorTheme: 'from-orange-100 to-purple-50 text-orange-950 border-orange-200',
    tag: 'Pure Aromatherapy Blend',
    scentNote: 'Vibrant Citrus & Herbal'
  },
  {
    name: 'Mustard Oil',
    benefits: 'Energizing and warming: powerfully boosts circulation, relieves joint stiffness, warms tight muscles & dispels chills.',
    image: mustardOilImg,
    colorTheme: 'from-yellow-200 to-amber-50 text-amber-900 border-yellow-300',
    tag: 'Invigorating Warmth',
    scentNote: 'Spicy Pungent Warm'
  },
  {
    name: 'Cellulite Oil',
    subtitle: '(with Orange Essence & Botanicals)',
    benefits: 'Formulated to stimulate lymphatic drainage, tone skin texture, enhance dermal elasticity & boost skin firmness.',
    image: celluliteOilImg,
    colorTheme: 'from-orange-100 to-rose-50 text-orange-900 border-orange-200',
    tag: 'Firming & Toning',
    scentNote: 'Zesty Citrus Mandarin'
  },
  {
    name: 'Amla Oil',
    subtitle: '(Phyllanthus emblica / Indian Gooseberry)',
    benefits: 'Packed with natural Vitamin C: fortifies hair roots, prevents premature greying, nourishes scalp & restores vitality.',
    image: amlaOilImg,
    colorTheme: 'from-green-100 to-emerald-50 text-green-950 border-green-200',
    tag: 'Vitamin C Scalp Elixir',
    scentNote: 'Tangy Botanical'
  },
  {
    name: 'Lotus Oil',
    subtitle: '(Blue, White & Pink Sacred Lotus)',
    benefits: 'Sacred floral nectar: calms emotional agitation, deeply hydrates, promotes an ethereal glow & skin rejuvenation.',
    image: lotusOilImg,
    colorTheme: 'from-pink-100 to-rose-50 text-pink-950 border-pink-200',
    tag: 'Sacred Floral Rejuvenation',
    scentNote: 'Delicate Sweet Lotus'
  },
  {
    name: 'Lavender Oil',
    subtitle: '(100% Pure & Natural French Lavender)',
    benefits: 'World-renowned relaxation essence: calms nervous system, relieves anxiety, induces deep sleep & soothes sensitive skin.',
    image: lavenderOilImg,
    colorTheme: 'from-purple-100 to-indigo-50 text-purple-950 border-purple-200',
    tag: 'Deep Sleep & Tranquility',
    scentNote: 'Pure Violet Lavender'
  },
  {
    name: 'Jasmine Essential Oil',
    subtitle: '(100% Pure Botanical Jasmine Extract)',
    benefits: 'Intoxicating floral elixir: uplifts mood, relieves emotional stress, induces euphoric calm & imparts radiant luster to skin.',
    image: jasmineEssentialOilImg,
    colorTheme: 'from-amber-100 to-yellow-50 text-amber-950 border-amber-200',
    tag: 'Exquisite Floral Radiance',
    scentNote: 'Rich Intoxicating Jasmine'
  },
  {
    name: 'Lemon Essential Oil',
    subtitle: '(100% Pure Cold-Pressed Sicilian Lemon)',
    benefits: 'Invigorating citrus essence: detoxifies & brightens skin, clears mental fatigue, uplifts emotional energy & sharpens mental clarity.',
    image: lemonEssentialOilImg,
    colorTheme: 'from-yellow-100 to-amber-50 text-amber-950 border-yellow-300',
    tag: 'Energizing & Clarifying',
    scentNote: 'Crisp Zesty Sicilian Lemon'
  },
  {
    name: 'Orange Essential Oil',
    subtitle: '(100% Pure Sweet Valencia Orange)',
    benefits: 'Radiant sunshine essence: relieves anxiety and tension, revitalizes dull skin, boosts collagen synthesis & promotes positive energy.',
    image: orangeEssentialOilImg,
    colorTheme: 'from-orange-100 to-amber-50 text-orange-950 border-orange-300',
    tag: 'Mood Uplifting & Vitality',
    scentNote: 'Sweet Sunny Citrus Orange'
  },
  {
    name: 'Rosemary Essential Oil',
    subtitle: '(100% Pure Botanical Steam-Distilled)',
    benefits: 'Stimulating herbal essence: boosts memory & cognitive alertness, eases muscular aches, stimulates cellular circulation & relieves tension.',
    image: rosemaryEssentialOilImg,
    colorTheme: 'from-emerald-100 to-teal-50 text-emerald-950 border-emerald-300',
    tag: 'Mental Focus & Muscle Relief',
    scentNote: 'Fresh Pine & Camphorous Herbal'
  }
];

