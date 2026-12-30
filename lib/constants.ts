export const BUSINESS = {
  name: "NJ Aircon Services",
  phone: "0938-503-2512",
  facebookUrl: "https://www.facebook.com/CoolTechApplianceServices", // TODO: Update when page name changes
  facebookMessengerUrl: "https://m.me/CoolTechApplianceServices", // TODO: Update when page name changes
  hours: "daily, 9 AM – 5 PM",
  openingHoursSchema: "Mo-Su 09:00-17:00", // Format Google reads
  serviceArea: "General Santos City & nearby areas",
  email: "", // Optional: add your email address
};

// Keep in sync with hours and openingHoursSchema above
export const OPENING_HOURS = [
  { day: "Sunday", time: "9:00 AM – 5:00 PM" },
  { day: "Monday", time: "9:00 AM – 5:00 PM" },
  { day: "Tuesday", time: "9:00 AM – 5:00 PM" },
  { day: "Wednesday", time: "9:00 AM – 5:00 PM" },
  { day: "Thursday", time: "9:00 AM – 5:00 PM" },
  { day: "Friday", time: "9:00 AM – 5:00 PM" },
  { day: "Saturday", time: "9:00 AM – 5:00 PM" },
];

// Start times customers can pick on the booking and quote pages.
// Lunch break is 12 PM to 1 PM.
export const TIME_SLOTS = [
  { value: "09:00", label: "9:00 AM" },
  { value: "10:00", label: "10:00 AM" },
  { value: "11:00", label: "11:00 AM" },
  { value: "13:00", label: "1:00 PM" },
  { value: "14:00", label: "2:00 PM" },
  { value: "15:00", label: "3:00 PM" },
  { value: "16:00", label: "4:00 PM" },
];

export const SERVICE_AREAS = [
  { name: "General Santos City", note: "Full coverage across GenSan" },
  { name: "Alabel", note: "Serving Alabel, Sarangani Province" },
  { name: "Malapatan", note: "Serving Malapatan and nearby barangays" },
  { name: "Polomolok", note: "Available in Polomolok, South Cotabato" },
];

export const SERVICE_CATEGORIES = [
  {
    name: "Window Type / Non-Inverter",
    duration: "45 mins/unit",
    description:
      "Standard filter and coil cleaning for single-piece window-mounted units. Ideal for regular home maintenance.",
    tiers: [
      { hp: "0.5 HP", price: 650 },
      { hp: "1 HP – 1.5 HP", price: 825 },
      { hp: "Over 1.5 HP", price: 925 },
    ],
  },
  {
    name: "Window Type Inverter",
    duration: "45 mins/unit",
    description:
      "Filter and coil cleaning for energy-efficient inverter window units. Same thorough process, inverter-safe procedure.",
    tiers: [
      { hp: "0.5 HP", price: 725 },
      { hp: "1 HP – 1.5 HP", price: 925 },
      { hp: "Over 1.5 HP", price: 1225 },
    ],
  },
  {
    name: "Split Type / Non-Inverter",
    duration: "2 hrs/unit",
    description:
      "Full disassembly and thorough cleaning for standard split-type units — indoor and outdoor unit included.",
    tiers: [
      { hp: "1 HP – 2.5 HP", price: 1125 },
    ],
  },
  {
    name: "Split Type Inverter",
    duration: "2 hrs/unit",
    description:
      "Full disassembly and thorough cleaning for modern split-type inverter units — indoor and outdoor unit included.",
    tiers: [
      { hp: "1 HP – 2.5 HP", price: 1325 },
    ],
  },
];

// Flat list used in booking form dropdowns
export const SERVICE_OPTIONS = SERVICE_CATEGORIES.flatMap((cat) =>
  cat.tiers.map((tier) => ({
    label: `${cat.name} (${tier.hp})`,
    value: `${cat.name} — ${tier.hp}`,
    price: tier.price,
    duration: cat.duration,
    category: cat.name,
    hp: tier.hp,
  }))
);

// Shown on the booking page
export const SERVICE_INCLUDES = [
  "Pressure washing of the unit",
  "Condenser and filter cleaning",
  "Cooling coils and fan inspection",
];

export const BOOKING_NOTES = [
  "₱250 due if canceled while technician is on-site.",
  "+₱150 for unit located above 10ft/3m",
  "Materials, repairs, and freon not included",
];

// Shown on the aircon repair page
export const REPAIR = {
  checkUpFee: 250,
  feeNotes: [
    "Covers the aircon check-up and diagnosis",
    "Repairs, materials, and freon are not included",
    "We tell you the repair cost before any work starts",
  ],
  problems: [
    { title: "Not Cooling", description: "The unit runs, but the room stays warm even at a low temperature setting." },
    { title: "Water Leaking", description: "Water is dripping from the indoor unit or running down the wall." },
    { title: "Not Turning On", description: "The unit doesn't respond, or it turns off by itself after a few minutes." },
    { title: "Strange Noises", description: "You hear rattling, grinding, or buzzing that wasn't there before." },
    { title: "Ice on the Unit", description: "Ice is forming on the coils or pipes. Turn the unit off and have it checked." },
    { title: "Higher Electric Bill", description: "Your bill went up even though you use your aircon the same way." },
  ],
  steps: [
    { title: "Contact us", description: "Call or message us with your location, aircon type, and what's wrong." },
    { title: "We check the unit", description: "A technician visits, inspects your aircon, and finds the cause of the problem." },
    { title: "You decide", description: "We explain what needs fixing and how much it costs before any repair work starts." },
  ],
};

export const WHY_CHOOSE_US = [
  {
    title: "Experienced Technicians",
    description:
      "Our team is trained and experienced in servicing all major aircon brands — Samsung, LG, Carrier, Daikin, and more.",
  },
  {
    title: "Affordable Prices",
    description:
      "We offer competitive rates without hidden charges. What you see on the price list is what you pay.",
  },
  {
    title: "Same-Day Service Available",
    description:
      "Need urgent aircon cleaning? We accommodate same-day bookings when slots are available.",
  },
  {
    title: "Satisfaction Guaranteed",
    description:
      "We're not done until you're happy. Our work is backed by our commitment to quality service.",
  },
];

// ElevenLabs AI receptionist button on the homepage. Set to "" to hide it.
// This ID is public by design (it is not an API key).
export const RECEPTIONIST_AGENT_ID: string = "agent_0401mb1fw41sfzj9yqt2pz722dn6";
