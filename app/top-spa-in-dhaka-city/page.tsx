import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import SubpageHero from "@/components/SubpageHero";
import TopSpaList, { type GuideFaq, type SpaEntry } from "@/components/TopSpaList";
import BookingCTA from "@/components/BookingCTA";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import MobileBookingBar from "@/components/MobileBookingBar";

const PAGE_URL = "https://relaxingspadhaka.com/top-spa-in-dhaka-city/";
const PAGE_TITLE = "Top 5 Spa Centers in Dhaka City (2026 Guide) | Relaxing Spa Dhaka";
const PAGE_DESCRIPTION =
  "Explore our 2026 guide to the top 5 spa centers in Dhaka City across Banani and Gulshan. Compare verified services, starting BDT prices, hours, and booking links.";
const OG_IMAGE =
  "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1200&auto=format&fit=crop";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    siteName: "Relaxing Spa Dhaka",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Top 5 Spa Centers in Dhaka City 2026 Wellness Guide",
      },
    ],
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [OG_IMAGE],
  },
};

const SPAS: SpaEntry[] = [
  {
    rank: 1,
    name: "Relaxing Spa Dhaka",
    area: "Banani, Dhaka",
    address: "Kamal Ataturk Avenue, Banani, Dhaka 1213",
    bestFor: "Authentic Thai massage, private suites & Banani accessibility",
    servicesSummary:
      "Thai, Dry, Oil, Hot Oil, Hot Stone, Aroma, Deep Tissue, Couple, Four Hand & Six Hand",
    priceSummary: "From ৳4,500 (60 min)",
    hours: "10:00 AM – 11:00 PM (Daily)",
    website: "https://relaxingspadhaka.com",
    anchorText: "Relaxing Spa Dhaka official website",
    isOwnSpa: true,
    highlights: [
      "Central Kamal Ataturk Avenue location in Banani, Dhaka 1213",
      "12 structured 60-minute treatments from ৳4,500 to ৳16,500",
      "100% private, climate-controlled suites with en-suite facilities",
      "VIP dual suite available for side-by-side Couple Massage sessions",
      "Direct WhatsApp booking (+8801604516489) open daily 10:00 AM – 11:00 PM",
      "Organic botanical oils and hospital-grade suite sanitization",
    ],
    descriptionParagraphs: [
      "Positioned in the heart of Banani on Kamal Ataturk Avenue, Relaxing Spa Dhaka serves guests from across Banani, Gulshan, Baridhara, Mohakhali, and Uttara who want a calm, structured alternative to busy city streets. Unlike multi-branch chains with varying standards, we operate a single dedicated sanctuary focused on consistency, privacy, and unhurried wellness care.",
      "Our treatment menu features 12 clearly priced 60-minute therapies. Guests seeking traditional, oil-free mobility work can book our signature Thai Massage (৳4,500) or Dry Massage (৳5,000), while those recovering from desk strain or travel fatigue often choose Oil Massage (৳5,500), Hot Oil Massage (৳6,000), Hot Stone Massage (৳6,500), Aroma Body Massage (৳7,500), or Deep Tissue Massage (৳8,000).",
      "For deeper sensory renewal, we also offer Nuru Massage (৳8,500), Body To Body Massage (৳9,000), synchronized Four Hand Massage (৳12,500), Six Hand Massage (৳14,500), and our VIP Couple Massage (৳16,500) in a private dual suite. Every appointment includes fresh linens, organic botanical oils, and direct WhatsApp confirmation so your suite is prepared before you arrive.",
    ],
  },
  {
    rank: 2,
    name: "Lux Thai Spa",
    area: "Gulshan-2, Dhaka",
    address: "House No 1, Road No 95, Gulshan-2, Dhaka 1212",
    bestFor: "24-hour appointment availability in Gulshan-2",
    servicesSummary:
      "Thai, Dry, Oil, Hot Oil, Hot Stone, Aroma, Deep Tissue & Couple Massage (12 options)",
    priceSummary: "From ৳4,500 (60 min)",
    hours: "Open 24 Hours Daily (by appointment)",
    website: "https://luxthaispadhaka.com",
    anchorText: "Lux Thai Spa official website",
    highlights: [
      "Flagship Gulshan-2 address on Road No 95 near Banani",
      "Published 24-hour daily schedule by prior phone or WhatsApp booking",
      "60-minute Thai Massage starts from ৳4,500; Deep Tissue from ৳8,000",
      "12 published treatment options including Hot Stone and Couple sessions",
    ],
    descriptionParagraphs: [
      "Lux Thai Spa operates from a single flagship address at House No 1, Road No 95 in Gulshan-2, placing it within easy reach of both Gulshan and neighboring Banani residents. Its most distinctive published feature is round-the-clock availability—listed as open 24 hours daily—making it a practical option for late-evening travelers, airline crew, or executives working across international time zones.",
      "According to its published service menu, Lux Thai Spa offers 12 treatment choices structured around 60-minute sessions. Core therapies include Thai Massage starting from ৳4,500, Dry Massage from ৳5,000, Oil Massage from ৳5,500, Hot Oil Massage from ৳6,000, Hot Stone Massage from ৳6,500, Aroma Body Massage from ৳7,500, and Deep Tissue Massage starting around ৳8,000, alongside Couple Massage options.",
      "Because all slots are coordinated by prior appointment via phone or WhatsApp (+880 1343-430498), guests are advised to message ahead to confirm therapist availability and final session rates before traveling.",
    ],
  },
  {
    rank: 3,
    name: "Meditative Spa",
    area: "Gulshan, Dhaka",
    address: "Main Gulshan Avenue, Dhaka 1212",
    bestFor: "Flexible 45- to 120-minute session lengths on Gulshan Avenue",
    servicesSummary:
      "Thai, Dry, Oil, Hot Oil, Hot Stone, Deep Tissue, Aroma, Nuru, Body-to-Body & Couple",
    priceSummary: "From ৳4,500",
    hours: "Open Daily, By Appointment (exact hours not published)",
    website: "https://meditativespa.com",
    anchorText: "Meditative Spa official website",
    highlights: [
      "Located on Main Gulshan Avenue, Dhaka 1212",
      "Multiple duration tiers (45, 60, 75, 90, and 120 minutes depending on therapy)",
      "Published starting rates from ৳4,500 (Thai) up to ৳16,500 (Couple)",
      "Exact daily opening and closing clock hours: Not published",
    ],
    descriptionParagraphs: [
      "Situated on Main Gulshan Avenue in Dhaka 1212, Meditative Spa focuses on customizable session durations for guests who want either a shorter focused reset or an extended two-hour ritual. Their published menu spans more than 12 massage and wellness treatments, with select therapies available in 45-, 60-, 75-, 90-, and 120-minute formats.",
      "Published starting prices begin at ৳4,500 for Thai Massage (60/90/120 min) and ৳5,000 for Dry Massage (45/60/90 min). Oil Massage is listed at ৳5,500 for 60 minutes, Hot Oil Massage at ৳6,000 for 60 minutes, Hot Stone Massage at ৳6,500 for 60 minutes, Deep Tissue Massage from ৳8,000, Body-to-Body Massage at ৳9,000 for 60 minutes, and Couple Massage from ৳16,500, alongside Aroma, Nuru, Four Hand, and Six Hand options.",
      "Meditative Spa notes that it is open daily by appointment via WhatsApp or phone (+880 1330-299660), though specific opening and closing clock hours are not published on its site.",
    ],
  },
  {
    rank: 4,
    name: "Dhaka Spa Centre",
    area: "Gulshan-2, Dhaka",
    address: "House # 1/A, Road 90, Gulshan 2, Dhaka 1212",
    bestFor: "Broad menu including Swedish massage, body scrubs & foot therapy",
    servicesSummary:
      "Thai, Swedish, Aromatherapy, Deep Tissue, Hot Stone, Body Scrub, Foot, Couple & Multi-hand",
    priceSummary: "From ৳3,000 (60 min Dry)",
    hours: "Sat–Thu: 10:00 AM – 10:00 PM; Fri: 2:00 PM – 10:00 PM",
    website: "https://dhakaspacentre.com",
    anchorText: "Dhaka Spa Centre official website",
    highlights: [
      "Located at House # 1/A, Road 90, Gulshan 2 serving Gulshan, Banani & Baridhara",
      "Includes Swedish Massage, Body Scrub, and Foot Massage alongside Thai therapies",
      "Published 60-minute guide prices from ৳3,000–৳5,500 (Dry) to ৳16,500 (Six Hand)",
      "Clear weekend hours: Saturday–Thursday 10:00 AM – 10:00 PM; Friday 2:00 PM – 10:00 PM",
    ],
    descriptionParagraphs: [
      "Located at House # 1/A, Road 90 in Gulshan 2, Dhaka Spa Centre serves guests across Gulshan, Banani, and Baridhara with a wide-ranging treatment menu. In addition to traditional Thai, Deep Tissue, Hot Stone, and Aromatherapy sessions, their published service list includes Swedish Massage, Body Scrubs, and dedicated Foot Massage—helpful for visitors looking for lighter relaxation or exfoliation.",
      "Their published 60-minute guide rates cover Dry Massage (৳3,000–৳5,500), Oil Massage (৳4,500–৳6,500), Hot Oil Massage (৳7,000), Couple Massage (৳10,000), Four Hand Massage (৳12,000), and Six Hand Massage (৳16,500), with Body-to-Body and Nuru options also listed. Final pricing and slot confirmation are handled directly when booking.",
      "Operating hours are clearly published as 10:00 AM to 10:00 PM from Saturday through Thursday, and 2:00 PM to 10:00 PM on Fridays. Appointments are coordinated via phone, WhatsApp, or Telegram (+8801609875990).",
    ],
  },
  {
    rank: 5,
    name: "True Thai Spa",
    area: "Gulshan, Dhaka",
    address: "Near Shezad Palace, 109 Gulshan Avenue, Dhaka 1212",
    bestFor: "Soundproof private suites with en-suite rainfall showers",
    servicesSummary:
      "Thai, Dry, Oil, Hot Oil, Hot Stone, Aroma, Deep Tissue, Nuru, Four Hand, Six Hand & Couple",
    priceSummary: "From ৳4,500",
    hours: "10:00 AM – 10:00 PM (Daily)",
    website: "https://truethaispa.com",
    anchorText: "True Thai Spa official website",
    highlights: [
      "Accessible Gulshan Avenue address near Shezad Palace, Dhaka 1212",
      "Soundproof private suites equipped with en-suite rainfall showers",
      "12 published therapies from ৳4,500 (Thai) to ৳16,500 (Couple Massage)",
      "Consistent daily operating hours from 10:00 AM to 10:00 PM",
    ],
    descriptionParagraphs: [
      "True Thai Spa is situated near Shezad Palace at 109 Gulshan Avenue in Dhaka 1212, offering a straightforward daily schedule from 10:00 AM to 10:00 PM. Its published facility overview highlights soundproof private suites equipped with en-suite rainfall showers, an important detail for guests booking oil-based or thermal stone treatments who want to refresh immediately afterward.",
      "The center publishes 12 massage and wellness therapies with clear starting rates: Thai Massage from ৳4,500, Dry Massage from ৳5,000, Oil Massage from ৳5,500, Hot Oil Massage from ৳6,000, Hot Stone Massage from ৳6,500, Aroma Body Massage from ৳7,500, Deep Tissue Massage from ৳8,000, Nuru Massage from ৳8,500, Body-to-Body Massage from ৳9,000, Four Hand Massage from ৳12,500, Six Hand Massage from ৳14,500, and Couple Massage from ৳16,500.",
      "Duration options of 60, 90, and 120 minutes are listed across several core therapies, and concierge bookings are handled via phone or WhatsApp (01327-419437).",
    ],
  },
];

