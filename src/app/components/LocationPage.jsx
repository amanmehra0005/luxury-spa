import Image from "next/image";
import { preload } from "react-dom";
import {
  ArrowRight,
  CalendarCheck,
  Car,
  Check,
  Clock,
  CreditCard,
  Home,
  Hotel,
  Leaf,
  MapPin,
  Phone,
  Plane,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  TrainFront,
  Users,
} from "lucide-react";
import { FaTelegramPlane, FaWhatsapp } from "react-icons/fa";
import HomeHeading from "./HomeHeading";
import MassagePicker from "./MassagePicker";
import WhatsappFloat from "./WhatsappFloat";
import { PHONE_LABEL, PHONE_LINK, TELEGRAM_URL, WHATSAPP_URL } from "./siteContact";
import photos from "../gallery/galleryData";

/**
 * Shared template for the neighbourhood pages (spa-in-*). Each page passes a `loc` object with its own
 * landmarks, copy, areas and FAQs; the layout, prices and promises stay the same everywhere.
 * `locationFaqs(loc)` and `locationSchemas(loc)` build the FAQ list and JSON-LD from the same data,
 * so the visible FAQs and the schema never drift apart.
 */

const SITE = "https://www.luxuryrussianspa.com";
const ICONS = { train: TrainFront, car: Car, clock: Clock, plane: Plane, shop: ShoppingBag, home: Home, hotel: Hotel, users: Users, pin: MapPin };

export const PRICES = { offer: "₹1,499", outlet: "₹1,499", home: "₹12,999", fiveStar: "₹12,999" };

const linkClass = "font-semibold text-amber-700 underline decoration-amber-700/40 underline-offset-4 hover:decoration-amber-700";

function slugHash(slug = "") {
  let h = 0;
  for (let i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) >>> 0;
  return h;
}

const MOOD_SETS = [
  [
    {
      id: "stressed",
      label: "Stressed and worn out",
      emoji: "😮‍💨",
      pick: "Full Body Massage",
      time: "60–90 min",
      why: "Warm oil, head to toe, and an hour where nobody needs anything from you. This is the one most guests book.",
      points: ["Our most booked massage", "Quiet private room", "Most people sleep better that night"],
      href: "/full-body-massage-in-delhi",
    },
    {
      id: "desk",
      label: "Stiff neck from the desk",
      emoji: "💻",
      pick: "Deep Tissue Massage",
      time: "60–90 min",
      why: "Long days at a laptop lock up your neck and shoulders. Deep tissue uses slow, firm pressure right where the knots are.",
      points: ["Firm pressure on problem areas", "Tell us where it hurts", "You'll feel looser by morning"],
      href: "/deep-tissue-massage-in-delhi",
    },
    {
      id: "couple",
      label: "Coming as a couple",
      emoji: "💑",
      pick: "Couple Massage",
      time: "60–120 min",
      why: "Two tables, two therapists, one private room. You can each choose a different massage if you like.",
      points: ["Private room for two", "Same or different massages", "At our outlet or at home"],
      href: "/couple-massage",
    },
    {
      id: "calm",
      label: "Want to feel calm",
      emoji: "🌿",
      pick: "Aromatherapy Massage",
      time: "60–90 min",
      why: "A gentler massage with essential oils chosen to settle you down. Book this one when your mind is more tired than your body.",
      points: ["Pick your oil", "Light to medium pressure", "Very quiet and relaxing"],
      href: "/aromatherapy-massage-in-delhi",
    },
  ],
  [
    {
      id: "fatigue",
      label: "Body feels heavy after travel",
      emoji: "🚗",
      pick: "Full Body Massage",
      time: "60–90 min",
      why: "Traffic, driving, and long commutes build fatigue in your lower back and calves. Slow warm-oil strokes reset your body fast.",
      points: ["Top-to-bottom coverage", "Sanitized room & hot shower", "Great after commuting"],
      href: "/full-body-massage-in-delhi",
    },
    {
      id: "knots",
      label: "Tight shoulders & back pain",
      emoji: "💪",
      pick: "Deep Tissue Massage",
      time: "60–90 min",
      why: "Target stubborn muscle knots along the spine and shoulder blades with steady thumb and forearm pressure.",
      points: ["Focused trigger-point work", "Adjusted to your comfort", "Ideal for desk strain"],
      href: "/deep-tissue-massage-in-delhi",
    },
    {
      id: "two",
      label: "Booking for two people",
      emoji: "🕯️",
      pick: "Couple Massage",
      time: "60–120 min",
      why: "Enjoy side-by-side relaxation with two dedicated therapists in one spacious suite without stepping out of your zone.",
      points: ["Side-by-side beds", "Custom pressure each", "Outlet or home suite"],
      href: "/couple-massage",
    },
    {
      id: "sleep",
      label: "Trouble sleeping at night",
      emoji: "🌙",
      pick: "Aromatherapy Massage",
      time: "60–90 min",
      why: "Soothing lavender or chamomile oil paired with rhythmic sweeping strokes helps quiet racing thoughts before bed.",
      points: ["Essential oil blends", "Smooth gentle pacing", "Calms nervous tension"],
      href: "/aromatherapy-massage-in-delhi",
    },
  ],
  [
    {
      id: "reset",
      label: "Need a complete weekend reset",
      emoji: "✨",
      pick: "Full Body Massage",
      time: "60–90 min",
      why: "Set aside your phone for an hour in a dimly lit suite while warm oil melts tension from neck to feet.",
      points: ["Peaceful closed room", "Zero rush 60–90 min", "Fresh linen & hot shower"],
      href: "/full-body-massage-in-delhi",
    },
    {
      id: "posture",
      label: "Sore muscles from workouts",
      emoji: "🏋️",
      pick: "Deep Tissue Massage",
      time: "60–90 min",
      why: "Heavy lifting or long runs tighten leg and back fascia. Slow deep strokes boost circulation and speed up recovery.",
      points: ["Supports muscle recovery", "Deep myofascial release", "Flexible pressure levels"],
      href: "/deep-tissue-massage-in-delhi",
    },
    {
      id: "partner",
      label: "Weekend plan with a partner",
      emoji: "💐",
      pick: "Couple Massage",
      time: "60–120 min",
      why: "Unwind together in a calm candlelit space with complimentary refreshments and two therapists working in harmony.",
      points: ["Shared private suite", "Choice of oil therapy", "Zero hidden extras"],
      href: "/couple-massage",
    },
    {
      id: "mind",
      label: "Mentally drained & anxious",
      emoji: "🍃",
      pick: "Aromatherapy Massage",
      time: "60–90 min",
      why: "Delicate botanical scents and light rhythmic touch shift your body out of constant work mode.",
      points: ["Soothing botanical oils", "Feather-light to medium", "Deep mental relief"],
      href: "/aromatherapy-massage-in-delhi",
    },
  ],
  [
    {
      id: "burnout",
      label: "Exhausted from back-to-back calls",
      emoji: "📱",
      pick: "Full Body Massage",
      time: "60–90 min",
      why: "Uninterrupted quiet time with warm herbal or neutral oils so your body finally catches a break from screens.",
      points: ["Complete full-body care", "Discreet private space", "Pay only after session"],
      href: "/full-body-massage-in-delhi",
    },
    {
      id: "stiffness",
      label: "Locked neck & lower back",
      emoji: "🦴",
      pick: "Deep Tissue Massage",
      time: "60–90 min",
      why: "Deliberate, slow-paced strokes break up tight bands in the trapezius and lumbar muscles without rushing.",
      points: ["Targets chronic stiffness", "Therapist checks pain scale", "Lasting relief next day"],
      href: "/deep-tissue-massage-in-delhi",
    },
    {
      id: "celebrate",
      label: "Special evening for two",
      emoji: "🥂",
      pick: "Couple Massage",
      time: "60–120 min",
      why: "Celebrate an anniversary or quiet evening together with synchronized therapy in an ensuite private room.",
      points: ["Ensuite hot shower", "Two certified therapists", "Book outlet or hotel"],
      href: "/couple-massage",
    },
    {
      id: "fresh",
      label: "Just want soft soothing comfort",
      emoji: "🌸",
      pick: "Aromatherapy Massage",
      time: "60–90 min",
      why: "Zero painful pressure—just warm, fragrant oil and fluid strokes designed purely to help you breathe deeper.",
      points: ["Gentle sensory touch", "Custom scent selection", "Softens dry skin"],
      href: "/aromatherapy-massage-in-delhi",
    },
  ],
];

