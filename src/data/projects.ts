export interface Project {
  id: string;
  title: string;
  location: string;
  year: string;
  category: string;
  area: string;
  image: string;
  gallery: string[];
  challenge: string;
  approach: string[];
}

export const projects: Project[] = [
  {
    id: "villa-zevaco",
    title: "Villa Zevaco Restoration",
    location: "Casablanca, Morocco",
    year: "2023",
    category: "Residential",
    area: "1,200 sqm",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2053&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1974&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    ],
    challenge: "Restoring a masterpiece by Jean-François Zevaco required a delicate balance between preserving the original mid-century modernist vision and adapting the structure for contemporary living standards.",
    approach: [
      "Our intervention focused on meticulous restoration of the iconic concrete shell and the fluid spatial sequences that define Zevaco's work. We conducted extensive archival research to understand the original material palette and structural logic.",
      "Modern systems were discreetly integrated without compromising the architectural integrity. The interior spaces were reimagined to enhance natural light and cross-ventilation, honoring the original climate-responsive design while providing modern comfort. Custom furniture pieces were designed specifically for the house, echoing the geometric language of the architecture."
    ]
  },
  {
    id: "atlas-museum",
    title: "Atlas Museum of Contemporary Art",
    location: "Marrakech, Morocco",
    year: "2022",
    category: "Cultural",
    area: "8,500 sqm",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2069&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1518998053401-a4149019a8f2?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2080&q=80",
      "https://images.unsplash.com/photo-1572949645841-094f3a9c4c94?ixlib=rb-4.0.3&auto=format&fit=crop&w=1974&q=80"
    ],
    challenge: "Designing a contemporary art museum in the heart of Marrakech that respects the historic urban fabric while providing state-of-the-art exhibition spaces for large-scale installations.",
    approach: [
      "The building's massing is broken down into a series of interconnected pavilions, reflecting the scale of the surrounding medina. The exterior is clad in local red earth, grounding the structure in its context.",
      "Inside, the galleries are designed as flexible, neutral spaces that can accommodate a wide range of artistic media. Natural light is carefully controlled through a series of skylights and courtyards, creating a serene environment for viewing art."
    ]
  },
  {
    id: "medina-boutique-hotel",
    title: "Medina Boutique Hotel",
    location: "Fez, Morocco",
    year: "2021",
    category: "Hospitality",
    area: "3,200 sqm",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1542314831-c6a4d14d837e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1974&q=80",
      "https://images.unsplash.com/photo-1522798514-97ceb8c4f1c8?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    ],
    challenge: "Transforming a cluster of ruined riads in the ancient medina of Fez into a luxury boutique hotel without losing the authentic spirit of the place.",
    approach: [
      "We employed local artisans to restore the intricate zellige tilework, carved stucco, and cedar wood ceilings using traditional techniques passed down through generations.",
      "The spatial organization was carefully adapted to provide modern amenities while maintaining the introverted nature of traditional Moroccan courtyard houses. The result is a seamless blend of historic preservation and contemporary luxury."
    ]
  },
  {
    id: "casablanca-finance-tower",
    title: "Casablanca Finance Tower",
    location: "Casablanca, Morocco",
    year: "2020",
    category: "Commercial",
    area: "45,000 sqm",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2069&q=80",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=2069&q=80",
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    ],
    challenge: "Creating a landmark office tower in Casablanca's new financial district that sets a new standard for sustainability and workplace design in North Africa.",
    approach: [
      "The tower's distinctive faceted facade is designed to optimize solar shading and natural daylighting, significantly reducing the building's energy consumption.",
      "The interior spaces prioritize occupant well-being, with flexible floor plates, abundant natural light, and access to landscaped sky gardens that provide panoramic views of the city and the ocean."
    ]
  },
  {
    id: "desert-eco-lodge",
    title: "Desert Eco Lodge",
    location: "Agafay, Morocco",
    year: "2019",
    category: "Hospitality",
    area: "12,000 sqm",
    image: "https://images.unsplash.com/photo-1504280741564-f21b7bf4e5f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1534190239940-9ba8944ea261?ixlib=rb-4.0.3&auto=format&fit=crop&w=2068&q=80",
      "https://images.unsplash.com/photo-1510798831971-661eb04b3739?ixlib=rb-4.0.3&auto=format&fit=crop&w=1974&q=80",
      "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?ixlib=rb-4.0.3&auto=format&fit=crop&w=2021&q=80"
    ],
    challenge: "Designing a luxury eco-lodge in the harsh environment of the Agafay desert that operates entirely off-grid and blends seamlessly with the stark landscape.",
    approach: [
      "The lodge consists of a series of low-impact, tented structures and rammed earth pavilions that provide thermal mass and natural insulation against the extreme temperature fluctuations.",
      "Water is carefully managed through a closed-loop system, and energy is generated entirely by solar panels. The design celebrates the raw beauty of the desert, offering guests an immersive and sustainable luxury experience."
    ]
  },
  {
    id: "rabat-national-library",
    title: "Rabat National Library Extension",
    location: "Rabat, Morocco",
    year: "2018",
    category: "Cultural",
    area: "15,000 sqm",
    image: "https://images.unsplash.com/photo-1541123356219-284ebe98ae3b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1568667256549-094345857637?ixlib=rb-4.0.3&auto=format&fit=crop&w=2015&q=80",
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?ixlib=rb-4.0.3&auto=format&fit=crop&w=2190&q=80",
      "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    ],
    challenge: "Expanding the National Library of Rabat to accommodate growing collections and provide modern research facilities, while respecting the original modernist architecture.",
    approach: [
      "The extension is conceived as a subtle dialogue with the existing building. We used a complementary material palette of white concrete and glass, creating a visually lightweight structure that defers to the original library.",
      "The new reading rooms are organized around a central atrium that brings natural light deep into the building, creating an inspiring and serene environment for study and research."
    ]
  }
];