const GUIDE_FAQS: GuideFaq[] = [
  {
    id: "average-price",
    question: "How much does a 60-minute spa session cost in Dhaka City?",
    answer:
      "Across the five Dhaka spas listed in this 2026 guide, standard 60-minute Thai, Dry, or Oil massage sessions typically start between ৳3,000 and ৳5,500. Specialty treatments such as Hot Stone, Aroma Body, Deep Tissue, Four Hand, Six Hand, and VIP Couple suites range from ৳6,500 up to ৳16,500 depending on the center and duration.",
  },
  {
    id: "banani-vs-gulshan",
    question: "Should I choose a spa in Banani or Gulshan?",
    answer:
      "Banani (such as Kamal Ataturk Avenue) and Gulshan (Gulshan Avenue and Gulshan-2) are adjacent neighborhoods connected within minutes. Banani is especially convenient if you are coming from Airport Road, Mohakhali, or Uttara, while Gulshan-2 suits guests near Baridhara and diplomatic zones.",
  },
  {
    id: "thai-vs-oil",
    question: "What is the difference between Traditional Thai Massage and Oil Massage?",
    answer:
      "Traditional Thai Massage is an oil-free therapy performed in loose spa attire, combining rhythmic acupressure and assisted stretching to improve joint mobility. Oil Massage uses warm botanical oils with smooth, flowing strokes to calm the nervous system and ease surface muscle tension.",
  },
  {
    id: "advance-booking",
    question: "Do Dhaka spa centers require advance booking?",
    answer:
      "Yes, advance booking via WhatsApp or phone is strongly recommended at all five centers, particularly for evening slots, Fridays, weekends, and specialized sessions like Couple, Four Hand, or Six Hand massages that require dedicated suite and therapist allocation.",
  },
  {
    id: "private-suites",
    question: "Do these Dhaka spas offer private rooms and showers?",
    answer:
      "Relaxing Spa Dhaka provides 100% private, climate-controlled suites with en-suite facilities, and True Thai Spa publishes soundproof suites with en-suite rainfall showers. For any center you choose, confirm private suite and shower availability when booking.",
  },
  {
    id: "couple-spa-dhaka",
    question: "Can couples book a side-by-side massage in Dhaka?",
    answer:
      "Yes. Relaxing Spa Dhaka offers a VIP dual suite Couple Massage (৳16,500 for 60 minutes) where each guest can select their preferred massage style. Lux Thai Spa, Meditative Spa, Dhaka Spa Centre, and True Thai Spa also list Couple Massage options.",
  },
  {
    id: "late-hours",
    question: "Which spa in Dhaka is open late at night?",
    answer:
      "Relaxing Spa Dhaka is open daily until 11:00 PM. Dhaka Spa Centre and True Thai Spa close at 10:00 PM, while Lux Thai Spa publishes 24-hour availability by prior appointment.",
  },
  {
    id: "how-verified",
    question: "How was the information in this 2026 Dhaka spa guide verified?",
    answer:
      "All addresses, service lists, starting prices, and operating hours were compiled from each spa's official website. Any detail not explicitly listed on a center's website is marked as Not published rather than estimated.",
  },
];

