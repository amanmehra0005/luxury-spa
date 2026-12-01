// Content for the neighbourhood pages rendered by LocationPage.jsx. Landmarks and coverage come from what each
// page already said; no street addresses, since the exact location is shared on WhatsApp after booking.

const L = {
  "karol-bagh": {
    name: "Karol Bagh",
    hero: "g03",
    chip: "Near Karol Bagh Metro",
    tagline: "Near Karol Bagh Metro · Central Delhi · From ₹1,499",
    heroText:
      "Ajmal Khan Road on a Saturday, Gaffar Market crowds, and the Blue Line packed both ways. If that's your week, you've earned an hour lying down. Our spa is a short walk from Karol Bagh Metro, or we'll come to you.",
    badge: "Central Delhi",
    nearLine: "a short walk from Karol Bagh Metro Station on the Blue Line",
    nearShort: "near Karol Bagh Metro",
    fact: { value: "Blue Line", label: "Metro Access", note: "Karol Bagh station" },
    intro: [
      "Karol Bagh is one of the busiest shopping areas in Delhi, and most people who find us are either shopping there, working nearby or staying in one of the hotels around Pusa Road. What they want is simple: a clean private room, a therapist who listens, and a price they know before walking in.",
      "That's how we run things. Many of our most experienced deep tissue therapists work at this outlet, and guests come over from Rajendra Place, Patel Nagar and Jhandewalan too. If you're at a hotel in the area, we can come straight to your room.",
    ],
    localMood: {
      id: "shopping",
      label: "Tired after Ajmal Khan Road",
      emoji: "🛍️",
      pick: "Thai Massage",
      time: "60 min",
      why: "A few hours of shopping is hard on the legs. Thai massage stretches you out on a mat, with no oil and no shower needed after.",
      points: ["Good for legs, hips and lower back", "Done by our Thai therapists", "Finished in an hour"],
      href: "/thai-massage-in-delhi",
    },
    localFaqs: [
      {
        question: "Do you do deep tissue massage in Karol Bagh?",
        answer:
          "Yes, and it's one of the most booked massages here. Our Karol Bagh outlet has many of our most experienced deep tissue therapists. You can read more on our deep tissue massage in Karol Bagh page.",
      },
      {
        question: "Are hotels on Pusa Road and Karol Bagh covered for room visits?",
        answer:
          "Yes. Guests staying near Pusa Road, Rajendra Place, or Karol Bagh Metro can request an in-room massage delivered with sanitized linens and oils within 20 minutes.",
      },
    ],
    localGuide: {
      heading: "Wellness & Body Spa Guide for Karol Bagh Visitors",
      paras: [
        "Between walking Ajmal Khan Road, picking up electronics at Gaffar Market, or commuting via the Blue Line, your lower back and feet take a beating in Central Delhi. Our Karol Bagh suites give shoppers and office staff from Rajendra Place and Patel Nagar a calm escape right off the main road.",
        "Deep tissue and traditional Thai sessions are our top picks here because they loosen tight calves and neck knots quickly. If you are staying at a hotel along Pusa Road after corporate travel, our therapists also deliver private 90-minute sessions straight to your room.",
      ],
    },
    therapistCopy:
      "In Karol Bagh, most guests ask for firm muscle relief after long market hours or desk shifts in Rajendra Place. Alongside certified Russian therapists for gentle full-body relaxation, our experienced Thai and deep-tissue specialists are stationed here daily.",
    specialtyLink: {
      label: "Popular in Central Delhi",
      text: "Explore Deep Tissue Massage in Karol Bagh",
      href: "/deep-tissue-massage-in-karol-bagh",
    },
    areas: ["Karol Bagh", "Ajmal Khan Road", "Pusa Road", "Rajendra Place", "Patel Nagar", "Jhandewalan", "Dev Nagar", "Naraina", "Paharganj", "Old Rajinder Nagar"],
    gettingHere: [
      { icon: "train", title: "By Metro", text: "Karol Bagh station on the Blue Line is the closest. Rajendra Place and Jhandewalan are one stop either side." },
      { icon: "car", title: "By Car", text: "Parking around the markets is tough on weekends and evenings. A weekday afternoon is much easier if you're driving." },
      { icon: "clock", title: "Best Time", text: "Weekday afternoons are the quietest. After 7 pm and on weekends we fill up, so message a few hours ahead." },
    ],
    nearby: [
      { area: "Paharganj", note: "Near New Delhi station", href: "/spa-in-paharganj" },
      { area: "Connaught Place", note: "At The Park hotel", href: "/spa-in-connaught-place" },
      { area: "Rajouri Garden", note: "West Delhi", href: "/spa-in-rajouri-garden" },
      { area: "Punjabi Bagh", note: "On Club Road", href: "/spa-in-punjabi-bagh" },
    ],
    homeAreas: "Central Delhi",
    postalCode: "110005",
  },

  "paschim-vihar": {
    name: "Paschim Vihar",
    hero: "g04",
    chip: "Near Paschim Vihar Metro",
    tagline: "Near the Blue Line · West Delhi · From ₹1,499",
    heroText:
      "Paschim Vihar is quiet and green, until you have to drive out of it in the evening. Skip the trip. Our spa is close to the Paschim Vihar metro stations, and we also send therapists to homes across West Delhi.",
    badge: "West Delhi",
    nearLine: "close to Paschim Vihar East and West metro stations on the Blue Line",
    nearShort: "near the Paschim Vihar metro stations",
    fact: { value: "Blue Line", label: "Metro Access", note: "Paschim Vihar East & West" },
    intro: [
      "Most of our Paschim Vihar guests are local families and people working from home who want a proper break without travelling across the city. So we keep it simple: private rooms, your choice of therapist, and a fixed price confirmed on WhatsApp before you come.",
      "Guests also come over from Rani Bagh, Peeragarhi, Meera Bagh and Madipur. And if leaving home is the hard part, we can bring the massage to you anywhere in West Delhi.",
    ],
    localFaqs: [
      {
        question: "Can I book a doorstep home massage in Paschim Vihar?",
        answer:
          "Yes. Our therapists visit residences across A, B, and C blocks in Paschim Vihar, Sunder Vihar, and Mianwali Nagar with fresh towels and warm essential oils.",
      },
      {
        question: "Which metro station is closest to your Paschim Vihar spa?",
        answer:
          "Both Paschim Vihar East and Paschim Vihar West stations on the Green Line / nearby Blue Line corridors are within quick reach, and Peeragarhi Chowk is just minutes away.",
      },
    ],
    localGuide: {
      heading: "Quiet Recovery Without Crossing Outer Ring Road",
      paras: [
        "Living in a peaceful residential pocket like Paschim Vihar or Sunder Vihar shouldn't mean driving an hour into South Delhi just to find a hygienic spa. Our West Delhi setup brings clean, soundproof treatment rooms right near Jwala Heri Market and Peeragarhi.",
        "Weekday mornings and afternoons are especially relaxed here for working-from-home professionals seeking Swedish oil or neck-and-shoulder therapy. Prefer zero travel? Book a 90-minute doorstep session and our therapist comes straight to your residence.",
      ],
    },
    therapistCopy:
      "Paschim Vihar visitors usually want quiet, unhurried recovery from work-from-home posture strain or Ring Road commutes. Choose between certified Russian therapists for smooth flowing strokes or seasoned Indian specialists trained in deep muscular relief.",
    areas: ["Paschim Vihar", "Rani Bagh", "Peeragarhi", "Meera Bagh", "Madipur", "Punjabi Bagh", "Sunder Vihar", "Jwala Heri", "Mianwali Nagar"],
    gettingHere: [
      { icon: "train", title: "By Metro", text: "Paschim Vihar East and West stations on the Blue Line are both close. Peeragarhi is the next stop out." },
      { icon: "car", title: "By Car", text: "Outer Ring Road gets slow in the evening rush. If you're driving, a late morning or early afternoon is easiest." },
      { icon: "clock", title: "Best Time", text: "Weekdays are calm. Weekend afternoons are popular with families, so book a few hours ahead." },
    ],
    nearby: [
      { area: "Punjabi Bagh", note: "On Club Road", href: "/spa-in-punjabi-bagh" },
      { area: "Rajouri Garden", note: "Near City Square Mall", href: "/spa-in-rajouri-garden" },
      { area: "Janakpuri", note: "West Delhi", href: "/spa-in-janakpuri" },
      { area: "Pitampura", note: "North Delhi", href: "/spa-in-pitampura" },
    ],
    homeAreas: "West Delhi",
    postalCode: "110063",
  },

  mahipalpur: {
    name: "Mahipalpur",
    hero: "g07",
    open247: true,
    chip: "Minutes From IGI Airport",
    tagline: "Near IGI Airport · Open 24/7 · From ₹1,499",
    heroText:
      "Landed at 2 a.m. with a stiff back? Waiting out a long layover? Our Mahipalpur spa is open 24/7, a few minutes from the airport, and if you're in one of the NH8 hotels, we can come up to your room.",
    badge: "Open 24/7",
    nearLine: "in the NH8 hotel belt, a few minutes from IGI Airport Terminal 3",
    nearShort: "near IGI Airport",
    fact: { value: "24/7", label: "Open", note: "Even after a late flight" },
    intro: [
      "Mahipalpur is mostly hotels and travellers, so we run this outlet around the clock. Plenty of our guests walk in straight from the airport, and many more book us to their hotel room so they don't have to go anywhere at all.",
      "Our Russian therapists are especially popular here. Whether you're on a layover, just landed, or catching an early flight, send us a message and we'll tell you how soon we can fit you in.",
    ],
    localMood: {
      id: "flight",
      label: "Just got off a long flight",
      emoji: "✈️",
      pick: "Russian Full Body Massage",
      time: "60–90 min",
      why: "Hours in an airline seat leave your back and legs stiff. A Russian full body massage with long, flowing strokes is what most travellers here ask for.",
      points: ["Done by a Russian therapist", "At our outlet or in your hotel room", "Open through the night"],
      href: "/full-body-massage-in-delhi",
    },
    localFaqs: [
      {
        question: "Are you really open 24/7 in Mahipalpur?",
        answer:
          "Yes. Our Mahipalpur outlet is open around the clock because so many of our guests arrive on late flights. It's still worth messaging before you come so we can have your therapist ready.",
      },
      {
        question: "How quickly can a therapist reach NH8 hotels near IGI Airport?",
        answer:
          "Our outlet sits right in the Mahipalpur–NH8 hotel corridor, so therapists typically arrive at Mahipalpur and Aerocity hotels within 15 to 20 minutes of confirmation.",
      },
    ],
    localGuide: {
      heading: "24/7 Jet-Lag & Layover Recovery Right Off NH8",
      paras: [
        "Mahipalpur serves thousands of flyers catching red-eye arrivals and early departures at Indira Gandhi International Airport Terminal 3. Whether you are resting between domestic connections or staying along the NH8 hotel stretch, our round-the-clock slots stay open when ordinary city spas have shut.",
        "Every suite features an attached hot rain shower so you can wash off flight exhaustion before slipping back into travel clothes. Guests staying nearby can also request quick 90- or 120-minute room visits without stepping into highway traffic.",
      ],
    },
    therapistCopy:
      "Mahipalpur is one of our busiest hubs for late-night international flyers requesting Russian and foreigner therapists. Tell us your landing time or hotel room number on WhatsApp and we arrange the right therapist immediately.",
    areas: ["Mahipalpur", "NH8", "IGI Airport", "Aerocity", "Rangpuri", "Samalka", "Vasant Kunj", "Dwarka", "Palam"],
    gettingHere: [
      { icon: "plane", title: "From the Airport", text: "Terminal 3 is a few minutes away by cab. If you're on a layover, message us when you land and we'll tell you the quickest route." },
      { icon: "hotel", title: "From a Hotel", text: "Staying in one of the Mahipalpur or Aerocity hotels? Send your hotel and room number and we'll come up to you." },
      { icon: "clock", title: "Best Time", text: "Any time, really. Late nights are surprisingly busy because of flights, so a quick message first helps." },
    ],
    nearby: [
      { area: "Aerocity", note: "Next door, near the airport", href: "/spa-in-aerocity" },
      { area: "Vasant Kunj", note: "South Delhi", href: "/spa-in-vasant-kunj" },
      { area: "Dwarka", note: "South-west Delhi", href: "/spa-in-dwarka" },
      { area: "Gurgaon", note: "Delhi NCR", href: "/spa-in-gurgaon" },
    ],
    homeAreas: "Mahipalpur, Aerocity and Vasant Kunj",
    postalCode: "110037",
  },

  paharganj: {
    name: "Paharganj",
    hero: "g08",
    chip: "Near New Delhi Station",
    tagline: "Near New Delhi Railway Station · Main Bazaar · From ₹1,499",
    heroText:
      "Just got off an overnight train? Waiting for an evening departure? Our Paharganj spa is a short walk from New Delhi Railway Station and Main Bazaar, so you can drop your bag and lie down for an hour.",
    badge: "Near the Station",
    nearLine: "a short walk from New Delhi Railway Station and Main Bazaar",
    nearShort: "near New Delhi Railway Station",
    fact: { value: "Station", label: "Walking Distance", note: "New Delhi Railway Station" },
    intro: [
      "Paharganj is full of travellers, and a lot of our guests come to us between trains or after a long day of sightseeing. We keep it easy: private rooms, a therapist you choose, and a fixed price confirmed before you arrive.",
      "If you're staying at a hotel in Paharganj or Connaught Place, we can come to your room instead. Our booking desk answers messages 24 hours a day.",
    ],
    localMood: {
      id: "train",
      label: "Overnight train, stiff back",
      emoji: "🚆",
      pick: "Full Body Massage",
      time: "60–90 min",
      why: "A night in a train berth does your back no favours. A full body massage with warm oil is the quickest way to feel human again before your next plan.",
      points: ["Short walk from the station", "Hot shower after", "Fits between trains"],
      href: "/full-body-massage-in-delhi",
    },
    localFaqs: [
      {
        question: "Can I visit between trains at New Delhi Railway Station?",
        answer:
          "Yes. We are a short walk from the Paharganj exit of New Delhi Railway Station. A 60-minute massage plus hot shower easily fits into a 2-hour station layover.",
      },
      {
        question: "Do you offer hotel visits in Paharganj Main Bazaar?",
        answer:
          "Yes, our certified therapists serve boutique hotels around Main Bazaar, Arakashan Road, and Ramakrishna Ashram Marg upon quick WhatsApp confirmation.",
      },
    ],
    localGuide: {
      heading: "Refresh Between Trains Near New Delhi Railway Station",
      paras: [
        "After a long overnight train journey or a full day navigating Old Delhi and Chandni Chowk, stepping off at New Delhi Railway Station often leaves your back aching and joints stiff. Our Paharganj location gives transit passengers a spotless private room with a hot shower steps away from Main Bazaar.",
        "Instead of waiting at crowded station lounges, you can pre-book a morning or afternoon slot on WhatsApp, check in discreetly, enjoy warm-oil full body or Thai stretching therapy, and leave completely refreshed for your onward trip.",
      ],
    },
    therapistCopy:
      "Travelers arriving in Paharganj appreciate transparent pricing and immediate relief from travel stiffness. Both Russian full-body relaxation specialists and firm-pressure Indian and Thai therapists are available around the clock.",
    areas: ["Paharganj", "Main Bazaar", "New Delhi Railway Station", "Ramakrishna Ashram Marg", "Connaught Place", "Karol Bagh", "Jhandewalan", "Chandni Chowk"],
    gettingHere: [
      { icon: "train", title: "By Metro or Train", text: "New Delhi station (Yellow Line and Airport Express) and Ramakrishna Ashram Marg (Blue Line) are both a short walk." },
      { icon: "hotel", title: "From Your Hotel", text: "Staying nearby? Share your hotel and room number and the therapist can come to you instead." },
      { icon: "clock", title: "Best Time", text: "Mornings and afternoons are easiest. Evenings get busy with travellers, so message a little ahead." },
    ],
    nearby: [
      { area: "Connaught Place", note: "At The Park hotel", href: "/spa-in-connaught-place" },
      { area: "Karol Bagh", note: "One metro stop away", href: "/spa-in-karol-bagh" },
      { area: "Lajpat Nagar", note: "South Delhi", href: "/spa-in-lajpat-nagar" },
      { area: "Aerocity", note: "Near the airport", href: "/spa-in-aerocity" },
    ],
    homeAreas: "Central Delhi",
    postalCode: "110055",
  },

  rohini: {
    name: "Rohini",
    hero: "g10",
    chip: "Near Rohini Metro",
    tagline: "Near the Red Line · All Sectors · From ₹1,499",
    heroText:
      "Rohini is big, and getting across it in the evening takes forever. Our spa is close to Rohini Metro and City Centre Mall, and we also send therapists to homes in every sector.",
    badge: "North West Delhi",
    nearLine: "close to Rohini Metro Station on the Red Line and a short distance from City Centre Mall",
    nearShort: "near Rohini Metro",
    fact: { value: "All", label: "Sectors Covered", note: "Outlet or at home" },
    intro: [
      "Rohini guests usually want two things: a spa they can reach without crossing half of North Delhi, and a price they know in advance. Our outlet near Rohini Metro covers the first, and we confirm the price on WhatsApp before you book.",
      "We get bookings from Sector 3, 7, 16, 17 and 24, and from Prashant Vihar and Shalimar Bagh too. If you'd rather stay in, a therapist can come to your home.",
    ],
    localFaqs: [
      {
        question: "Is there a spa near City Centre Mall, Rohini?",
        answer:
          "Yes. Our Rohini outlet is a short distance from City Centre Mall and Rohini Metro on the Red Line, so it's easy to drop in after shopping. We send the exact location on WhatsApp when you book.",
      },
      {
        question: "Which sectors in Rohini are covered for home visits?",
        answer:
          "Our therapists cover Sectors 3, 7, 9, 11, 16, 17, 24, Rithala, and Prashant Vihar for hygienic in-home massage bookings with all supplies included.",
      },
    ],
    localGuide: {
      heading: "Every Rohini Sector Covered — Outlet & Home Visits",
      paras: [
        "Because Rohini stretches all the way from Sector 3 and Pitampura border to Sector 24 and Rithala, evening cross-sector traffic can wear you out. Our outlet near Rohini West / East Metro and City Centre Mall sits on a convenient Red Line hub for quick drop-ins.",
        "Guests living in gated societies across Sectors 7, 16, 17, and 24 frequently book our 90-minute doorstep sessions in the evening so they can unwind in total comfort without getting back into traffic.",
      ],
    },
    therapistCopy:
      "Across Rohini and Prashant Vihar, guests book everything from calming weekend aromatherapy to deep back work after long commutes. Our roster pairs skilled Russian relaxation specialists with experienced Indian and Thai therapists.",
    areas: ["Rohini Sector 3", "Sector 7", "Sector 16", "Sector 17", "Sector 24", "City Centre Mall", "Rithala", "Prashant Vihar", "Shalimar Bagh", "Pitampura"],
    gettingHere: [
      { icon: "train", title: "By Metro", text: "Rohini East, Rohini West and Rithala on the Red Line are all close. Pick whichever is nearest to you." },
      { icon: "car", title: "By Car", text: "Parking near the mall fills up on weekends. Weekday afternoons are easiest if you're driving." },
      { icon: "clock", title: "Best Time", text: "Weekday afternoons are quiet. Evenings and Sundays fill up fast, so message us a few hours before." },
    ],
    nearby: [
      { area: "Pitampura", note: "Near NSP", href: "/spa-in-pitampura" },
      { area: "Punjabi Bagh", note: "West Delhi", href: "/spa-in-punjabi-bagh" },
      { area: "Paschim Vihar", note: "West Delhi", href: "/spa-in-paschim-vihar" },
      { area: "Karol Bagh", note: "Central Delhi", href: "/spa-in-karol-bagh" },
    ],
    homeAreas: "Rohini and North West Delhi",
    postalCode: "110085",
  },

  janakpuri: {
    name: "Janakpuri",
    hero: "g11",
    chip: "Near Janakpuri West Metro",
    tagline: "Near Janakpuri West Metro · District Centre · From ₹1,499",
    heroText:
      "Janakpuri West is where the Blue and Magenta lines meet, which makes it easy to reach from most of West Delhi. Our spa is close by, and if you'd rather not travel, we'll come to your home.",
    badge: "West Delhi",
    nearLine: "close to Janakpuri West Metro, where the Blue and Magenta lines meet, and near District Centre",
    nearShort: "near Janakpuri West Metro",
    fact: { value: "2 Lines", label: "Metro Access", note: "Blue & Magenta" },
    intro: [
      "A lot of our Janakpuri guests work at District Centre or commute through Janakpuri West every day. An hour on the massage table after work is how many of them switch off before heading home.",
      "Guests also come from Vikaspuri, Tilak Nagar and Hari Nagar. Wherever you are in West Delhi, you can book our outlet or have a therapist come home.",
    ],
    localFaqs: [
      {
        question: "Is your Janakpuri spa close to District Centre?",
        answer:
          "Yes, our Janakpuri location is situated minutes from District Centre and the Janakpuri West Blue/Magenta Line metro interchange for fast after-work visits.",
      },
      {
        question: "Do you serve Vikaspuri and Tilak Nagar for home spa bookings?",
        answer:
          "Yes. Our therapists reach apartments and independent homes across Janakpuri blocks A–D, Vikaspuri, Hari Nagar, and Tilak Nagar with fresh towels and warm oils.",
      },
    ],
    localGuide: {
      heading: "De-Stress After Office Hours Near Janakpuri District Centre",
      paras: [
        "As one of West Delhi's busiest commercial and transit interchanges, Janakpuri sees heavy daily footfall around District Centre and the Blue/Magenta metro junction. Taking 60 minutes for full-body oil therapy before heading home turns an exhausting workday around.",
        "Regular visitors from Vikaspuri, Hari Nagar, and Sagarpur love our soundproof private rooms and transparent ₹1,499 welcome rate, while families preferring weekend privacy often schedule afternoon home visits directly.",
      ],
    },
    therapistCopy:
      "Office professionals stopping by Janakpuri West typically request deep shoulder and neck relief alongside classic Russian warm-oil relaxation. Let us know how firm you prefer your massage when texting for slots.",
    areas: ["Janakpuri", "District Centre", "Vikaspuri", "Tilak Nagar", "Hari Nagar", "Uttam Nagar", "Dabri", "Sagarpur", "Palam"],
    gettingHere: [
      { icon: "train", title: "By Metro", text: "Janakpuri West (Blue and Magenta lines) and Janakpuri East (Blue Line) are both close to us." },
      { icon: "car", title: "By Car", text: "Around District Centre, parking is easier during the day. Evenings get crowded with office traffic." },
      { icon: "clock", title: "Best Time", text: "Weekday afternoons are calm. After-work slots go quickly, so message us before you leave the office." },
    ],
    nearby: [
      { area: "Uttam Nagar", note: "Next door", href: "/spa-in-uttam-nagar" },
      { area: "Rajouri Garden", note: "Near City Square Mall", href: "/spa-in-rajouri-garden" },
      { area: "Dwarka", note: "South-west Delhi", href: "/spa-in-dwarka" },
      { area: "Paschim Vihar", note: "West Delhi", href: "/spa-in-paschim-vihar" },
    ],
    homeAreas: "Janakpuri and West Delhi",
    postalCode: "110058",
  },

  kalkaji: {
    name: "Kalkaji",
    hero: "g12",
    chip: "Near Kalkaji Metro",
    tagline: "Near Nehru Place · Kalkaji Metro · From ₹1,499",
    heroText:
      "Long day at a desk in Nehru Place? Our Kalkaji spa is right next door, close to Kalkaji Metro on the Violet Line. Plenty of our regulars stop by after work before heading home.",
    badge: "Near Nehru Place",
    nearLine: "close to Kalkaji Metro Station on the Violet Line and the Kalkaji Temple, right next to Nehru Place",
    nearShort: "near Kalkaji Metro",
    fact: { value: "Violet Line", label: "Metro Access", note: "Kalkaji station" },
    intro: [
      "Nehru Place is just next to Kalkaji, so a lot of our guests are office-goers who come in after work or during a long lunch break. Most of them book a deep tissue massage for a stiff neck and shoulders.",
      "Residents from Govindpuri, CR Park and Greater Kailash come over too. And if you'd rather not travel after a long day, we can come to your home anywhere in South Delhi.",
    ],
    localMood: {
      id: "nehru",
      label: "Long day at Nehru Place",
      emoji: "💼",
      pick: "Deep Tissue Massage",
      time: "60 min",
      why: "Eight hours at a screen and your shoulders know it. Deep tissue goes slowly and firmly into the knots, and fits easily into an after-work slot.",
      points: ["Focus on neck and shoulders", "Fits after work", "Near Kalkaji Metro"],
      href: "/deep-tissue-massage-in-delhi",
    },
    localFaqs: [
      {
        question: "How far is your Kalkaji spa from Nehru Place IT Hub?",
        answer:
          "Just 3 to 5 minutes from Nehru Place and right near Kalkaji Mandir Metro on the Violet/Magenta interchange, making lunch-hour or post-work visits effortless.",
      },
      {
        question: "Do you provide home spa visits in CR Park, Govindpuri, and Alaknanda?",
        answer:
          "Yes. Our therapists travel directly to Chittaranjan Park (CR Park), Alaknanda, Greater Kailash, and Kalkaji residences for 90-minute in-home sessions.",
      },
    ],
    localGuide: {
      heading: "Unwind Between Work & Home Near Nehru Place & Kalkaji Mandir",
      paras: [
        "IT professionals, consultants, and business owners working in Nehru Place and Okhla often walk out with stiff upper backs and tired eyes. Rather than sitting through Outer Ring Road congestion right at 6 pm, dropping by our quiet Kalkaji rooms lets traffic thin out while your muscles recover.",
        "Residents across CR Park, Alaknanda, and Govindpuri also book evening sessions for restful sleep, choosing gentle Russian oil massages or targeted deep-tissue work.",
      ],
    },
    therapistCopy:
      "Nehru Place and Kalkaji clients mostly alternate between firm neck-and-back deep tissue work and calming full-body sessions. We have certified Russian, Thai, and seasoned Indian therapists available daily.",
    areas: ["Kalkaji", "Nehru Place", "Govindpuri", "CR Park", "Greater Kailash", "Alaknanda", "Okhla", "East of Kailash"],
    gettingHere: [
      { icon: "train", title: "By Metro", text: "Kalkaji Mandir (Violet and Magenta lines) and Nehru Place (Violet Line) are both close." },
      { icon: "car", title: "By Car", text: "Nehru Place traffic is heavy at office closing time. Arriving a little before 6 pm or after 8 pm is easier." },
      { icon: "clock", title: "Best Time", text: "Lunchtime and early afternoon are quiet. After-work slots are the most popular, so book ahead." },
    ],
    nearby: [
      { area: "Greater Kailash", note: "GK 1 & GK 2", href: "/spa-in-greater-kailash" },
      { area: "Lajpat Nagar", note: "Near Central Market", href: "/spa-in-lajpat-nagar" },
      { area: "Saket", note: "Near Select Citywalk", href: "/spa-in-saket" },
      { area: "Hauz Khas", note: "South Delhi", href: "/spa-in-hauz-khas" },
    ],
    homeAreas: "South Delhi",
    postalCode: "110019",
  },

  "vasant-kunj": {
    name: "Vasant Kunj",
    hero: "g06",
    chip: "Near Ambience Mall",
    tagline: "Near Ambience Mall & DLF Promenade · From ₹1,499",
    heroText:
      "Spent the afternoon at Ambience Mall or DLF Promenade? Our Vasant Kunj spa is close by, so you can finish the day lying down. Or stay home in your pocket and we'll send a therapist over.",
    badge: "South Delhi",
    nearLine: "close to Ambience Mall and DLF Promenade",
    nearShort: "near Ambience Mall",
    fact: { value: "All Pockets", label: "Covered", note: "Sector A to D" },
    intro: [
      "Vasant Kunj is calmer than most of South Delhi, and our guests here like to keep it that way. Most book a full body or aromatherapy massage, either at our outlet near the malls or at home.",
      "We cover Sector A, B, C and D, and guests come over from Vasant Vihar, Munirka and Chhatarpur too. It's also an easy drive from the airport side.",
    ],
    localMood: {
      id: "mall",
      label: "Legs tired after the mall",
      emoji: "🛍️",
      pick: "Thai Massage",
      time: "60 min",
      why: "A few hours at Ambience or DLF Promenade adds up. Thai massage stretches you out on a mat, no oil and no shower needed after.",
      points: ["Done by our Thai therapists", "Good for legs and hips", "Finished in an hour"],
      href: "/thai-massage-in-delhi",
    },
    localFaqs: [
      {
        question: "Do you serve all Vasant Kunj sectors (A, B, C, and D)?",
        answer:
          "Yes. Whether you visit our outlet near the Ambience Mall & DLF Promenade hub or request an in-home therapist in Sectors A, B, C, or D, all pockets are fully covered.",
      },
      {
        question: "Can guests staying at nearby Vasant Kunj hotels book in-room therapy?",
        answer:
          "Yes. Our certified therapists deliver private 90- and 120-minute spa treatments directly to luxury hotels in Vasant Kunj and Vasant Vihar.",
      },
    ],
    localGuide: {
      heading: "Luxury Spa Near Ambience Mall, DLF Promenade & Vasant Vihar",
      paras: [
        "Set amidst leafy lanes near South Delhi's premier shopping complex—Ambience Mall, DLF Promenade, and DLF Emporio—our Vasant Kunj spa matches the neighborhood's quiet, upscale pace. Parking is convenient, and private suites keep your session completely undisturbed.",
        "Whether you want to stretch tired legs after walking the malls or host a private home massage inside Vasant Kunj Sector C or Vasant Vihar, we match you with calm, experienced international therapists.",
      ],
    },
    therapistCopy:
      "Vasant Kunj and Vasant Vihar residents value privacy and polish above everything else. Enjoy unhurried Russian aromatherapy, traditional Thai mat stretches, or deep therapeutic pressure from verified specialists.",
    areas: ["Vasant Kunj Sector A", "Sector B", "Sector C", "Sector D", "Ambience Mall", "DLF Promenade", "Vasant Vihar", "Munirka", "Chhatarpur", "Mahipalpur"],
    gettingHere: [
      { icon: "car", title: "By Car", text: "Most guests drive in. The mall complexes have plenty of parking, and we'll share the exact spot when you book." },
      { icon: "train", title: "By Metro", text: "Vasant Vihar and Munirka on the Magenta Line are the closest, then a short cab ride." },
      { icon: "clock", title: "Best Time", text: "Weekday afternoons are quietest. Weekends get busy with mall visitors, so message a few hours ahead." },
    ],
    nearby: [
      { area: "Mahipalpur", note: "Open 24/7 near the airport", href: "/spa-in-mahipalpur" },
      { area: "Saket", note: "Near Select Citywalk", href: "/spa-in-saket" },
      { area: "Hauz Khas", note: "South Delhi", href: "/spa-in-hauz-khas" },
      { area: "Aerocity", note: "Near the airport", href: "/spa-in-aerocity" },
    ],
    homeAreas: "Vasant Kunj and South Delhi",
    postalCode: "110070",
  },

  "uttam-nagar": {
    name: "Uttam Nagar",
    hero: "g16",
    chip: "Near Uttam Nagar Metro",
    tagline: "Near Uttam Nagar East & West Metro · From ₹1,499",
    heroText:
      "Searching for a spa in Uttam Nagar with a clear price? Here it is: ₹1,499 for 60 minutes, nothing added later. Our spa is close to both Uttam Nagar metro stations, and we do home visits too.",
    badge: "West Delhi",
    nearLine: "close to both Uttam Nagar East and Uttam Nagar West metro stations on the Blue Line",
    nearShort: "near Uttam Nagar Metro",
    fact: { value: "Blue Line", label: "Metro Access", note: "Uttam Nagar East & West" },
    intro: [
      "Most people in Uttam Nagar ask us one thing first: how much? So we keep the answer simple. ₹1,499 for a 60-minute massage at the outlet, the same price we charge everywhere, confirmed on WhatsApp before you come.",
      "Thai massage is especially popular here, and guests come from Dwarka Mor, Nawada and Najafgarh too. You can also book a therapist to your home anywhere in West Delhi.",
    ],
    localFaqs: [
      {
        question: "What is the Uttam Nagar spa contact number?",
        answer: "Call or WhatsApp +91 99901 93385. It's the same number for bookings, prices and today's free slots, and we reply at any hour.",
      },
      {
        question: "Are Uttam Nagar East, Uttam Nagar West, and Nawada covered?",
        answer:
          "Yes. Our Blue Line outlet sits within easy reach of both Uttam Nagar metro stations as well as Nawada, Dwarka Mor, and Mohan Garden.",
      },
    ],
    localGuide: {
      heading: "Honest Pricing & Hygienic Suites Along Najafgarh Road",
      paras: [
        "Many local parlors along Najafgarh Road advertise teaser rates online only to push confusing add-ons inside the room. We keep Uttam Nagar bookings straightforward: the rate confirmed on WhatsApp is your complete bill, with fresh towels and an attached shower included.",
        "Thai dry stretching and classic 60-minute full body massages are favorites among daily Blue Line commuters from Uttam Nagar East, Nawada, and Bindapur.",
      ],
    },
    therapistCopy:
      "At our Uttam Nagar outlet, you can request relaxing Russian oil massage, soothing aromatherapy, or invigorating Thai bodywork. We also send therapists directly to residences across West Delhi.",
    areas: ["Uttam Nagar East", "Uttam Nagar West", "Nawada", "Dwarka Mor", "Najafgarh", "Vikaspuri", "Janakpuri", "Mohan Garden", "Bindapur"],
    gettingHere: [
      { icon: "train", title: "By Metro", text: "Uttam Nagar East and West on the Blue Line are both close, with Nawada one stop further." },
      { icon: "car", title: "By Car", text: "Najafgarh Road gets jammed in the evenings. A late morning or early afternoon visit is much easier." },
      { icon: "clock", title: "Best Time", text: "Weekday afternoons are quiet. Evenings fill up, so drop us a message a few hours before." },
    ],
    nearby: [
      { area: "Janakpuri", note: "Next door", href: "/spa-in-janakpuri" },
      { area: "Dwarka", note: "South-west Delhi", href: "/spa-in-dwarka" },
      { area: "Rajouri Garden", note: "Near City Square Mall", href: "/spa-in-rajouri-garden" },
      { area: "Paschim Vihar", note: "West Delhi", href: "/spa-in-paschim-vihar" },
    ],
    homeAreas: "West Delhi",
    postalCode: "110059",
  },

  dwarka: {
    name: "Dwarka",
    hero: "g14",
    chip: "Near Dwarka Sector 21 Metro",
    tagline: "Near IGI Airport · Sector 7, 12 & 21 · From ₹1,499",
    heroText:
      "Dwarka is close to the airport and spread out across a lot of sectors. Our spa is easy to reach from Sector 7, 12 and 21, and if you'd rather not travel, we'll come to your home.",
    badge: "Near the Airport",
    nearLine: "easy to reach from Dwarka Sector 7, 12 and Sector 21 Metro, close to IGI Airport",
    nearShort: "in Dwarka",
    fact: { value: "All", label: "Sectors Covered", note: "Outlet or at home" },
    intro: [
      "A lot of our Dwarka guests either work near the airport or live in one of the sector societies and want a proper massage without driving into the city. That's what we're here for: private rooms, your choice of therapist, and a price agreed before you arrive.",
      "We cover Sector 7, Sector 12, Dwarka Mor and the nearby Uttam Nagar stretch, with home visits across all of them.",
    ],
    localFaqs: [
      {
        question: "How convenient is your Dwarka spa from Sector 7, Sector 12, and Sector 21?",
        answer:
          "Very convenient—our outlet is positioned for quick access across Sector 7, Sector 10, Sector 12, and the Sector 21 Blue Line / Airport Express interchange.",
      },
      {
        question: "Can residents in Dwarka societies book late-evening home massages?",
        answer:
          "Yes. Certified therapists visit apartments across Dwarka Sectors 4 through 23 as well as nearby Palam and Bijwasan with sanitized linens and oils.",
      },
    ],
    localGuide: {
      heading: "Spacious Private Suites Across Dwarka Sectors & Near IGI",
      paras: [
        "Dwarka's wide sector roads make getting to our Sector 7 / Sector 12 accessible outlet stress-free, whether you are driving from a housing society or arriving via the Airport Express at Dwarka Sector 21. You get crisp hygiene standards without fighting Central Delhi congestion.",
        "Airline staff, aviation professionals, and families across Dwarka sub-city book our 60-minute recovery massages and 90-minute home sessions for deep post-shift relaxation.",
      ],
    },
    therapistCopy:
      "Our Dwarka roster includes both gentle Russian oil massage specialists and skilled Indian and Thai therapists experienced with aviation fatigue, leg cramps, and lower-back tension.",
    areas: ["Dwarka Sector 7", "Sector 10", "Sector 12", "Sector 21", "Dwarka Mor", "Palam", "Uttam Nagar", "Bijwasan", "Mahipalpur"],
    gettingHere: [
      { icon: "train", title: "By Metro", text: "Dwarka is all on the Blue Line. Sector 21 also connects to the Airport Express if you're coming from the city." },
      { icon: "car", title: "By Car", text: "Dwarka's wide roads make driving easy. Parking is rarely a problem except on weekend evenings." },
      { icon: "clock", title: "Best Time", text: "Weekday afternoons are quietest. Evenings are popular after work, so message ahead." },
    ],
    nearby: [
      { area: "Uttam Nagar", note: "Next door", href: "/spa-in-uttam-nagar" },
      { area: "Mahipalpur", note: "Open 24/7 near the airport", href: "/spa-in-mahipalpur" },
      { area: "Janakpuri", note: "West Delhi", href: "/spa-in-janakpuri" },
      { area: "Aerocity", note: "Near the airport", href: "/spa-in-aerocity" },
    ],
    homeAreas: "Dwarka and South-west Delhi",
    postalCode: "110075",
  },

  faridabad: {
    name: "Faridabad",
    hero: "g15",
    chip: "Near NIT Faridabad",
    tagline: "Near NIT & Sector 15 · Delhi NCR · From ₹1,499",
    heroText:
      "No need to cross into Delhi for a good massage. Our Faridabad spa is close to NIT and Sector 15, and we send therapists to homes across Faridabad too.",
    badge: "Delhi NCR",
    nearLine: "close to NIT Faridabad and Sector 15",
    nearShort: "near NIT Faridabad",
    fact: { value: "NCR", label: "Home Visits", note: "Across Faridabad" },
    intro: [
      "Faridabad guests often tell us they used to drive to South Delhi for a decent spa. You don't have to. Our outlet near NIT has private rooms, Russian and Indian therapists, and the same fixed prices as all our Delhi outlets.",
      "Guests come from Neelam Chowk, Sector 15 and Ballabhgarh, and we can come to your home anywhere in Faridabad.",
    ],
    localFaqs: [
      {
        question: "Where is your Faridabad outlet situated?",
        answer:
          "We operate close to NIT Faridabad and Sector 15, easily reachable via the Violet Line (Neelam Chowk Ajronda & Badkal Mor) and Mathura Road.",
      },
      {
        question: "Do you deliver home massages in Greater Faridabad, Sector 15, and Ballabhgarh?",
        answer:
          "Yes. Our therapists travel across NIT, Sector 15, Sector 16, Sector 21, and Old Faridabad for private 90-minute in-home appointments.",
      },
    ],
    localGuide: {
      heading: "South-NCR Luxury Without Driving Up Mathura Road",
      paras: [
        "Commuting up Mathura Road into Delhi just for a trustworthy massage wastes two hours in traffic. Our Faridabad setup near NIT and Sector 15 maintains the exact same fresh-linen hygiene, soundproof private rooms, and transparent rates as our flagship Delhi branches.",
        "Factory owners, professionals, and guests from Sector 21, Badkal, and Old Faridabad rely on our verified outlet sessions as well as discreet evening home visits.",
      ],
    },
    therapistCopy:
      "Faridabad clients enjoy full flexibility between Russian warm-oil relaxation, deep-tissue back relief, and soothing aromatherapy—each confirmed upfront with zero hidden reception charges.",
    areas: ["NIT Faridabad", "Sector 15", "Neelam Chowk", "Sector 16", "Sector 21", "Ballabhgarh", "Old Faridabad", "Badkal", "Sector 37"],
    gettingHere: [
      { icon: "train", title: "By Metro", text: "The Violet Line runs through Faridabad. Neelam Chowk Ajronda and Badkal Mor are the closest stations." },
      { icon: "car", title: "By Car", text: "Mathura Road gets slow at rush hour. Late mornings and afternoons are much easier for driving in." },
      { icon: "clock", title: "Best Time", text: "Weekdays are quiet. Weekend afternoons are busy, so message us a few hours before." },
    ],
    nearby: [
      { area: "Kalkaji", note: "South Delhi", href: "/spa-in-kalkaji" },
      { area: "Greater Kailash", note: "GK 1 & GK 2", href: "/spa-in-greater-kailash" },
      { area: "Noida", note: "Delhi NCR", href: "/spa-in-noida" },
      { area: "Gurgaon", note: "Delhi NCR", href: "/spa-in-gurgaon" },
    ],
    homeAreas: "Faridabad",
    locality: "Faridabad",
    region: "HR",
    postalCode: "121001",
  },

  "punjabi-bagh": {
    name: "Punjabi Bagh",
    hero: "g17",
    chip: "On Club Road",
    tagline: "On Club Road · Near Ring Road · From ₹1,499",
    heroText:
      "Our Punjabi Bagh spa is on Club Road, easy to reach from Ring Road and Punjabi Bagh Metro. Come in after work, or stay home and we'll send a therapist over.",
    badge: "Club Road",
    nearLine: "on Club Road in West Punjabi Bagh, close to Ring Road and Punjabi Bagh Metro",
    nearShort: "on Club Road",
    fact: { value: "Club Road", label: "Location", note: "West Punjabi Bagh" },
    intro: [
      "Punjabi Bagh has plenty of places offering a massage, and from the outside they look much the same. So here's simply how we work: a private room, a therapist you choose, and the price confirmed on WhatsApp before you come.",
      "Guests reach us from Shivaji Park, Ring Road and West Punjabi Bagh, and we do home visits across West Delhi too.",
    ],
    localFaqs: [
      {
        question: "Is your Punjabi Bagh spa located near Club Road?",
        answer:
          "Yes, our West Punjabi Bagh outlet sits right off Club Road near Ring Road, with easy access from both Punjabi Bagh (Green Line) and Punjabi Bagh West (Pink Line).",
      },
      {
        question: "Can residents in East Punjabi Bagh and Ashok Vihar book home service?",
        answer:
          "Yes. Therapists arrive at residences across West & East Punjabi Bagh, Shivaji Park, Madipur, and neighboring Ashok Vihar within 20–30 minutes.",
      },
    ],
    localGuide: {
      heading: "Discreet Club Road Comfort Away From Roadside Clutter",
      paras: [
        "Along Club Road in West Punjabi Bagh, guests expect clean interiors, quiet treatment rooms, and genuine hospitality rather than pushy upsells. Our private suites feature attached hot showers, fresh linens for every visitor, and pre-confirmed WhatsApp pricing.",
        "Frequent visitors from Shivaji Park, Paschim Vihar, and Ashok Vihar love booking late afternoon slots before Ring Road evening traffic builds up.",
      ],
    },
    therapistCopy:
      "Our Club Road team in Punjabi Bagh blends certified Russian relaxation specialists with experienced Indian and Thai therapists so you can pick soothing oil work or firm sports pressure.",
    areas: ["Club Road", "West Punjabi Bagh", "East Punjabi Bagh", "Shivaji Park", "Ring Road", "Madipur", "Paschim Vihar", "Rajouri Garden", "Ashok Vihar"],
    gettingHere: [
      { icon: "train", title: "By Metro", text: "Punjabi Bagh on the Green Line and Punjabi Bagh West (Pink Line) are both close by." },
      { icon: "car", title: "By Car", text: "Ring Road traffic peaks in the evening. Late mornings and afternoons are easiest for parking on Club Road." },
      { icon: "clock", title: "Best Time", text: "Weekday afternoons are quiet. Evenings and weekends fill up, so book a few hours ahead." },
    ],
    nearby: [
      { area: "Paschim Vihar", note: "West Delhi", href: "/spa-in-paschim-vihar" },
      { area: "Rajouri Garden", note: "Near City Square Mall", href: "/spa-in-rajouri-garden" },
      { area: "Pitampura", note: "Near NSP", href: "/spa-in-pitampura" },
      { area: "Karol Bagh", note: "Central Delhi", href: "/spa-in-karol-bagh" },
    ],
    homeAreas: "West Delhi",
    postalCode: "110026",
  },

  "rajouri-garden": {
    name: "Rajouri Garden",
    hero: "g18",
    chip: "Near City Square Mall",
    tagline: "Near City Square Mall · Rajouri Garden Metro · From ₹1,499",
    heroText:
      "Shopping at City Square Mall or the Rajouri Garden market? Our spa is a short walk away, close to the Rajouri Garden metro interchange. Come in for an hour, or book a therapist to your home.",
    badge: "Near the Malls",
    nearLine: "a short walk from City Square Mall and the Rajouri Garden metro interchange",
    nearShort: "near City Square Mall",
    fact: { value: "2 Lines", label: "Metro Access", note: "Blue & Pink" },
    intro: [
      "A lot of our Rajouri Garden guests come straight from the malls or the main market. It's an easy way to end a day of shopping: walk over, lie down for an hour, and head home relaxed.",
      "Guests also come from Tagore Garden, Subhash Nagar and Punjabi Bagh, and we do home visits across West Delhi.",
    ],
    localMood: {
      id: "shopping",
      label: "Tired after City Square Mall",
      emoji: "🛍️",
      pick: "Thai Massage",
      time: "60 min",
      why: "A few hours at the mall adds up in your legs. Thai massage stretches you out on a mat, no oil and no shower needed after.",
      points: ["Short walk from the mall", "Good for legs and hips", "Finished in an hour"],
      href: "/thai-massage-in-delhi",
    },
    localFaqs: [
      {
        question: "Is there a spa in City Square Mall, Rajouri Garden?",
        answer:
          "Our spa isn't inside the mall itself, but it's a short walk from City Square Mall and the Rajouri Garden metro interchange. A lot of guests finish shopping and walk over. We send the exact location on WhatsApp when you book.",
      },
      {
        question: "Do you offer Swedish and Thai massage in Rajouri Garden?",
        answer:
          "Yes. Both gentle Swedish full-body oil sessions and oil-free Thai stretching on mats are top requests at our Rajouri Garden suites.",
      },
    ],
    localGuide: {
      heading: "Relax Right After Shopping Near City Square & TDI Mall",
      paras: [
        "Weekend afternoons around Rajouri Garden Main Market, City Square Mall, and Pacific Mall leave shoppers tired on their feet. Sitting on the Blue and Pink Line interchange makes our Rajouri Garden outlet one of West Delhi's easiest drop-in wellness spots.",
        "If you live in Tagore Garden, Subhash Nagar, or Ramesh Nagar and want gentle relaxation without mall crowds, ask for our 60-minute Swedish massage or book an evening home session.",
      ],
    },
    therapistCopy:
      "Rajouri Garden visitors love slow Swedish strokes for unwinding after retail hours, alongside Thai leg stretches and Russian aromatic oil therapies.",
    specialtyLink: {
      label: "Local Favorite in Rajouri Garden",
      text: "Read About Swedish Massage in Rajouri Garden",
      href: "/swedish-massage-in-rajouri-garden",
    },
    areas: ["Rajouri Garden", "City Square Mall", "Main Market", "Tagore Garden", "Subhash Nagar", "Punjabi Bagh", "Ramesh Nagar", "Tilak Nagar", "Mansarovar Garden"],
    gettingHere: [
      { icon: "train", title: "By Metro", text: "Rajouri Garden is an interchange on the Blue and Pink lines, so it's easy to reach from most of Delhi." },
      { icon: "car", title: "By Car", text: "Mall parking works if you're driving, but weekends fill up quickly. Weekday afternoons are easiest." },
      { icon: "clock", title: "Best Time", text: "Weekday afternoons are quiet. Weekends are busy with shoppers, so book a few hours ahead." },
    ],
    nearby: [
      { area: "Punjabi Bagh", note: "On Club Road", href: "/spa-in-punjabi-bagh" },
      { area: "Janakpuri", note: "West Delhi", href: "/spa-in-janakpuri" },
      { area: "Karol Bagh", note: "Central Delhi", href: "/spa-in-karol-bagh" },
      { area: "Paschim Vihar", note: "West Delhi", href: "/spa-in-paschim-vihar" },
    ],
    homeAreas: "West Delhi",
    postalCode: "110027",
  },

  saket: {
    name: "Saket",
    hero: "g19",
    chip: "Near Select Citywalk",
    tagline: "Near Select Citywalk · Saket District Centre · From ₹1,499",
    heroText:
      "Done at Select Citywalk? Our Saket spa is close to the malls and Saket District Centre, so you can finish the day lying down. Or stay home and we'll send a therapist to you.",
    badge: "South Delhi",
    nearLine: "close to Select Citywalk and Saket District Centre",
    nearShort: "near Select Citywalk",
    fact: { value: "Yellow Line", label: "Metro Access", note: "Saket & Malviya Nagar" },
    intro: [
      "Saket guests are usually either shopping at the malls, working at the District Centre offices, or living nearby in Pushp Vihar and Malviya Nagar. Whichever you are, it's an easy place to fit in an hour's massage.",
      "We keep things simple: private rooms, your choice of therapist, and a price confirmed before you arrive. Home visits are available across South Delhi.",
    ],
    localMood: {
      id: "mall",
      label: "Done at Select Citywalk",
      emoji: "🛍️",
      pick: "Thai Massage",
      time: "60 min",
      why: "A few hours at the mall is hard on the legs. Thai massage stretches you out on a mat, no oil and no shower needed after.",
      points: ["Close to the malls", "Good for legs and hips", "Finished in an hour"],
      href: "/thai-massage-in-delhi",
    },
    localFaqs: [
      {
        question: "How close is your Saket spa to Select Citywalk and DLF Avenue?",
        answer:
          "Our Saket suites sit minutes from Select Citywalk, DLF Avenue, and Saket District Centre—a short cab or auto ride from Saket & Malviya Nagar Metro stations.",
      },
      {
        question: "Do you provide home visits in Malviya Nagar, Pushp Vihar, and Sainik Farms?",
        answer:
          "Yes. Our therapists travel across Saket, Malviya Nagar, Pushp Vihar, Saidulajab, and neighbouring South Delhi pockets with fresh linens and essential oils.",
      },
    ],
    localGuide: {
      heading: "Quiet South Delhi Suites Near Select Citywalk & District Centre",
      paras: [
        "Between the corporate towers of Saket District Centre, the shopping stretch at Select Citywalk and DLF Avenue, and nearby hospitals, Saket sees constant activity. Our private treatment rooms offer a peaceful contrast where phones stay silent and warm oil melts upper-back fatigue.",
        "On weekdays before 5 pm, corporate guests and residents from Malviya Nagar enjoy near-instant walk-in slot confirmations.",
      ],
    },
    therapistCopy:
      "At our Saket branch, certified Russian, Thai, and Indian therapists cover every preference—from restorative Thai mat stretches after shopping to classic deep tissue and couple suites.",
    areas: ["Saket", "Select Citywalk", "District Centre", "Malviya Nagar", "Pushp Vihar", "Saidulajab", "Sheikh Sarai", "Khanpur", "Hauz Rani"],
    gettingHere: [
      { icon: "train", title: "By Metro", text: "Saket and Malviya Nagar on the Yellow Line are both close. From either, it's a short auto ride." },
      { icon: "car", title: "By Car", text: "Mall parking is easiest if you're driving, though weekends fill up fast. Weekday afternoons are calmer." },
      { icon: "clock", title: "Best Time", text: "Weekday afternoons are quietest. Evenings and weekends are busy, so message a few hours ahead." },
    ],
    nearby: [
      { area: "Hauz Khas", note: "South Delhi", href: "/spa-in-hauz-khas" },
      { area: "Greater Kailash", note: "GK 1 & GK 2", href: "/spa-in-greater-kailash" },
      { area: "Vasant Kunj", note: "Near Ambience Mall", href: "/spa-in-vasant-kunj" },
      { area: "Kalkaji", note: "Near Nehru Place", href: "/spa-in-kalkaji" },
    ],
    homeAreas: "South Delhi",
    postalCode: "110017",
  },

  "laxmi-nagar": {
    name: "Laxmi Nagar",
    hero: "g20",
    chip: "Near Laxmi Nagar Metro",
    tagline: "Near Laxmi Nagar Metro · Vikas Marg · From ₹1,499",
    heroText:
      "Vikas Marg traffic, coaching crowds and a long day behind you? Our Laxmi Nagar spa is close to Laxmi Nagar Metro, and we also come to homes across East Delhi.",
    badge: "East Delhi",
    nearLine: "close to Laxmi Nagar Metro Station and Vikas Marg",
    nearShort: "near Laxmi Nagar Metro",
    fact: { value: "Blue Line", label: "Metro Access", note: "Laxmi Nagar station" },
    intro: [
      "Laxmi Nagar is one of the busiest parts of East Delhi, and our guests here want a quiet hour away from it. That's what we offer: a private room, a therapist you pick, and a fixed price confirmed on WhatsApp before you come.",
      "Guests come from Shakarpur, Nirman Vihar and Preet Vihar too. If you'd rather not go out, we'll send a therapist to your home.",
    ],
    localFaqs: [
      {
        question: "Is your Laxmi Nagar spa near the Blue Line metro station?",
        answer:
          "Yes, our East Delhi outlet is situated close to Laxmi Nagar Metro Station along Vikas Marg, just one stop from Nirman Vihar.",
      },
      {
        question: "Are home visits available in Mayur Vihar, Shakarpur, and Patparganj?",
        answer:
          "Yes. Therapists serve residential blocks across Laxmi Nagar, Shakarpur, Nirman Vihar, Pandav Nagar, and Mayur Vihar for 90-minute bookings.",
      },
    ],
    localGuide: {
      heading: "Step Out of Vikas Marg Noise Into a Quiet Private Suite",
      paras: [
        "Anyone commuting through Vikas Marg or working in the bustling Laxmi Nagar–Shakarpur hub knows how noisy and draining peak traffic can get. Stepping inside our clean, soundproofed suites gives you an instant hour of stillness with warm herbal oils and an attached hot shower.",
        "Regular visitors from Nirman Vihar, Geeta Colony, and Mayur Vihar rely on our zero-advance policy and fixed transparent pricing.",
      ],
    },
    therapistCopy:
      "East Delhi guests booking in Laxmi Nagar often pick invigorating full body or deep shoulder therapy after dense city commutes. Russian, Thai, and seasoned Indian therapists are scheduled daily.",
    areas: ["Laxmi Nagar", "Vikas Marg", "Shakarpur", "Nirman Vihar", "Preet Vihar", "Mayur Vihar", "Pandav Nagar", "Geeta Colony", "Krishna Nagar"],
    gettingHere: [
      { icon: "train", title: "By Metro", text: "Laxmi Nagar and Nirman Vihar on the Blue Line are both close to us." },
      { icon: "car", title: "By Car", text: "Vikas Marg is jammed most evenings. A late morning or early afternoon is much easier if you're driving." },
      { icon: "clock", title: "Best Time", text: "Weekday afternoons are quiet. Evenings fill up fast, so drop us a message a few hours before." },
    ],
    nearby: [
      { area: "Preet Vihar", note: "Next door on Vikas Marg", href: "/spa-in-preet-vihar" },
      { area: "Noida", note: "Across the river", href: "/spa-in-noida" },
      { area: "Connaught Place", note: "Central Delhi", href: "/spa-in-connaught-place" },
      { area: "Lajpat Nagar", note: "South Delhi", href: "/spa-in-lajpat-nagar" },
    ],
    homeAreas: "East Delhi",
    postalCode: "110092",
  },

  "hauz-khas": {
    name: "Hauz Khas",
    hero: "g21",
    chip: "Near Hauz Khas Village",
    tagline: "Near Hauz Khas Village · Hauz Khas Metro · From ₹1,499",
    heroText:
      "Hauz Khas is great for a night out, less so for switching off. Our spa near Hauz Khas Village and the market gives you a quiet hour in a private room. Or stay home and we'll come to you.",
    badge: "South Delhi",
    nearLine: "close to Hauz Khas Village, the market and Hauz Khas Metro",
    nearShort: "near Hauz Khas Village",
    fact: { value: "2 Lines", label: "Metro Access", note: "Yellow & Magenta" },
    intro: [
      "Our Hauz Khas guests are a mix of people living in the area, people working nearby, and visitors spending the day around the Village and Deer Park. All of them want the same thing: a clean private room and a good massage without any fuss.",
      "We confirm the therapist and the price on WhatsApp before you come. Home visits are available across South Delhi, including Green Park and Safdarjung Enclave.",
    ],
    localFaqs: [
      {
        question: "Is your spa in Hauz Khas Village or Hauz Khas Market?",
        answer:
          "We're close to both Hauz Khas Village and the main market, and about a short walk from Hauz Khas Metro. Once your slot is confirmed we send the exact location on WhatsApp.",
      },
      {
        question: "Do you visit homes in Green Park, SDA, and Safdarjung Enclave?",
        answer:
          "Yes. Our therapists provide quiet 90-minute in-home sessions across Green Park, Safdarjung Development Area (SDA), Gulmohar Park, and Hauz Khas Enclave.",
      },
    ],
    localGuide: {
      heading: "Peaceful Aromatherapy & Recovery Near Hauz Khas Village & Green Park",
      paras: [
        "While Hauz Khas Village and SDA cafes pulse with energy every evening, our treatment rooms around the Yellow/Magenta Line interchange feel worlds apart. Calm lighting, botanical essential oils, and private rain showers let creatives, founders, and South Delhi residents decompress in peace.",
        "Morning and mid-afternoon slots are effortless for parking near Hauz Khas Market, while evening doorstep visits cover Green Park and Gulmohar Park cleanly.",
      ],
    },
    therapistCopy:
      "Hauz Khas guests frequently ask for aromatic essential oil blends and rhythmic Russian relaxation alongside sports-oriented stretching for Deer Park runners.",
    areas: ["Hauz Khas Village", "Hauz Khas Market", "Green Park", "Safdarjung Enclave", "Green Park Extension", "Gulmohar Park", "SDA", "IIT Gate", "Malviya Nagar"],
    gettingHere: [
      { icon: "train", title: "By Metro", text: "Hauz Khas is an interchange on the Yellow and Magenta lines, and Green Park is one stop away." },
      { icon: "car", title: "By Car", text: "Parking around the Village gets tight in the evenings. Daytime visits are much easier if you're driving." },
      { icon: "clock", title: "Best Time", text: "Weekday afternoons are quiet. Evenings and weekends are popular, so book a few hours ahead." },
    ],
    nearby: [
      { area: "Saket", note: "Near Select Citywalk", href: "/spa-in-saket" },
      { area: "Greater Kailash", note: "GK 1 & GK 2", href: "/spa-in-greater-kailash" },
      { area: "Vasant Kunj", note: "Near Ambience Mall", href: "/spa-in-vasant-kunj" },
      { area: "Lajpat Nagar", note: "Near Central Market", href: "/spa-in-lajpat-nagar" },
    ],
    homeAreas: "South Delhi",
    postalCode: "110016",
  },

  "preet-vihar": {
    name: "Preet Vihar",
    hero: "g22",
    chip: "Near Preet Vihar Metro",
    tagline: "Near Preet Vihar Metro · Vikas Marg · From ₹1,499",
    heroText:
      "Our Preet Vihar spa is close to the metro station, Vikas Marg and V3S Mall. Come in after work for an hour, or stay home and we'll send a therapist anywhere in East Delhi.",
    badge: "East Delhi",
    nearLine: "close to Preet Vihar Metro Station, Vikas Marg and V3S Mall",
    nearShort: "near Preet Vihar Metro",
    fact: { value: "Blue Line", label: "Metro Access", note: "Preet Vihar station" },
    intro: [
      "Most of our Preet Vihar guests live or work along Vikas Marg and want a proper massage close to home, without the drive into central Delhi. So we keep it simple: private rooms, your choice of therapist, and the price confirmed before you arrive.",
      "Guests also come from Karkardooma, Nirman Vihar and Anand Vihar, and we do home visits across East Delhi.",
    ],
    localFaqs: [
      {
        question: "Is your Preet Vihar spa close to V3S Mall and Karkardooma?",
        answer:
          "Yes, we are positioned along Vikas Marg right near Preet Vihar Metro Station, V3S Mall, and the Karkardooma institutional corridor.",
      },
      {
        question: "Can travelers arriving at Anand Vihar Terminal book an evening session?",
        answer:
          "Yes. Preet Vihar is only two metro stops from Anand Vihar ISBT/Terminal, making our outlet very easy to visit after train or highway arrivals.",
      },
    ],
    localGuide: {
      heading: "Five-Star Standard Wellness Right Near V3S Mall & Karkardooma",
      paras: [
        "Families, lawyers working near Karkardooma Courts, and shoppers around V3S Mall don't need to travel across Connaught Place for premium hygiene and certified therapists. Our Preet Vihar outlet delivers private, air-conditioned suites with crisp linens and transparent ₹1,499 welcome rates.",
        "In-home sessions are also popular across Nirman Vihar, Swasthya Vihar, and Surajmal Vihar for relaxed weekend recovery.",
      ],
    },
    therapistCopy:
      "Preet Vihar regulars enjoy choosing between soothing Russian full-body relaxation after long workdays and oil-free Thai stretching before heading home.",
    areas: ["Preet Vihar", "Vikas Marg", "V3S Mall", "Karkardooma", "Nirman Vihar", "Anand Vihar", "Laxmi Nagar", "Shakarpur", "Mayur Vihar"],
    gettingHere: [
      { icon: "train", title: "By Metro", text: "Preet Vihar on the Blue Line is the closest. Nirman Vihar and Karkardooma are one stop either side." },
      { icon: "car", title: "By Car", text: "Vikas Marg is slow in the evening rush. If you're driving, late morning or afternoon is easiest." },
      { icon: "clock", title: "Best Time", text: "Weekday afternoons are quiet. After-work slots fill up, so message us a few hours before." },
    ],
    nearby: [
      { area: "Laxmi Nagar", note: "Next door on Vikas Marg", href: "/spa-in-laxmi-nagar" },
      { area: "Noida", note: "Across the river", href: "/spa-in-noida" },
      { area: "Connaught Place", note: "Central Delhi", href: "/spa-in-connaught-place" },
      { area: "Kalkaji", note: "South Delhi", href: "/spa-in-kalkaji" },
    ],
    homeAreas: "East Delhi",
    postalCode: "110092",
  },

  gurgaon: {
    name: "Gurgaon",
    hero: "g01",
    chip: "All Over Gurgaon",
    tagline: "Spa Outlet · Home & Hotel Visits · From ₹1,499",
    heroText:
      "Long hours in Cyber City and a commute on top? Book a massage at our Gurgaon spa, or have a therapist come to your home or hotel room anywhere in the city.",
    badge: "Delhi NCR",
    nearLine: "in Gurgaon, and we share the exact location on WhatsApp when you book",
    nearShort: "in Gurgaon",
    fact: { value: "NCR", label: "Home & Hotel", note: "Across Gurgaon" },
    intro: [
      "Gurgaon guests are usually short on time, so we keep booking quick: one WhatsApp message, and we reply with the price and a free slot. You can come to our outlet, or we'll send a therapist to your home or hotel.",
      "A lot of our bookings here are from people staying at hotels for work. Share your hotel and room number, and the therapist comes straight up.",
    ],
    localMood: {
      id: "office",
      label: "Long week in Cyber City",
      emoji: "💼",
      pick: "Deep Tissue Massage",
      time: "60–90 min",
      why: "Long hours at a desk plus a long commute. Deep tissue goes slowly and firmly into the knots in your neck and shoulders.",
      points: ["Focus on neck and shoulders", "At our outlet, home or hotel", "Fits after work"],
      href: "/deep-tissue-massage-in-delhi",
    },
    localFaqs: [
      {
        question: "Do you offer 5-star hotel room visits near Cyber City, MG Road, and Golf Course Road?",
        answer:
          "Yes. Corporate travelers staying around DLF CyberHub, MG Road, Udyog Vihar, and Golf Course Road can book 90-minute or 120-minute room visits directly via WhatsApp.",
      },
      {
        question: "Are synchronized two-therapist sandwich massages available in Gurgaon?",
        answer:
          "Yes, four-hand sandwich massage is one of our signature bookings in Gurugram—available at our outlet as well as in luxury suites.",
      },
    ],
    localGuide: {
      heading: "Corporate Wellness Across CyberHub, Golf Course Road & Sohna Road",
      paras: [
        "Between DLF Cyber City sprint weeks, NH48 bottlenecks, and high-pressure meetings around Udyog Vihar, Gurugram executives rarely have three hours to spare. Our fast WhatsApp slot confirmation gets you straight into a private suite or dispatches a therapist right to your hotel or DLF condominium.",
        "From classic single-therapist oil recovery to four-hand synchronized sessions, every Gurugram booking carries locked pricing confirmed before your therapist starts.",
      ],
    },
    therapistCopy:
      "Cyber City and Golf Course Road clients regularly request Russian full-body relaxation, deep myofascial work for laptop neck stiffness, and dual-therapist sessions.",
    specialtyLink: {
      label: "Signature Therapy in Gurugram",
      text: "Explore 4-Hand Sandwich Massage in Gurgaon",
      href: "/sandwich-massage-in-gurgaon",
    },
    areas: ["Cyber City", "MG Road", "Golf Course Road", "Sohna Road", "Udyog Vihar", "DLF Phase 1–5", "Sector 29", "Sushant Lok", "South City"],
    gettingHere: [
      { icon: "train", title: "By Metro", text: "The Yellow Line and Rapid Metro cover most of central Gurgaon. We'll tell you the nearest station when you book." },
      { icon: "hotel", title: "From Your Hotel", text: "Staying in Gurgaon for work? Send your hotel and room number and we'll come to your room after your last meeting." },
      { icon: "clock", title: "Best Time", text: "Evenings after office hours are the most popular. Message a few hours ahead to get the therapist you want." },
    ],
    nearby: [
      { area: "Aerocity", note: "Near the airport", href: "/spa-in-aerocity" },
      { area: "Mahipalpur", note: "Open 24/7", href: "/spa-in-mahipalpur" },
      { area: "Vasant Kunj", note: "South Delhi", href: "/spa-in-vasant-kunj" },
      { area: "Dwarka", note: "South-west Delhi", href: "/spa-in-dwarka" },
    ],
    homeAreas: "Gurgaon",
    locality: "Gurugram",
    region: "HR",
  },

  pitampura: {
    name: "Pitampura",
    hero: "g42",
    chip: "Near Netaji Subhash Place",
    tagline: "Near NSP · Pitampura Metro · From ₹1,499",
    heroText:
      "Working at Netaji Subhash Place or living in Pitampura? Our spa is close to NSP and Pitampura Metro. Come in after work, or stay home and we'll send a therapist.",
    badge: "North Delhi",
    nearLine: "close to Netaji Subhash Place and Pitampura Metro",
    nearShort: "near NSP",
    fact: { value: "2 Lines", label: "Metro Access", note: "Red & Pink at NSP" },
    intro: [
      "A lot of our Pitampura guests work in the NSP office towers and want an hour to switch off before heading home. Most book a full body or deep tissue massage after work.",
      "Guests also come from Rani Bagh, Kohat Enclave and Shalimar Bagh. If you'd rather not go out, a therapist can come to your home anywhere in North Delhi.",
    ],
    localMood: {
      id: "nsp",
      label: "Long day at NSP",
      emoji: "💼",
      pick: "Deep Tissue Massage",
      time: "60 min",
      why: "Office towers and long screen hours lock up your shoulders. Deep tissue goes slowly and firmly into the knots, and fits into an after-work slot.",
      points: ["Focus on neck and shoulders", "Near NSP", "Fits after work"],
      href: "/deep-tissue-massage-in-delhi",
    },
    localFaqs: [
      {
        question: "Is your Pitampura spa near Netaji Subhash Place (NSP) Metro?",
        answer:
          "Yes, our outlet sits very close to Netaji Subhash Place (Red & Pink Line hub), Pitampura, and Kohat Enclave Metro stations.",
      },
      {
        question: "Do you send therapists to Kohat Enclave, Rani Bagh, and Shalimar Bagh?",
        answer:
          "Yes. Residents across Pitampura, Kohat Enclave, Shalimar Bagh, Rani Bagh, and Prashant Vihar can book both outlet slots and 90-minute doorstep home visits.",
      },
    ],
    localGuide: {
      heading: "Quick Post-Office Reset Near Netaji Subhash Place & Kohat Enclave",
      paras: [
        "Located right beside the bustling commercial towers of Netaji Subhash Place (NSP) and the Red/Pink Line metro junction, our Pitampura suites are tailor-made for executives, traders, and North Delhi residents looking to wash off workday fatigue.",
        "Every session includes private changing space, fresh sterilized towels, and an attached hot shower so you return home to Kohat Enclave or Shalimar Bagh completely refreshed.",
      ],
    },
    therapistCopy:
      "Most Pitampura and NSP bookings pair targeted upper-back deep tissue release with calm Russian oil strokes to restore flexibility after long hours at a desk.",
    areas: ["Pitampura", "Netaji Subhash Place", "Rani Bagh", "Kohat Enclave", "Shalimar Bagh", "Prashant Vihar", "Rohini", "Saraswati Vihar", "Shakurpur"],
    gettingHere: [
      { icon: "train", title: "By Metro", text: "Netaji Subhash Place (Red and Pink lines), Pitampura and Kohat Enclave (Red Line) are all close." },
      { icon: "car", title: "By Car", text: "Ring Road near NSP is busy at office closing time. Arriving a bit earlier or later makes parking easier." },
      { icon: "clock", title: "Best Time", text: "Lunchtime and afternoons are quiet. After-work slots are popular, so book a few hours ahead." },
    ],
    nearby: [
      { area: "Rohini", note: "All sectors", href: "/spa-in-rohini" },
      { area: "Punjabi Bagh", note: "On Club Road", href: "/spa-in-punjabi-bagh" },
      { area: "Paschim Vihar", note: "West Delhi", href: "/spa-in-paschim-vihar" },
      { area: "Karol Bagh", note: "Central Delhi", href: "/spa-in-karol-bagh" },
    ],
    homeAreas: "North Delhi",
    postalCode: "110034",
  },
};

for (const [slug, loc] of Object.entries(L)) loc.slug = slug;

export default L;
