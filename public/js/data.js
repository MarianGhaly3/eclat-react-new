/* ============================================================
   ÉCLAT — data.js
   Catalogue data (categories, products, reviews). Plain globals so
   pages work from file:// with no bundler. In React this becomes
   src/data/*.js and is imported instead of read from window.
   ============================================================ */
window.CATEGORIES = [
  { id: "eyewear", name: "Eyewear", short: "Glasses", img: "img/p-aviator.webp", banner: "img/cat-eyewear-banner.webp",
    blurb: "Sunglasses and optical frames, fitted to your face shape in real time.", subs: ["Sunglasses", "Optical", "Blue-light", "Cat-eye", "Aviator"] },
  { id: "earrings", name: "Earrings", short: "Earrings", img: "img/p-hoops.webp", banner: "img/look2.webp",
    blurb: "Hoops, drops and studs that move with you on camera.", subs: ["Hoops", "Drops", "Studs", "Pearls"] },
  { id: "necklaces", name: "Necklaces", short: "Necklaces", img: "img/p-flower.webp", banner: "img/look3.webp",
    blurb: "Dainty chains and statement pendants, layered live.", subs: ["Pendants", "Layered", "Chokers", "Gold"] },
  { id: "makeup", name: "Makeup", short: "Makeup", img: "img/p-lipstick.webp", banner: "img/look1.webp",
    blurb: "Lip, cheek and eye shades matched to your skin tone by AI.", subs: ["Lips", "Cheeks", "Eyes", "Gloss"] },
  { id: "rings", name: "Rings", short: "Rings", img: "img/p-ring.webp", banner: "img/look2.webp",
    blurb: "Fine rings in gold and rose, sized with confidence.", subs: ["Solitaire", "Stacking", "Gemstone"] },
  { id: "hair", name: "Hair Accessories", short: "Hair", img: "img/p-clip.webp", banner: "img/look3.webp",
    blurb: "Claws, pins and bands to finish the look.", subs: ["Claw clips", "Pins", "Bands"] },
];