const SERVICE_SETS = [
  [
    { title: "Full Body Massage", text: "Warm oil, head to toe. If you're not sure what to pick, start here.", time: "60–90 min", href: "/full-body-massage-in-delhi" },
    { title: "Deep Tissue Massage", text: "Slow, firm pressure for a stiff neck, tight shoulders and a sore back.", time: "60–90 min", href: "/deep-tissue-massage-in-delhi" },
    { title: "Thai Massage", text: "Stretching on a mat in loose clothes, no oil. Great after a day on your feet.", time: "60 min", href: "/thai-massage-in-delhi" },
    { title: "Couple Massage", text: "Two therapists, one private room. At our outlet or at home.", time: "60–120 min", href: "/couple-massage" },
    { title: "Sandwich Massage", text: "Two therapists working on you at once. Four-hand synchronized relief.", time: "60–90 min", href: "/sandwich-massage" },
    { title: "Aromatherapy Massage", text: "Gentle pressure and essential oils, for when your mind needs the break.", time: "60–90 min", href: "/aromatherapy-massage-in-delhi" },
  ],
  [
    { title: "Full Body Massage", text: "Long gliding strokes from shoulders to soles to wash away daily stress.", time: "60–90 min", href: "/full-body-massage-in-delhi" },
    { title: "Deep Tissue Massage", text: "Targets stubborn deep muscle knots caused by laptop posture or gym strain.", time: "60–90 min", href: "/deep-tissue-massage-in-delhi" },
    { title: "Thai Massage", text: "Traditional dry acupressure and assisted stretching for flexible joints.", time: "60 min", href: "/thai-massage-in-delhi" },
    { title: "Couple Massage", text: "Relax side-by-side in one suite—choose Swedish, deep tissue, or aroma.", time: "60–120 min", href: "/couple-massage" },
    { title: "Sandwich Massage", text: "Dual-therapist four-hand technique covering left and right simultaneously.", time: "60–90 min", href: "/sandwich-massage" },
    { title: "Aromatherapy Massage", text: "Soothing lavender or eucalyptus oils paired with light, calming strokes.", time: "60–90 min", href: "/aromatherapy-massage-in-delhi" },
  ],
  [
    { title: "Full Body Massage", text: "Complete relaxation using warm herbal oils inside a quiet, locked suite.", time: "60–90 min", href: "/full-body-massage-in-delhi" },
    { title: "Deep Tissue Massage", text: "Firm therapeutic bodywork built to relieve lower back and neck tension.", time: "60–90 min", href: "/deep-tissue-massage-in-delhi" },
    { title: "Thai Massage", text: "Performed in comfortable cotton attire on a floor mat—no sticky oil.", time: "60 min", href: "/thai-massage-in-delhi" },
    { title: "Couple Massage", text: "Ideal weekend or anniversary retreat at our outlet or in your room.", time: "60–120 min", href: "/couple-massage" },
    { title: "Sandwich Massage", text: "Double the hands for effortless deep relaxation in a single session.", time: "60–90 min", href: "/sandwich-massage" },
    { title: "Aromatherapy Massage", text: "Botanical oils chosen for sleep support, mood lift, and skin hydration.", time: "60–90 min", href: "/aromatherapy-massage-in-delhi" },
  ],
  [
    { title: "Full Body Massage", text: "Balanced head-to-toe therapy suited for both first-timers and regular guests.", time: "60–90 min", href: "/full-body-massage-in-delhi" },
    { title: "Deep Tissue Massage", text: "Slow myofascial pressure tailored to release tight traps and sore calves.", time: "60–90 min", href: "/deep-tissue-massage-in-delhi" },
    { title: "Thai Massage", text: "Rhythmic palm pressure and yoga-style stretches to boost mobility fast.", time: "60 min", href: "/thai-massage-in-delhi" },
    { title: "Couple Massage", text: "Two therapists attend both partners together in one tranquil private suite.", time: "60–120 min", href: "/couple-massage" },
    { title: "Sandwich Massage", text: "Two specialists work in mirror rhythm across both sides of your body.", time: "60–90 min", href: "/sandwich-massage" },
    { title: "Aromatherapy Massage", text: "Light sensory strokes using aromatic extracts to calm overworked minds.", time: "60–90 min", href: "/aromatherapy-massage-in-delhi" },
  ],
];

