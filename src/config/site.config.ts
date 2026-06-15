export const site = {
  brand: {
    name: "Le Kibou",
    tagline: "La cuisine burkinabè, à sa juste table.",
    logo: null,
    theme: "gastronomique" as const,
    colors: {
      primary: "hsl(16,55%,32%)",
      accent: "hsl(36,55%,48%)",
      bg: "hsl(38,30%,96%)",
      ink: "hsl(22,40%,8%)",
    },
    fonts: {
      heading: "Cormorant Garamond",
      body: "Inter",
    },
  },
  contact: {
    whatsapp: "22644608789",
    phoneDisplay: "+226 44 60 87 89",
    address: "Avenue Kwame Nkrumah, Zogona, Ouagadougou",
    mapImage: "/img/lieu-jardin-jour.webp",
    hours: {
      0: null,
      1: [["11:30", "14:30"], ["18:30", "23:00"]],
      2: [["11:30", "14:30"], ["18:30", "23:00"]],
      3: [["11:30", "14:30"], ["18:30", "23:00"]],
      4: [["11:30", "14:30"], ["18:30", "23:00"]],
      5: [["11:30", "14:30"], ["18:30", "23:30"]],
      6: [["12:00", "23:30"]],
    } as Record<number, string[][] | null>,
  },
  menu: [
    {
      category: "Entrées",
      items: [
        {
          name: "Salade du marché",
          price: "2 500 F",
          desc: "Légumes frais du marché, vinaigrette au gingembre et citronnelle.",
          img: "/img/entree-salade.webp",
          tag: "",
        },
        {
          name: "Crevettes grillées",
          price: "4 500 F",
          desc: "Crevettes du fleuve, marinade citron-piment, sauce arachide maison.",
          img: "/img/entree-crevettes.webp",
          tag: "Chef",
        },
      ],
    },
    {
      category: "Plats",
      items: [
        {
          name: "Capitaine braisé",
          price: "à partir de 4 500 F",
          desc: "Filet de capitaine du fleuve, sauce gombo, riz parfumé.",
          img: "/img/plat-capitaine.webp",
          tag: "Best-seller",
        },
        {
          name: "Poulet bicyclette",
          price: "3 800 F",
          desc: "Poulet fermier braisé lentement, épices du sahel, légumes de saison.",
          img: "/img/plat-poulet-bicyclette.webp",
          tag: "",
        },
        {
          name: "Brochettes mixtes",
          price: "3 200 F",
          desc: "Bœuf et agneau marinés, sauce yalgha, pain maison.",
          img: "/img/plat-brochettes.webp",
          tag: "",
        },
        {
          name: "Riz au poulet du terroir",
          price: "2 800 F",
          desc: "Riz thiéboudienne revisité, poulet local, légumes fondants.",
          img: "/img/plat-riz-poulet.webp",
          tag: "",
        },
      ],
    },
    {
      category: "Desserts",
      items: [
        {
          name: "Dégué maison",
          price: "1 500 F",
          desc: "Mil fermenté, lait frais, miel du Sourou.",
          img: "/img/dessert-degue.jpg",
          tag: "Maison",
        },
        {
          name: "Fondant chocolat",
          price: "2 000 F",
          desc: "Cœur coulant, glace à la vanille de Madagascar.",
          img: "/img/dessert-fondant.jpg",
          tag: "",
        },
      ],
    },
    {
      category: "Boissons",
      items: [
        {
          name: "Smoothie tropical",
          price: "1 800 F",
          desc: "Mangue, papaye, hibiscus, sans alcool.",
          img: "/img/boisson-smoothie.webp",
          tag: "",
        },
      ],
    },
  ],
  story:
    "Le Kibou est né d'une conviction simple : la cuisine burkinabè mérite une table à sa hauteur. Fondé par la famille Traoré, ce restaurant à Zogona propose une cuisine du terroir revisitée avec soin — des produits du marché central, des recettes transmises de génération en génération, et un cadre qui rend honneur à notre culture. Chaque plat raconte Ouagadougou.",
  reviews: [
    {
      author: "Aïcha K.",
      area: "Ouaga 2000",
      text: "Un repas inoubliable. Le capitaine braisé est une merveille, et l'ambiance du jardin le soir est magique.",
      stars: 5,
    },
    {
      author: "Mohamed S.",
      area: "Pissy",
      text: "Enfin un restaurant qui fait honneur à notre cuisine. Service impeccable, prix honnêtes.",
      stars: 5,
    },
    {
      author: "Fatou D.",
      area: "Zogona",
      text: "Le meilleur dégué de la ville. J'y emmène tous mes invités de passage.",
      stars: 5,
    },
  ],
  showReviews: true,
  geo: { lat: 12.3569, lng: -1.5353 },
};