// tryon: glasses | earrings | necklace | lips | blush | eyes | null
window.PRODUCTS = [
  { id: "sol-aviator", name: "Solène Aviator", cat: "eyewear", sub: "Aviator", price: 128, old: 160, rating: 4.8, reviews: 412, img: "img/p-aviator.webp", model: "img/m-aviator.webp", tag: "Bestseller", tryon: "glasses", overlay: "img/ov-aviator.png", lens: "#6b4a3a",
    colors: [["Gold / Brown", "#C8A165"], ["Rose / Pink", "#E9A3B4"], ["Silver / Grey", "#B9B9C2"]], fit: "Oval · Heart · Square", isNew: false },
  { id: "mila-cateye", name: "Mila Cat-Eye", cat: "eyewear", sub: "Cat-eye", price: 112, rating: 4.7, reviews: 268, img: "img/p-cateye.webp", model: "img/look1.webp", tag: "Trending", tryon: "glasses", lens: "#2a1a14", frame: "#5a3420",
    colors: [["Tortoise", "#7A4A2A"], ["Noir", "#1E1A1C"], ["Blush", "#E9B7C2"]], fit: "Round · Oval", isNew: true },
  { id: "aria-round", name: "Aria Round Optical", cat: "eyewear", sub: "Optical", price: 96, rating: 4.6, reviews: 189, img: "img/p-round.webp", model: "img/look2.webp", tryon: "glasses", lens: "rgba(255,255,255,.08)", frame: "#C8A165", thin: true,
    colors: [["Gold", "#C8A165"], ["Silver", "#B9B9C2"]], fit: "Square · Heart", isNew: false },
  { id: "rosa-square", name: "Rosa Oversized", cat: "eyewear", sub: "Sunglasses", price: 118, rating: 4.5, reviews: 97, img: "img/p-rose.webp", model: "img/look1.webp", tag: "New", tryon: "glasses", lens: "#e58aa2", frame: "#f0b6c4",
    colors: [["Rose Clear", "#F0B6C4"], ["Champagne", "#E6CFA5"]], fit: "Round · Oval · Heart", isNew: true },
  { id: "lou-hoops", name: "Lou Chunky Hoops", cat: "earrings", sub: "Hoops", price: 64, rating: 4.9, reviews: 530, img: "img/p-hoops.webp", model: "img/look3.webp", tag: "Bestseller", tryon: "earrings", style: "hoop",
    colors: [["18k Gold", "#D4AF6A"], ["Silver", "#C9C9D1"]], fit: "All face shapes", isNew: false },
  { id: "perla-drops", name: "Perla Drop Earrings", cat: "earrings", sub: "Pearls", price: 72, rating: 4.8, reviews: 221, img: "img/p-pearl.webp", model: "img/look2.webp", tryon: "earrings", style: "pearl",
    colors: [["Pearl / Gold", "#F3ECE2"]], fit: "Oval · Long", isNew: true },
  { id: "fleur-pendant", name: "Fleur Pendant Necklace", cat: "necklaces", sub: "Pendants", price: 84, rating: 4.9, reviews: 344, img: "img/p-flower.webp", model: "img/hero.webp", tag: "Loved", tryon: "necklace", style: "flower",
    colors: [["Gold / White", "#D4AF6A"]], fit: "All necklines", isNew: false },
  { id: "trio-layered", name: "Trio Layered Chains", cat: "necklaces", sub: "Layered", price: 98, old: 120, rating: 4.7, reviews: 156, img: "img/p-layered.webp", model: "img/look3.webp", tryon: "necklace", style: "layered",
    colors: [["Gold", "#D4AF6A"]], fit: "V-neck · Crew", isNew: false },
  { id: "velvet-berry", name: "Velvet Berry Lipstick", cat: "makeup", sub: "Lips", price: 32, rating: 4.8, reviews: 902, img: "img/p-lipstick.webp", model: "img/look1.webp", tag: "AI Match", tryon: "lips",
    colors: [["Berry", "#9E1F4B"], ["Rosewood", "#B5576A"], ["Cherry", "#C21E36"], ["Nude Rose", "#C98A84"]], fit: "Warm · Neutral · Cool", isNew: false },
  { id: "glaze-gloss", name: "Glaze Lip Gloss Duo", cat: "makeup", sub: "Gloss", price: 28, rating: 4.6, reviews: 318, img: "img/p-gloss.webp", model: "img/look3.webp", tryon: "lips", gloss: true,
    colors: [["Nude Rose", "#D08A88"], ["Cherry", "#D02C4A"]], fit: "All undertones", isNew: true },
  { id: "peach-blush", name: "Peach Glow Blush", cat: "makeup", sub: "Cheeks", price: 30, rating: 4.7, reviews: 275, img: "img/p-blush.webp", model: "img/look2.webp", tryon: "blush",
    colors: [["Peach", "#F49A86"], ["Petal", "#EE8FA8"], ["Mauve", "#C27E92"]], fit: "Fair · Medium · Deep", isNew: false },
  { id: "dusk-palette", name: "Dusk Rose Eye Palette", cat: "makeup", sub: "Eyes", price: 46, old: 54, rating: 4.8, reviews: 188, img: "img/p-palette.webp", model: "img/look1.webp", tryon: "eyes",
    colors: [["Rose", "#B9707E"], ["Bronze", "#9A6A48"], ["Mauve", "#8E6177"]], fit: "All eye shapes", isNew: false },
  { id: "petal-ring", name: "Petal Pink Stone Ring", cat: "rings", sub: "Gemstone", price: 58, rating: 4.6, reviews: 74, img: "img/p-ring.webp", model: "img/look2.webp", tryon: null,
    colors: [["Gold / Pink", "#D4AF6A"]], fit: "Sizes 5–9", isNew: true },
  { id: "nacre-clip", name: "Nacre Pearl Claw Clip", cat: "hair", sub: "Claw clips", price: 26, rating: 4.5, reviews: 129, img: "img/p-clip.webp", model: "img/look3.webp", tryon: null,
    colors: [["Gold / Pearl", "#E9DCC7"]], fit: "Medium · Thick hair", isNew: false },
];

window.REVIEWS = [
  { name: "Nour A.", city: "Alexandria", text: "Tried six frames in two minutes and picked the right one first time. The fit score was spot on.", stars: 5 },
  { name: "Sara M.", city: "Cairo", text: "The lipstick shade looked exactly the same in person. No more guessing from swatches.", stars: 5 },
  { name: "Lina K.", city: "Dubai", text: "Mix & Match let me build a full look — glasses, hoops and a lip — before I paid for anything.", stars: 4 },
];