const THERAPIST_SETS = [
  [
    { name: "Russian", note: "Long, flowing strokes that help you switch off" },
    { name: "Foreigner", note: "Steady international techniques for tired muscles" },
    { name: "Thai", note: "Stretching and pressure points, no oil" },
    { name: "Indian", note: "Warm oil and deep, familiar techniques" },
  ],
  [
    { name: "Russian", note: "Smooth rhythmic touch ideal for total mental unwinding" },
    { name: "Uzbek", note: "Balanced medium-to-firm work for back and shoulders" },
    { name: "Thai", note: "Oil-free acupressure and assisted mat stretching" },
    { name: "Indian", note: "Authentic herbal oil relief honed over years of practice" },
  ],
  [
    { name: "Russian", note: "Gentle luxury bodywork for stress recovery and better sleep" },
    { name: "Foreigner", note: "Experienced European-style full body relaxation" },
    { name: "Thai", note: "Joint mobility and energy-line therapy on padded mats" },
    { name: "Indian", note: "Deep pressure targeting knots in neck and lumbar muscles" },
  ],
  [
    { name: "Russian", note: "Unhurried, soothing strokes tailored for calm private suites" },
    { name: "Uzbek", note: "Consistent firm pressure for gym soreness and office strain" },
    { name: "Thai", note: "Energizing stretch work with zero post-session oiliness" },
    { name: "Indian", note: "Warm sesame & almond oil techniques customized to you" },
  ],
];

const PROMISE_SETS = [
  [
    { icon: ShieldCheck, title: "Clean and private", text: "Fresh linen for every guest and a room cleaned after each session." },
    { icon: Users, title: "Your choice of therapist", text: "Russian or Indian, male or female, soft or firm. You decide." },
    { icon: CreditCard, title: "Price fixed in advance", text: "We confirm it on WhatsApp. That's exactly what you pay." },
    { icon: CalendarCheck, title: "Pay after", text: "UPI, cash or card, once your massage is done." },
  ],
  [
    { icon: ShieldCheck, title: "Sanitized suites", text: "Fresh towels, disposable essentials, and attached hot showers in every room." },
    { icon: Users, title: "Verified therapists", text: "Preview profiles beforehand and pick soft, medium, or firm pressure." },
    { icon: CreditCard, title: "No hidden fees", text: "Transparent rate locked on WhatsApp before you step out." },
    { icon: CalendarCheck, title: "Zero advance at outlet", text: "Inspect your room first and pay via UPI, cash, or card afterwards." },
  ],
  [
    { icon: ShieldCheck, title: "100% discrete setup", text: "Soundproof closed rooms with zero interruptions or walk-in crowding." },
    { icon: Users, title: "International team", text: "Certified Russian, Thai, and Indian professionals trained in safety." },
    { icon: CreditCard, title: "Clear rates", text: "₹1,499 welcome offer or fixed package rates—never inflated at reception." },
    { icon: CalendarCheck, title: "Flexible payments", text: "Pay conveniently by GPay, PhonePe, Paytm, card, or cash after completion." },
  ],
  [
    { icon: ShieldCheck, title: "Hotel-grade hygiene", text: "Spotless treatment tables, fresh sheets, and warm shower facilities." },
    { icon: Users, title: "Matched to your mood", text: "Tell us if your back hurts or you simply need calm—we pair you right." },
    { icon: CreditCard, title: "Honest billing", text: "What our concierge confirms on WhatsApp is the exact final bill." },
    { icon: CalendarCheck, title: "Pay post-session", text: "Zero upfront deposit required for outlet visits; settle up after relaxing." },
  ],
];

const VISIT_STEP_SETS = [
  [
    { time: "Before you come", title: "Send us a message", text: "A WhatsApp text is plenty. Mention the massage, time, and any therapist preference." },
    { time: "When you arrive", title: "Straight to your room", text: "We share the exact address once confirmed. You walk straight into a private room without waiting." },
    { time: "First few minutes", title: "A quick chat", text: "Your therapist asks which muscles feel stiff and whether you prefer light or firm pressure." },
    { time: "60 to 90 minutes", title: "The massage", text: "Warm oils, low lighting, and calm pacing so you can genuinely switch off." },
    { time: "Afterwards", title: "Take your time", text: "Use the attached hot shower, grab some water, and head out feeling lighter." },
  ],
  [
    { time: "Step 01", title: "Quick WhatsApp check", text: "Ask for open slots, preview available therapist options, and lock in your exact rate." },
    { time: "Step 02", title: "Discreet check-in", text: "No crowded waiting lobby. Our host guides you straight into a fresh, climate-controlled suite." },
    { time: "Step 03", title: "Customize pressure", text: "Share trouble spots—like upper back, calves, or lower lumbar—so the session fits you." },
    { time: "Step 04", title: "Unhurried therapy", text: "Full 60 or 90 minutes on the clock with soothing music and clean towels." },
    { time: "Step 05", title: "Shower & settle up", text: "Rinse off in a warm rain shower and pay comfortably via UPI, cash, or card afterwards." },
  ],
  [
    { time: "Booking", title: "Pick time & style", text: "Message +91 99901 93385 with your area and preferred therapy (outlet, home, or hotel)." },
    { time: "Arrival", title: "Meet your therapist", text: "Arrive at our nearby outlet and meet your therapist before starting—zero advance payment." },
    { time: "Setup", title: "Oil & scent check", text: "Pick neutral warm oil or essential oils like lavender and tell us your ideal firmness." },
    { time: "Session", title: "Complete stress relief", text: "Smooth, steady strokes relieve tired muscles while keeping the room peaceful and quiet." },
    { time: "Wrap-up", title: "Fresh & relaxed", text: "Take a warm shower, rest a minute with water, and return refreshed." },
  ],
  [
    { time: "1 · Message", title: "Confirm your slot", text: "Share your preferred time on WhatsApp. We confirm therapist availability within minutes." },
    { time: "2 · Check-in", title: "Private suite entry", text: "Walk directly into a sanitized private room ready with clean linen and warm ambiance." },
    { time: "3 · Preferences", title: "Brief consultation", text: "Point out stiff joints or sensitive areas so your therapist tailors every stroke." },
    { time: "4 · Therapy", title: "Full-length massage", text: "No rushed timers—enjoy calm, rhythmic bodywork from neck and shoulders down to your feet." },
    { time: "5 · Finish", title: "Hot shower & pay", text: "Clean up in an attached shower and settle the pre-confirmed rate after your session." },
  ],
];