export default function TopSpaInDhakaCityPage() {
  const breadcrumbs = [
    { name: "Home", url: "https://relaxingspadhaka.com/" },
    { name: "Top 5 Spa Centers in Dhaka City", url: PAGE_URL },
  ];

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Top 5 Spa Centers in Dhaka City (2026 Guide)",
    description: PAGE_DESCRIPTION,
    image: OG_IMAGE,
    datePublished: "2026-11-30",
    dateModified: "2026-11-30",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": PAGE_URL,
    },
    author: {
      "@type": "Organization",
      name: "Relaxing Spa Dhaka",
      url: "https://relaxingspadhaka.com/",
    },
    publisher: {
      "@type": "Organization",
      name: "Relaxing Spa Dhaka",
      url: "https://relaxingspadhaka.com/",
    },
  };

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Top 5 Spa Centers in Dhaka City (2026 Guide)",
    numberOfItems: SPAS.length,
    itemListElement: SPAS.map((spa) => ({
      "@type": "ListItem",
      position: spa.rank,
      name: spa.name,
      url: spa.website,
    })),
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: GUIDE_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbs.map((crumb, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: crumb.name,
      item: crumb.url,
    })),
  };

  return (
    <main className="relative min-h-screen bg-[#0B0B0B] text-[#F5F1E8] overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <Navbar />

      <SubpageHero
        title="Top 5 Spa Centers in Dhaka City (2026 Guide)"
        subtitle="DHAKA WELLNESS DIRECTORY • 2026"
        description="A transparent, fact-checked comparison of five established spa and Thai massage centers across Banani and Gulshan—covering verified addresses, starting prices, hours, and booking links."
        breadcrumbs={breadcrumbs}
        bgImage={OG_IMAGE}
      />

      <TopSpaList spas={SPAS} faqs={GUIDE_FAQS} />

      <BookingCTA />
      <Footer />
      <WhatsAppButton />
      <MobileBookingBar />
    </main>
  );
}
