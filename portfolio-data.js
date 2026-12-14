// type: "video" (YouTube ID) or "gallery" (images). cat: wedding | pageant | fiesta | photo | other
const img = (s, w = 1280, h = 720) => `https://picsum.photos/seed/${s}/${w}/${h}`;
export const FILTERS = [
  { id: "all", label: "All Work" }, { id: "wedding", label: "Weddings & Prenup" },
  { id: "pageant", label: "Pageants & Events" }, { id: "fiesta", label: "Fiestas & Highlights" },
  { id: "photo", label: "Photography" }, { id: "other", label: "Other Events" }
];
export const PORTFOLIO = [
  { id: 1, cat: "wedding", type: "video", yt: "ScMzIvxBSi4", title: "Marco & Bea", venue: "Tagaytay City", deliverable: "Same-Day Edit + Full Photo Coverage", eventType: "Wedding / Prenup", thumb: img("wedding1") },
  { id: 2, cat: "wedding", type: "gallery", title: "Prenup in the Pines", venue: "Baguio City", deliverable: "Prenup Photo Set, 60 Edited Images", eventType: "Wedding / Prenup", thumb: img("prenup2"), images: ["prenup2", "prenup3", "prenup4", "prenup5", "prenup6"].map(s => img(s)) },
  { id: 3, cat: "pageant", type: "video", yt: "aqz-KE-bpKQ", title: "Miss Davao Coronation Night", venue: "Davao City", deliverable: "Live Coverage + Highlight Reel", eventType: "Pageant", thumb: img("pageant1") },
  { id: 4, cat: "pageant", type: "gallery", title: "Binibining Panabo Finals", venue: "Panabo, Davao del Norte", deliverable: "Backstage + Stage Photo Coverage", eventType: "Pageant", thumb: img("pageant2"), images: ["pageant2", "pageant3", "pageant4", "pageant5"].map(s => img(s)) },
  { id: 5, cat: "fiesta", type: "video", yt: "jNQXAC9IVRw", title: "Kadayawan Festival Street Dance", venue: "Davao City", deliverable: "Festival Highlight Film, 4K", eventType: "Fiesta / Festival", thumb: img("fiesta1") },
  { id: 6, cat: "fiesta", type: "gallery", title: "Fiesta sa Barangay", venue: "Digos City", deliverable: "Full-Day Photo Documentation", eventType: "Fiesta / Festival", thumb: img("fiesta2"), images: ["fiesta2", "fiesta3", "fiesta4", "fiesta5", "fiesta6"].map(s => img(s)) },
  { id: 7, cat: "photo", type: "gallery", title: "Editorial Portraits", venue: "Studio, Davao City", deliverable: "Portrait Session, Retouched", eventType: "Other (Debut, Birthday, Corporate, etc.)", thumb: img("portrait1"), images: ["portrait1", "portrait2", "portrait3", "portrait4"].map(s => img(s)) },
  { id: 8, cat: "other", type: "video", yt: "ScMzIvxBSi4", title: "Isabelle's 18th Debut", venue: "Matina, Davao City", deliverable: "Same-Day Edit + 18 Roses Coverage", eventType: "Other (Debut, Birthday, Corporate, etc.)", thumb: img("debut1") },
  { id: 9, cat: "other", type: "gallery", title: "Brand Launch Night", venue: "Makati City", deliverable: "Corporate Event Photo + Recap Reel", eventType: "Other (Debut, Birthday, Corporate, etc.)", thumb: img("launch1"), images: ["launch1", "launch2", "launch3", "launch4", "launch5"].map(s => img(s)) },
  { id: 10, cat: "wedding", type: "gallery", title: "Church Wedding, Full Story", venue: "Cebu City", deliverable: "400+ Edited Photos", eventType: "Wedding / Prenup", thumb: img("wedding2"), images: ["wedding2", "wedding3", "wedding4", "wedding5"].map(s => img(s)) }
];