function heroPhoto(loc) {
  const p = photos.find((x) => x.id === loc.hero) || photos[0];
  return { ...p, sm: `/images/gallery/${p.id}-sm.webp`, lg: `/images/gallery/${p.id}-lg.webp` };
}

export function locationFaqs(loc) {
  const home = loc.homeAreas ? ` anywhere in ${loc.homeAreas}` : "";
  const v = slugHash(loc.slug) % 4;
  const bookingQuestions = [
    {
      question: `How do I reserve a slot at your ${loc.short || loc.name} spa?`,
      answer: `Message us on WhatsApp or call +91 99901 93385 with your preferred therapy, timing, and whether you want an outlet visit ${loc.nearShort} or a therapist at home${home}. We confirm availability and final price right on the chat.`,
    },
    {
      question: `Do I need to pay an advance deposit for ${loc.name} bookings?`,
      answer: `No. Outlet bookings in ${loc.short || loc.name} follow a strict zero-advance policy. You inspect your private room, meet your therapist, and pay after your massage via UPI, cash, or card.`,
    },
    {
      question: `Can I preview therapist profiles before visiting in ${loc.name}?`,
      answer: `Yes. Message us on WhatsApp or join our Telegram channel (@luxuryrussianspa7) to check who is on shift in ${loc.name} today and lock in your slot before stepping out.`,
    },
    {
      question: `How fast can I book a same-day session in ${loc.short || loc.name}?`,
      answer: `Most slots in ${loc.name} can be confirmed within 15 to 20 minutes via WhatsApp (+91 99901 93385). Late evening and weekend sessions fill fast, so messaging an hour early helps.`,
    },
  ];
  const priceQuestions = [
    {
      question: `What are your massage charges in ${loc.name}?`,
      answer: `Our 60-minute outlet sessions in ${loc.name} are ${PRICES.outlet}, and our 120-minute 5-star hotel or in-room home spa packages are ${PRICES.fiveStar}. Zero hidden fees.`,
    },
    {
      question: `How much does a Russian or full body massage cost in ${loc.name}?`,
      answer: `A 60-minute Russian or full body massage at our ${loc.name} outlet is ${PRICES.outlet}, while 120-minute 5-star hotel or private home sessions are ${PRICES.fiveStar}. All rates are confirmed upfront on WhatsApp.`,
    },
    {
      question: `Is the ${loc.short || loc.name} spa rate fixed or are there extra charges?`,
      answer: `Every price is 100% fixed before you arrive: ${PRICES.outlet} for a 60-minute outlet session, and ${PRICES.fiveStar} for 5-star hotel or home service. Nothing extra is added at the counter.`,
    },
    {
      question: `What is included in the ₹1,499 outlet and ₹12,999 hotel packages in ${loc.name}?`,
      answer: `The ₹1,499 outlet package includes a 60-minute full body session in a private sanitized room with fresh linen, warm oil, and an attached hot shower. The ₹12,999 5-star hotel and home package covers a 120-minute luxury session with an international therapist.`,
    },
  ];
  const therapistQuestions = [
    {
      question: `Do you have Russian and foreign therapists in ${loc.name}?`,
      answer: `Yes. Alongside experienced Indian therapists, we offer Russian, foreign, and Thai specialists in ${loc.short || loc.name}. Mention your preferred therapist style on WhatsApp and we will confirm current availability.`,
    },
    {
      question: `Can I request a female therapist or choose pressure in ${loc.name}?`,
      answer: `Yes. Guests can pick soft, medium, or firm pressure and request a Russian, Thai, or Indian female therapist when messaging us for a ${loc.name} appointment.`,
    },
    {
      question: `Are couple massages and home visits available in ${loc.name}?`,
      answer: `Yes. Two therapists can attend both partners together in a private suite at our ${loc.short || loc.name} outlet, or visit your residence${home} with fresh towels and aromatic oils.`,
    },
    {
      question: `Where is your spa in ${loc.name} located and how do home visits work?`,
      answer: `Our ${loc.name} outlet is ${loc.nearLine}. We send the exact pin on WhatsApp once your slot is locked. Prefer staying in? A therapist reaches your home${home} with full supplies.`,
    },
  ];

  return [
    ...(loc.localFaqs || []),
    {
      question: `Where is Luxury Russian Spa in ${loc.name} located?`,
      answer: `We operate ${loc.nearLine}. Once you confirm your time on WhatsApp (+91 99901 93385), we send the exact location pin—or dispatch a therapist directly to your residence${home}.`,
    },
    priceQuestions[v],
    therapistQuestions[v],
    bookingQuestions[v],
  ];
}

export function locationSchemas(loc) {
  const url = `${SITE}/spa-in-${loc.slug}`;
  const image = `${SITE}${heroPhoto(loc).lg}`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: `Spa in ${loc.name}`, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${url}#service`,
      serviceType: "Spa and Massage Therapy",
      name: `Russian Spa & Body Massage in ${loc.name}`,
      url,
      image,
      description: loc.heroText,
      provider: {
        "@type": "Organization",
        name: "Luxury Russian Spa",
        url: `${SITE}/`,
        telephone: "+91-9990193385",
      },
      areaServed: [loc.name, ...loc.areas.slice(0, 8)],
      offers: [
        { "@type": "Offer", name: `Spa Outlet Body Massage (60 min) in ${loc.name}`, price: "1499", priceCurrency: "INR" },
        { "@type": "Offer", name: `5 Star Hotel & Home Spa (120 min) in ${loc.name}`, price: "12999", priceCurrency: "INR" },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: locationFaqs(loc).map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ];
}

// Renders the JSON-LD for a location page; used from each page.js
export function LocationSchemas({ loc }) {
  return locationSchemas(loc).map((s, i) => (
    <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
  ));
}

