import type { EquipmentItem } from "@/types/content";

export const equipment: EquipmentItem[] = [
  {
    id: "laptop-dell-latitude-5495",
    category: "laptop",
    name: "Dell Latitude 5495",
    quantity: 110,
    image: "/photos/laptop.jpg",
    description: {
      pl: "110 identycznie skonfigurowanych laptopów, każdy z czterordzeniowym procesorem Ryzen 5 2500U, 16 GB pamięci RAM i dyskiem SSD 256 GB.",
      en: "110 identically configured laptops, each with quad-core Ryzen 5 2500U processor, 16 GB of RAM, and a 256 GB SSD.",
    },
  },
  {
    id: "monitor-lenovo-thinkvision-23",
    category: "monitor",
    name: 'Lenovo ThinkVision T-23i-10 23"',
    quantity: 80,
    image: "/photos/monitor.jpg",
    description: {
      pl: "Monitory 23-calowe idealne do dopełnienia stanowisk.",
      en: "23-inch monitors ideal for complementing the workstations.",
    },
  },
  {
    id: "keyboard-logitech-k120",
    category: "keyboard",
    name: "Logitech K120",
    quantity: 85,
    image: "/photos/klawiatura.jpg",
    description: {
      pl: "Sprawdzone, przewodowe klawiatury w układzie ANSI (z długim shiftem).",
      en: "Reliable wired keyboards in ANSI layout (with long shift).",
    },
  },
  {
    id: "mouse-logitech-b100",
    category: "mouse",
    name: "Logitech B100",
    quantity: 85,
    image: "/photos/mysz.jpg",
    description: {
      pl: "Przewodowe myszki optyczne, dopasowane do reszty zestawu stanowiskowego.",
      en: "Wired optical mice, matched to the rest of the station set.",
    },
  },
  {
    id: "webcam-1080p",
    category: "webcam",
    name: "Kamera internetowa 1080p",
    quantity: 85,
    image: "/photos/kamerka.jpg",
    description: {
      pl: "Kamery Rocware RC15 Full HD do nadzoru stanowisk lub transmisji z wydarzenia.",
      en: "Rocware RC15 Full HD webcams for station monitoring or event streaming.",
    },
  },
];
