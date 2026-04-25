import menu from "./menu-data.json";

export type Dish = {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  image: string;
};

export const DISHES = menu as Dish[];

export const CATEGORIES = [
  "Pakketten",
  "Wraps",
  "Çiğköftem",
  "Sushi ciğköftem",
  "Çiğköftem taco",
  "Vegetarische nuggets",
  "Gevulde köfte",
  "Falafel",
  "Extra's",
  "Desserts",
  "Dranken",
] as const;

export const SIGNATURE_DISHES: string[] = [
  "product7",  // Familie pakket 40 stuks
  "product1",  // Big wrap
  "product12", // 1 kilo çiğköfte
  "product14", // 10 stuks sushi
  "product19", // Cigkoftem taco 2x
];

export const RESTAURANT = {
  name: "Çiğköftem Amersfoort",
  address: "Van Randwijcklaan 18, 3814 AL Amersfoort",
  phone: "033 475 6715",
  rating: 5,
  reviews: 31,
  established: 2024,
  geo: { lat: 52.16084, lng: 5.398768 },
};

export const HOURS = [
  { day: "Maandag", open: null, close: null, label: "Gesloten" },
  { day: "Dinsdag", open: "13:15", close: "22:00", label: "13:15 — 22:00" },
  { day: "Woensdag", open: "13:15", close: "22:00", label: "13:15 — 22:00" },
  { day: "Donderdag", open: "13:15", close: "22:00", label: "13:15 — 22:00" },
  { day: "Vrijdag", open: "13:15", close: "22:00", label: "13:15 — 22:00" },
  { day: "Zaterdag", open: "13:15", close: "22:00", label: "13:15 — 22:00" },
  { day: "Zondag", open: "13:15", close: "22:00", label: "13:15 — 22:00" },
];

export function bySignature() {
  return SIGNATURE_DISHES
    .map(id => DISHES.find(d => d.id === id))
    .filter(Boolean) as Dish[];
}

export function byCategory(cat: string) {
  return DISHES.filter(d => d.category === cat);
}

export function getDish(id: string) {
  return DISHES.find(d => d.id === id);
}

export function eur(n: number) {
  return `€${n.toFixed(2).replace(".", ",")}`;
}