function WhatsAppButton({ locName = "", children = "Book on WhatsApp", className = "" }) {
  const url = locName
    ? `https://wa.me/919990193385?text=${encodeURIComponent(`Hi! I'd like to book a massage at your ${locName} spa. Please share available therapists and the ₹1499 first visit offer.`)}`
    : WHATSAPP_URL;
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2.5 rounded-full bg-primary px-8 py-4 text-sm font-semibold uppercase tracking-[0.08em] text-white shadow-lg shadow-primary/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-amber-800 ${className}`}
    >
      <FaWhatsapp className="size-5" /> {children}
    </a>
  );
}

export default function LocationPage({ loc }) {
  const id = loc.slug;
  const v = slugHash(id) % 4;
  const hero = heroPhoto(loc);
  const heroSrcSet = `${hero.sm} 700w, ${hero.lg} 1600w`;
  const faqs = locationFaqs(loc);
  const moods = [loc.localMood, ...MOOD_SETS[v]].filter(Boolean);
  const services = SERVICE_SETS[v];
  const therapists = THERAPIST_SETS[v];
  const promises = PROMISE_SETS[v];
  const visitSteps = VISIT_STEP_SETS[v];

  // Starts the hero image download from <head>, before the CSS is parsed
  preload(hero.sm, { as: "image", imageSrcSet: heroSrcSet, imageSizes: "100vw", fetchPriority: "high" });

  const heroChips = [
    { icon: MapPin, label: loc.chip },
    { icon: Home, label: "Home Visits Too" },
    { icon: Users, label: "Russian & Indian Therapists" },
    { icon: Clock, label: loc.open247 ? "Open 24/7" : "Bookings 24/7" },
  ];

  const quickFacts = [
    { value: PRICES.offer, label: "First Visit Offer", note: "Welcome massage rate" },
    loc.fact,
    { value: "60–120", label: "Minutes", note: "Pick your session" },
    { value: "₹0", label: "Hidden Charges", note: "Price fixed before you come" },
  ];

  const pricingPlans = [
    {
      title: "Spa Outlet",
      price: PRICES.outlet,
      period: "60 min",
      description: `At our ${loc.short || loc.name} outlet ${loc.nearShort}`,
      features: ["Full Body Oil, Cream or Dry Massage", "Private Sanitized Room", "Choice of Therapist", "Attached Hot Shower After"],
      icon: Sparkles,
      popular: true,
    },
    {
      title: "5 Star Hotel & Home Spa",
      price: PRICES.fiveStar,
      period: "120 min",
      description: `Luxury in-room hotel or home visit in ${loc.short || loc.name}`,
      features: ["International & Russian Therapists", "5-Star Hotel Suite or Home", "Aromatherapy Oils & Fresh Linen", "120 min Session"],
      icon: Star,
    },
  ];

  const therapistFallbacks = [
    `Many guests initially message asking for a Russian therapist in ${loc.name}, then discover we also have experienced Thai and Indian specialists on shift. Share whether you prefer slow oil work or deeper tissue pressure and we will match you cleanly.`,
    `At our ${loc.short || loc.name} spa, certified Russian, foreign, Thai, and Indian therapists handle everything from light relaxation to focused shoulder release—just tell us your preference before arrival.`,
    `Whether you want an international Russian therapist in ${loc.name} or a traditional Thai dry stretch session, we confirm who is free for your exact slot on WhatsApp before you leave home.`,
    `Our ${loc.short || loc.name} team blends classic Russian relaxation, steady deep tissue work, and oil-free Thai stretching so every visit fits how tired your body feels that day.`,
  ];

  const pickerSubtexts = [
    "Tap whatever matches how you feel today. We've put our honest suggestion next to each one.",
    "Pick your current mood below to see the session length and therapy style that works best.",
    "Not sure which massage fits? Choose one of the four options below for a quick recommendation.",
    "Select how your body feels right now and see what our therapists recommend most in this area.",
  ];

  const servicesSubtexts = [
    "Every massage happens in a private room at our outlet, or at your home. Tap one to read more.",
    "Quiet, sanitized private suites with attached hot showers—or comfortable doorstep visits at home.",
    "Compare our six core therapies below, each priced transparently with zero surprise counter fees.",
    "Choose from oil-based relaxation, oil-free Thai stretching, or two-therapist couple and sandwich sessions.",
  ];

  return (
    <main className="font-sans overflow-hidden">
      {/* 1. Hero */}
      <section aria-labelledby={`${id}-hero-title`} className="relative bg-dark">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={hero.sm}
          srcSet={heroSrcSet}
          sizes="100vw"
          alt={`Massage room at our spa in ${loc.name}`}
          width={hero.w}
          height={hero.h}
          fetchPriority="high"
          decoding="sync"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/70" aria-hidden="true" />

        <div className="relative max-w-5xl mx-auto px-5 md:px-10 pt-14 pb-36 md:pt-20 md:pb-44 text-center">
          <nav aria-label="Breadcrumb" className="mb-6 text-xs text-white/70">
            <a href="/" className="hover:text-secondary">Home</a>
            <span className="mx-2">/</span>
            <span className="text-white">Spa in {loc.name}</span>
          </nav>

          <span className="inline-flex items-center gap-2 rounded-full border border-secondary/60 bg-black/30 px-5 py-2 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-white">
            <Sparkles className="size-3.5 text-secondary" /> Luxury Spa in {loc.name} <Sparkles className="size-3.5 text-secondary" />
          </span>

          <h1
            id={`${id}-hero-title`}
            className="mt-6 font-title font-bold text-[40px] leading-[1.1] sm:text-6xl lg:text-7xl bg-gradient-to-b from-[#fff3e8] via-[#f6d2b4] to-[#e8a57a] bg-clip-text text-transparent drop-shadow-[0_2px_12px_rgba(0,0,0,0.35)]"
          >
            Russian Spa in {loc.name}
          </h1>

          <p className="mt-5 font-title text-lg sm:text-2xl text-white">{loc.tagline}</p>

          <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-secondary/20 border border-secondary/40 px-4 py-1.5 text-xs font-semibold text-secondary">
            <Sparkles className="size-3.5" /> First Visit Special Offer: Starting @ ₹1,499
          </div>

          <p className="mt-4 mx-auto max-w-2xl text-sm sm:text-base leading-relaxed text-white/85">{loc.heroText}</p>

          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
            <WhatsAppButton locName={loc.name} />
            <a
              href={PHONE_LINK}
              aria-label={`Call Luxury Russian Spa ${loc.name} at ${PHONE_LABEL}`}
              className="inline-flex items-center justify-center gap-2.5 rounded-full border-2 border-white/90 px-8 py-4 text-sm font-semibold uppercase tracking-[0.08em] text-white transition-all duration-300 hover:bg-white hover:text-ink"
            >
              <Phone className="size-4 text-secondary" /> {PHONE_LABEL}
            </a>
          </div>

          <ul className="mt-9 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-white/90">
            {heroChips.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2">
                <Icon className="size-4 text-secondary" /> {label}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Quick facts strip, overlapping the hero */}
      <div className="relative z-10 -mt-20 md:-mt-24 px-4 md:px-8">
        <dl className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-px overflow-hidden rounded-3xl bg-amber-100 shadow-[0_20px_50px_rgba(43,24,16,0.15)] ring-1 ring-amber-100">
          {quickFacts.map((f) => (
            <div key={f.label} className="bg-white p-5 md:p-7 text-center">
              <dt className="sr-only">{f.label}</dt>
              <dd>
                <span className="block font-title text-3xl md:text-4xl font-bold text-primary">{f.value}</span>
                <span className="mt-1 block text-sm font-semibold text-amber-900">{f.label}</span>
                <span className="block text-xs text-bodycolor">{f.note}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* 2. Intro + contact */}
      <section aria-labelledby={`${id}-intro-title`} className="bg-white py-16 md:py-24 px-4 md:px-8">
        <div className="max-w-6xl mx-auto grid gap-14 lg:grid-cols-2 lg:items-center">
          <div className="relative pb-16 pr-10 sm:pr-20">
            <div className="relative aspect-square overflow-hidden rounded-[28px] shadow-[0_20px_50px_rgba(43,24,16,0.18)]">
              <Image src="/images/luxurySpaRoom.jpg" alt={`Private treatment room at our spa in ${loc.name}`} fill sizes="(max-width:1024px) 90vw, 45vw" className="object-cover" />
            </div>
            <div className="absolute bottom-0 right-0 w-[48%] aspect-[4/5] overflow-hidden rounded-3xl border-[6px] border-white shadow-xl">
              <Image src="/images/spaexpert3.webp" alt={`Therapist at our ${loc.name} spa`} fill sizes="(max-width:1024px) 45vw, 22vw" className="object-cover" />
            </div>
            <span className="absolute left-5 top-5 rounded-full bg-white/90 px-4 py-2 text-xs font-bold uppercase tracking-wider text-primary shadow">
              {loc.badge}
            </span>
          </div>

          <div>
            <HomeHeading id={`${id}-intro-title`} align="left" eyebrow={`Massage in ${loc.short || loc.name}`} title="About Our Spa in" highlight={loc.name} className="!mb-6" />
            {loc.intro.map((p, i) => (
              <p key={i} className={`leading-relaxed text-bodycolor ${i ? "mt-4" : ""}`}>{p}</p>
            ))}

            <div className="mt-8 rounded-2xl bg-amber-50 p-5 ring-1 ring-amber-100">
              <p className="flex items-center gap-2 font-title text-lg font-bold text-amber-900">
                <Phone className="size-5 text-primary" /> {loc.short || loc.name} Spa Booking Number
              </p>
              <a href={PHONE_LINK} className="mt-2 block font-title text-3xl font-bold text-primary hover:underline">{PHONE_LABEL}</a>
              <p className="mt-2 text-sm text-bodycolor">
                Calls and WhatsApp both connect to our 24/7 desk. Message your preferred timing and receive the exact {loc.short || loc.name} pin right after slot confirmation.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#15803d] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#166534]">
                  <FaWhatsapp /> WhatsApp
                </a>
                <a href={PHONE_LINK} className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-primary ring-1 ring-amber-200 transition-colors hover:bg-primary hover:text-white">
                  <Phone className="size-4" /> Call Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2B. Local Neighbourhood Guide (Unique per outlet) */}
      {loc.localGuide && (
        <section aria-labelledby={`${id}-guide-title`} className="bg-amber-50/40 py-14 md:py-16 px-4 md:px-8 border-y border-amber-100">
          <div className="max-w-5xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
              Local Guide · {loc.badge}
            </span>
            <h2 id={`${id}-guide-title`} className="mt-2 font-title text-2xl sm:text-3xl font-bold text-amber-900">
              {loc.localGuide.heading}
            </h2>
            <div className="mt-4 grid gap-6 md:grid-cols-2">
              {loc.localGuide.paras.map((para, idx) => (
                <p key={idx} className="text-sm sm:text-base leading-relaxed text-bodycolor">
                  {para}
                </p>
              ))}
            </div>
            {loc.specialtyLink && (
              <div className="mt-6 inline-flex flex-wrap items-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm ring-1 ring-amber-200 shadow-sm">
                <span className="font-semibold text-amber-900">{loc.specialtyLink.label}:</span>
                <a href={loc.specialtyLink.href} className={linkClass}>
                  {loc.specialtyLink.text} &rarr;
                </a>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 3. Massage picker */}
      <section aria-labelledby={`${id}-picker-title`} className="bg-[#fffaf5] py-16 md:py-20 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <HomeHeading id={`${id}-picker-title`} eyebrow="Not Sure What to Book?" title="Which Massage Should" highlight="You Book?" text={pickerSubtexts[v]} />
          <MassagePicker moods={moods} defaultId={moods[0].id} />
        </div>
      </section>

      {/* 4. Services */}
      <section aria-labelledby={`${id}-services-title`} className="bg-white py-16 md:py-20 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <HomeHeading
            id={`${id}-services-title`}
            eyebrow={`Body Spa in ${loc.name}`}
            title={`Body Massage in ${loc.short || loc.name}:`}
            highlight="Our Menu"
            text={servicesSubtexts[v]}
          />
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map(({ title, text, time, href }, i) => (
              <li key={title}>
                <a href={href} className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-amber-50 p-6 ring-1 ring-amber-100 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_20px_45px_rgba(43,24,16,0.12)] hover:ring-amber-300">
                  {/* Decorative big number drawn by CSS so it is not read as low-contrast text */}
                  <span data-n={String(i + 1).padStart(2, "0")} className="absolute -right-2 -top-4 font-title text-7xl font-bold text-amber-200/60 transition-colors before:content-[attr(data-n)] group-hover:text-amber-200" aria-hidden="true" />
                  <span className="relative inline-flex w-max items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-amber-700 ring-1 ring-amber-200">
                    <Clock className="size-3" /> {time}
                  </span>
                  <span className="relative mt-4 block font-title text-xl font-bold text-amber-900 group-hover:text-primary">{title}</span>
                  <span className="relative mt-2 flex-1 text-sm text-bodycolor">{text}</span>
                  <span className="relative mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                    About {title} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-center text-sm text-bodycolor">
            Want the full list? Have a look at all our <a href="/massage-in-delhi" className={linkClass}>massage services</a>.
          </p>
        </div>
      </section>

      {/* 5. Therapists */}
      <section aria-labelledby={`${id}-russian-title`} className="relative overflow-hidden bg-dark py-16 md:py-24 px-4 md:px-8">
        <Image src="/images/hb3.webp" alt="" fill sizes="100vw" className="object-cover opacity-15" aria-hidden="true" />
        <div className="relative max-w-6xl mx-auto grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <HomeHeading light id={`${id}-russian-title`} align="left" eyebrow={`Russian Spa in ${loc.short || loc.name}`} title="Russian, Thai or Indian?" highlight="You Choose" className="!mb-6" />
            <p className="leading-relaxed text-white/80">
              {loc.therapistCopy || therapistFallbacks[v]}
            </p>
            <WhatsAppButton className="mt-8 !bg-secondary !text-dark hover:!bg-white">Pick My Therapist</WhatsAppButton>
          </div>
          <ul className="grid grid-cols-2 gap-4">
            {therapists.map((t) => (
              <li key={t.name} className="rounded-3xl bg-white/5 p-6 ring-1 ring-white/10 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 hover:ring-secondary/50">
                <span className="flex size-11 items-center justify-center rounded-full bg-secondary/15 text-secondary">
                  <Users className="size-5" />
                </span>
                <p className="mt-4 font-title text-xl font-bold text-white">{t.name}</p>
                <p className="text-xs uppercase tracking-wider text-white/60">Therapist</p>
                <p className="mt-3 text-sm text-white/80">{t.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 6. Pricing */}
      <section id="pricing" aria-labelledby={`${id}-pricing-title`} className="bg-white py-16 md:py-20 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <HomeHeading
            id={`${id}-pricing-title`}
            eyebrow="Clear Prices"
            title="Spa Price"
            highlight={`in ${loc.name}`}
            text={
              <>
                Transparent rates with our ₹1,499 first visit welcome offer, and nothing added at the end. What we quote on WhatsApp is what you pay. Every rate is also
                on our <a href="/spa-price-in-delhi" className={linkClass}>spa price in Delhi</a> page.
              </>
            }
          />
          <div className="max-w-4xl mx-auto grid gap-8 md:grid-cols-2 md:items-stretch">
            {pricingPlans.map(({ title, price, period, description, features, icon: Icon, popular }) => (
              <div key={title} className={`relative flex flex-col rounded-3xl p-8 transition-transform duration-300 hover:-translate-y-1 ${popular ? "bg-dark text-white shadow-[0_25px_60px_rgba(43,24,16,0.35)] md:-my-4 md:py-12" : "bg-amber-50 ring-1 ring-amber-100"}`}>
                {popular && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-secondary px-4 py-1 text-[11px] font-bold uppercase tracking-wider text-dark">Most Popular</span>
                )}
                <span className={`flex size-12 items-center justify-center rounded-xl ${popular ? "bg-white/10 text-secondary" : "bg-white text-primary"}`}>
                  <Icon className="size-6" />
                </span>
                <h3 className={`mt-5 font-title text-2xl font-bold ${popular ? "text-white" : "text-amber-900"}`}>{title}</h3>
                <p className={`mt-1 text-sm ${popular ? "text-white/70" : "text-bodycolor"}`}>{description}</p>
                <p className="mt-6 flex items-end gap-2">
                  <span className={`font-title text-4xl font-bold ${popular ? "text-secondary" : "text-primary"}`}>{price}</span>
                  <span className={`pb-1 text-sm ${popular ? "text-white/60" : "text-bodycolor"}`}>/ {period}</span>
                </p>
                <ul className="mt-6 flex-1 space-y-3">
                  {features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm">
                      <Check className={`size-4 shrink-0 ${popular ? "text-secondary" : "text-primary"}`} strokeWidth={3} />
                      <span className={popular ? "text-white/90" : "text-amber-900"}>{f}</span>
                    </li>
                  ))}
                </ul>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={`mt-8 inline-flex items-center justify-center gap-2 rounded-full py-3.5 text-sm font-semibold transition-colors duration-300 ${popular ? "bg-secondary text-dark hover:bg-white" : "bg-white text-primary ring-1 ring-amber-200 hover:bg-primary hover:text-white"}`}>
                  <FaWhatsapp className="size-4" /> Book Now
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Your visit, step by step */}
      <section aria-labelledby={`${id}-visit-title`} className="bg-cream py-16 md:py-20 px-4 md:px-8">
        <div className="max-w-4xl mx-auto">
          <HomeHeading id={`${id}-visit-title`} eyebrow="First Time Here?" title="What Your Visit" highlight="Looks Like" text="Plenty of our guests have never been to a spa before. This is roughly how it goes, from the first message to walking back out." />
          <ol className="relative space-y-6 border-l-2 border-dashed border-amber-300 pl-8 md:pl-10">
            {visitSteps.map((s, i) => (
              <li key={s.title} className="relative">
                <span className="absolute -left-[49px] md:-left-[57px] top-1 flex size-8 items-center justify-center rounded-full bg-primary font-title text-sm font-bold text-white ring-4 ring-cream">{i + 1}</span>
                <div className="rounded-2xl bg-white p-5 md:p-6 shadow-[0_6px_20px_rgba(43,24,16,0.06)]">
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-700">{s.time}</span>
                  <h3 className="mt-1 font-title text-xl font-bold text-amber-900">{s.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-bodycolor">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 8. Area + getting here */}
      <section aria-labelledby={`${id}-area-title`} className="bg-white py-16 md:py-20 px-4 md:px-8">
        <div className="max-w-5xl mx-auto">
          <HomeHeading
            id={`${id}-area-title`}
            eyebrow={`Spa Near Me in ${loc.short || loc.name}`}
            title="Areas We"
            highlight="Cover"
            text={`Visit our outlet ${loc.nearShort}, or book a home massage in any of these areas. Not listed? Ask us anyway.`}
          />
          <ul className="flex flex-wrap justify-center gap-2.5">
            {loc.areas.map((a) => (
              <li key={a} className="flex items-center gap-1.5 rounded-full bg-amber-50 px-4 py-2 text-sm font-medium text-amber-900 ring-1 ring-amber-100">
                <MapPin className="size-3.5 text-primary" /> {a}
              </li>
            ))}
          </ul>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {loc.gettingHere.map(({ icon, title, text }) => {
              const Icon = ICONS[icon] || MapPin;
              return (
                <div key={title} className="rounded-3xl bg-amber-50 p-7 ring-1 ring-amber-100">
                  <span className="flex size-12 items-center justify-center rounded-2xl bg-white text-primary shadow-sm">
                    <Icon className="size-6" />
                  </span>
                  <h3 className="mt-5 font-title text-xl font-bold text-amber-900">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-bodycolor">{text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. Promises */}
      <section aria-labelledby={`${id}-promise-title`} className="bg-[#fffaf5] py-16 md:py-20 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <HomeHeading id={`${id}-promise-title`} eyebrow="Why Guests Come Back" title="Looking for the Best Spa" highlight={`in ${loc.short || loc.name}?`} text="We'll leave the verdict to you. Here's what we promise on every booking, though." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {promises.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-3xl bg-white p-7 text-center shadow-[0_10px_30px_rgba(43,24,16,0.06)] ring-1 ring-amber-100 transition-transform duration-300 hover:-translate-y-1">
                <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-primary text-white shadow-lg shadow-primary/30">
                  <Icon className="size-6" />
                </span>
                <h3 className="mt-5 font-title text-lg font-bold text-amber-900">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-bodycolor">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Nearby outlets */}
      <section aria-labelledby={`${id}-nearby-title`} className="bg-white py-16 md:py-20 px-4 md:px-8">
        <div className="max-w-5xl mx-auto">
          <HomeHeading id={`${id}-nearby-title`} eyebrow={`Spa Near ${loc.name}`} title={`Not in ${loc.short || loc.name} Today?`} highlight="Try These" text="If another part of the city is closer, one of these outlets might suit you better." />
          <ul className="grid gap-4 sm:grid-cols-2">
            {loc.nearby.map(({ area, note, href }) => (
              <li key={href}>
                <a href={href} className="group flex items-center gap-4 rounded-2xl bg-white p-5 ring-1 ring-amber-100 shadow-[0_4px_16px_rgba(43,24,16,0.05)] transition-all duration-300 hover:-translate-y-0.5 hover:ring-amber-300">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-amber-100 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                    <MapPin className="size-5" />
                  </span>
                  <span className="flex-1">
                    <span className="block font-title text-lg font-bold text-amber-900">Spa in {area}</span>
                    <span className="text-xs text-bodycolor">{note}</span>
                  </span>
                  <ArrowRight className="size-4 text-primary transition-transform group-hover:translate-x-1" />
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-center text-sm text-bodycolor">
            <a href="/outlets" className={linkClass}>See all our outlets</a> or browse the <a href="/gallery" className={linkClass}>spa gallery</a>.
          </p>
        </div>
      </section>

      {/* 11. FAQ */}
      <section aria-labelledby={`${id}-faq-title`} className="bg-[#fffaf5] py-16 md:py-20 px-4 md:px-8">
        <div className="max-w-4xl mx-auto">
          <HomeHeading id={`${id}-faq-title`} eyebrow="Questions? We're Here To Help" title={`Spa in ${loc.name}`} highlight="FAQs" />
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <details key={faq.question} open={i === 0} className="group rounded-2xl bg-white ring-1 ring-amber-100 transition-shadow open:shadow-[0_10px_30px_rgba(43,24,16,0.08)]">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 md:p-6 [&::-webkit-details-marker]:hidden">
                  <span className="flex items-center gap-4">
                    <span className="font-title text-lg font-bold text-amber-700">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="font-sans text-base font-semibold text-amber-900">{faq.question}</h3>
                  </span>
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-amber-50 text-primary ring-1 ring-amber-200 transition-transform duration-300 group-open:rotate-45 group-open:bg-primary group-open:text-white">
                    <Plus className="size-4" />
                  </span>
                </summary>
                <p className="px-5 pb-6 pl-[3.75rem] text-sm leading-relaxed text-bodycolor md:px-6 md:pl-[4.25rem]">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Final CTA */}
      <section aria-labelledby={`${id}-cta-title`} className="relative overflow-hidden bg-dark py-16 md:py-20 px-4 md:px-8">
        <Image src="/images/gallery/g02-lg.webp" alt="" fill sizes="100vw" className="object-cover opacity-20" aria-hidden="true" />
        <div className="relative max-w-3xl mx-auto text-center">
          <HomeHeading
            light
            id={`${id}-cta-title`}
            eyebrow="Book Today"
            title="Free This Evening?"
            highlight="Let's Book It"
            text="Drop us a WhatsApp with a time and the massage you'd like, and tell us if it's the outlet or your place. We usually reply within a few minutes with your therapist and the price."
            className="!mb-8"
          />
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <WhatsAppButton className="!bg-[#15803d] hover:!bg-[#166534] !shadow-black/30" />
            <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#1d6fa5] px-8 py-4 text-sm font-semibold uppercase tracking-[0.08em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#185d8a]">
              <FaTelegramPlane className="size-5" /> Chat on Telegram
            </a>
            <a href={PHONE_LINK} className="inline-flex items-center justify-center gap-2.5 rounded-full border-2 border-white/80 px-8 py-4 text-sm font-semibold uppercase tracking-[0.08em] text-white transition-all duration-300 hover:bg-white hover:text-ink">
              <Phone className="size-4" /> Call Now
            </a>
          </div>
          <p className="mt-6 flex items-center justify-center gap-2 text-xs text-white/60">
            <CalendarCheck className="size-4" /> No advance payment for outlet bookings
          </p>
        </div>
      </section>

      <WhatsappFloat />
    </main>
  );
}
