/* Usman Rice Mills — centralized demo content.
   Business-specific claims remain sample/unverified until confirmed.
*/
window.SITE_DATA = {
  DEMO_MODE: true,
  brand: { name: "Usman Rice Mills", tagline: "From Grain to Greatness", location: "Arifwala, Punjab, Pakistan", verified: false },
  contact: { phone: "03XX-XXXXXXX", whatsapp: "92XXXXXXXXXX", email: "info@example.com", address: "Address to be confirmed, Arifwala, Punjab, Pakistan", verified: false },
  navigation: [
    ["Home", "index.html"], ["About", "about.html"], ["Products", "products.html"],
    ["Processing", "processing.html"], ["Facilities", "facilities.html"], ["Quality", "quality.html"],
    ["Packaging", "packaging.html"], ["Gallery", "gallery.html"], ["FAQ", "faq.html"], ["Contact", "contact.html"]
  ],
  productCategories: ["Basmati", "Non-Basmati"],
  productForms: ["White", "Steam", "Sella / Parboiled", "Brown"],
  products: [
    {name:"Super Kernel Basmati",category:"Basmati",form:"White",note:"Illustrative item; confirm variety and specification."},
    {name:"1121 Basmati",category:"Basmati",form:"Steam",note:"Illustrative item; confirm variety and specification."},
    {name:"1121 Basmati",category:"Basmati",form:"Sella / Parboiled",note:"Illustrative item; confirm variety and specification."},
    {name:"1509 Basmati",category:"Basmati",form:"White",note:"Illustrative item; confirm variety and specification."},
    {name:"IRRI-6",category:"Non-Basmati",form:"White",note:"Illustrative item; confirm variety and specification."},
    {name:"IRRI-9",category:"Non-Basmati",form:"Sella / Parboiled",note:"Illustrative item; confirm variety and specification."}
  ],
  process: [
    "Paddy intake and initial inspection", "Pre-cleaning", "Drying and conditioning",
    "Steaming or parboiling (where required)", "Dehusking and paddy separation",
    "Milling and polishing", "Grading and colour sorting", "Quality review", "Packing and dispatch"
  ],
  quality: ["Moisture content", "Broken percentage", "Head rice", "Grain length", "Foreign matter"],
  packaging: ["PP woven bags", "BOPP laminated bags", "Jute bags", "Poly bags", "Cartons", "FIBC jumbo bags"],
  demoNotice: "DEMO CONTENT — product ranges, specifications, facilities, certifications, capacity, contact details and availability require confirmation from the business."
};
