export const periodos = [
  {
    id: 1,
    period: "Jomon",
    years: "14.000 - 300 a. C.",
    description: "Periodo caracterizado por las comunidades cazadoras, recolectoras y la cerámica.",
    image: "Jomon.jpg",
  },
  {
    id: 2,
    period: "Yayoi",
    years: "300 a. C. - 300 d. C.",
    description: "Se introdujeron el cultivo del arroz y nuevas técnicas metalúrgicas.",
    image: "Yayoi.jpg",
  },
  {
    id: 3,
    period: "Kofun",
    years: "300 - 538",
    description: "Destaca por sus grandes túmulos funerarios.",
    image: "Kofun.jpg",
  },
  {
    id: 4,
    period: "Asuka",
    years: "538 - 710",
    description: "Periodo de expansión del budismo y de influencia cultural china.",
    image: "Asuka.jpg",
  },
  {
    id: 5,
    period: "Nara",
    years: "710 - 794",
    description: "Se estableció una capital permanente en Nara.",
    image: "Nara.jpg",
  },
  {
    id: 6,
    period: "Heian",
    years: "794 - 1185",
    description: "Época de florecimiento de la cultura cortesana japonesa.",
    image: "Heian.jpg",
  },
  {
    id: 7,
    period: "Kamakura",
    years: "1185 - 1333",
    description: "Comienza el gobierno militar de los shogunes.",
    image: "Kamakura.jpg",
  },
  {
    id: 8,
    period: "Muromachi",
    years: "1336 - 1573",
    description: "Periodo marcado por el poder de los shogunes Ashikaga.",
    image: "Muromachi.jpg",
  },
  {
    id: 9,
    period: "Momoyama",
    years: "1573 - 1603",
    description: "Etapa de reunificación política de Japón.",
    image: "Momoyama.jpg",
  },
  {
    id: 10,
    period: "Edo",
    years: "1603 - 1868",
    description: "Largo periodo de gobierno del shogunato Tokugawa.",
    image: "Edo.jpg",
  },
  {
    id: 11,
    period: "Meiji",
    years: "1868 - 1912",
    description: "Modernización y apertura de Japón al mundo.",
    image: "Meiji.jpg",
  },
  {
    id: 12,
    period: "Taisho",
    years: "1912 - 1926",
    description: "Periodo de cambios políticos, sociales y culturales.",
    image: "Taisho.jpg",
  },
  {
    id: 13,
    period: "Showa",
    years: "1926 - 1989",
    description: "Una etapa de grandes transformaciones para Japón.",
    image: "Showa.jpg",
  },
  {
    id: 14,
    period: "Heisei",
    years: "1989 - 2019",
    description: "Periodo de importantes cambios económicos y tecnológicos.",
    image: "Heisei.jpg",
  },
  {
    id: 15,
    period: "Reiwa",
    years: "2019 - actualidad",
    description: "Era actual de Japón.",
    image: "Reiwa.jpg",
  },
];

export async function getPeriodos() {
  return periodos;
}

export async function getPeriodo(periodo) {
  return periodos.find((item) => item.period === periodo);
}