// ------------------------------------------------------------------
// Edit this file to change contact details and gallery photos.
// Everything on the page reads from here, so you only change it once.
// ------------------------------------------------------------------
window.SITE_CONFIG = {
  name: "The JARG Retreat",

  // Phone in international format, digits only for WhatsApp (no +, spaces or dashes)
  phoneDisplay: "+91 83683 49998",
  phoneTel: "+918368349998",
  whatsappNumber: "919818813556",
  whatsappDefaultMessage: "Hi! I'd like to enquire about a stay at The JARG Retreat.",

  email: "thejargretreat@gmail.com",

  address: "25 Oxy Green, Sector 150, Greater Noida, Uttar Pradesh",
  // Get this from Google Maps > Share > Embed a map > copy the src="..." URL
  // TODO: replace with the real embed URL for "25 Oxy Green, Sector 150, Greater Noida"
  mapEmbedUrl:
    "https://www.google.com/maps?q=25+Oxy+Green+Sector+150+Greater+Noida&output=embed",

  // Gallery: photos live in images/. category must match one of the
  // filter buttons in index.html: rooms, outdoor, pool
  gallery: [
    { src: "images/front-view.jpg", alt: "Front view of the farmhouse with garden and lawn", category: "outdoor" },
    { src: "images/living-room.jpg", alt: "Living room with teak sofa set opening onto the veranda", category: "rooms" },
    { src: "images/pool.jpg", alt: "Private swimming pool with underwater lights", category: "pool" },
    { src: "images/bedroom.jpg", alt: "Bedroom with king-size bed and bedside lamps", category: "rooms" },
    { src: "images/veranda-seating.jpg", alt: "Veranda with wicker seating and hanging swing chair", category: "outdoor" },
    { src: "images/garden-pool-sunset.jpg", alt: "Pool and garden at sunset", category: "pool" },
    { src: "images/lounge-tv.jpg", alt: "Lounge with TV and hallway to the bedrooms", category: "rooms" },
    { src: "images/veranda-walkway.jpg", alt: "Pillared veranda and paved walkway lined with plants", category: "outdoor" },
    { src: "images/bathroom.jpg", alt: "Bathroom with marble-style tiles and gold wash basin", category: "rooms" },
    { src: "images/lawn.jpg", alt: "Open lawn surrounded by trees", category: "outdoor" },
    { src: "images/hallway.jpg", alt: "Hallway with bedroom doors and framed artwork", category: "rooms" },
    { src: "images/entrance-gate.jpg", alt: "Gated entrance and paved parking area", category: "outdoor" },
  ],
};
