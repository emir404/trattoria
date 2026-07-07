// Curated selection of signature dishes, transcribed verbatim from the
// Trattoria Lara knowledge base (trattoria-lara.de/speisekarte). Prices in EUR.
// The full menu lives at https://trattoria-lara.de/speisekarte/.

export type MenuItem = {
  name: string;
  price: string;
  description: string;
};

export type MenuCategory = {
  title: string;
  italian: string;
  items: MenuItem[];
};

export const FULL_MENU_URL = "https://trattoria-lara.de/speisekarte/";

export const MENU: MenuCategory[] = [
  {
    title: "Vorspeisen",
    italian: "Antipasti",
    items: [
      { name: "Bruscetta", price: "5,50", description: "Aromatische Tomaten, Zwiebeln, Knoblauch, Olivenöl" },
      { name: "Mozzarella Caprese", price: "9,50", description: "Frische Tomaten, Mozzarella, Basilikum, Olivenöl" },
      { name: "Vitello Tonato", price: "13,50", description: "Kalbfleisch mit Thunfischsauce" },
      { name: "Carpaccio", price: "13,50", description: "Hauchdünn geschnittenes Rinderfilet, Rucola, Parmesan, Zitronenöl" },
    ],
  },
  {
    title: "Pizzen",
    italian: "Pizza",
    items: [
      { name: "Margherita", price: "9,00", description: "Tomatensauce und Käse" },
      { name: "Pizza Trattoria", price: "13,50", description: "Mozzarella, Parmaschinken, Rucola, Parmesanraspel" },
      { name: "Pizza Lara", price: "14,50", description: "Riesengarnelen, Krabben, Champignons, Muscheln, Knoblauch" },
      { name: "Diavolo", price: "12,50", description: "Milde Peperoni, Artischocken, scharfe Salami" },
    ],
  },
  {
    title: "Nudelgerichte",
    italian: "Pasta",
    items: [
      { name: "Spaghetti Carbonara", price: "11,00", description: "Speck, Eier, Parmesan in einer Sahnesauce" },
      { name: "Tagliatelle Salmone", price: "14,00", description: "Lachs und Knoblauch in Tomaten-Sahne-Sauce" },
      { name: "Tagliatelle Mari e Monti", price: "14,00", description: "Verschiedene Fischsorten und Gemüse in leichter Tomatensauce" },
      { name: "Penne all Arrabbiata", price: "10,50", description: "Tomatensoße, scharfe Peperoncini und Knoblauch" },
    ],
  },
  {
    title: "Fisch & Fleisch",
    italian: "Pesce e Carne",
    items: [
      { name: "Salmone alla Griglia", price: "22,50", description: "Lachsfilet vom Grill" },
      { name: "Scampi alla Griglia", price: "26,50", description: "Riesengarnelen vom Grill" },
      { name: "Scaloppine al Limone", price: "19,50", description: "Schweinefilet in Zitronensauce" },
      { name: "Bistecca alla Griglia", price: "26,50", description: "Rumpsteak vom Grill" },
    ],
  },
];
