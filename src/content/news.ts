import type { NewsPost } from "@/types/content";

export const news: NewsPost[] = [
  {
    slug: "icpc-euc-2026-warszawa",
    date: "2026-02-08",
    image: "/photos/euc1.jpg",
    title: {
      pl: "Wsparliśmy organizację ICPC EUC 2026 w Warszawie",
      en: "We co-organized ICPC EUC 2026 in Warsaw",
    },
    excerpt: {
      pl: "Zapewniliśmy sprzęt komputerowy podczas Mistrzostw Europy w Programowaniu Zespołowym na Uniwersytecie Warszawskim.",
      en: "We provided computer equipment for the European Collegiate Programming Championship at the University of Warsaw.",
    },
    body: {
      pl: [
        "W dniach 6-8 lutego 2026 na Wydziale Zarządzania Uniwersytetu Warszawskiego odbyły się Mistrzostwa Europy w Programowaniu Zespołowym (ICPC European Championship). Najlepsi studenci informatyki z całej Europy rywalizowali o miejsca w finale ICPC 2026 w Dubaju.",
        "Zwycięzcą zawodów został zespół z Delft University of Technology. Gratulacje!",
        "PWD Events zapewniło sprzęt komputerowy i wsparcie techniczne wykorzystywane podczas finału, w którym drużyny rozwiązywały zadania algorytmiczne na jednym komputerze bez dostępu do internetu.",
      ],
      en: [
        "On February 6-8, 2026, the ICPC European Championship was held at the Faculty of Management of the University of Warsaw. The best computer science students from across Europe competed for spots in the ICPC 2026 World Finals in Dubai.",
        "The competition was won by the team from Delft University of Technology. Congratulations!",
        "PWD Events provided the computer equipment and technical support used during the finals, in which teams solved algorithmic problems on a single computer with no internet access.",
      ],
    },
  },
  {
    slug: "potyczki-algorytmiczne-2026-zielona-gora",
    date: "2026-06-14",
    image: "/photos/pa1.jpg",
    title: {
      pl: "Byliśmy sprzętowym wsparciem finału Potyczek Algorytmicznych 2026",
      en: "We supported the Potyczki Algorytmiczne 2026 finals with equipment",
    },
    excerpt: {
      pl: "Wsparliśmy finał XXI edycji jednego z najstarszych konkursów programistycznych w Polsce, który odbył się w Zielonej Górze.",
      en: "We supported the final of the 21st edition of one of the oldest programming competitions in Poland, held in Zielona Góra.",
    },
    body: {
      pl: [
        "Potyczki Algorytmiczne to jeden z najsarszych i najbardziej prestiżowych konkursów algorytmicznych w Polsce, skierowany nie tylko do uczniów, studentów i profesjonalistów, lecz do każdego, kto chce wziąć udział. Edycja 2026 (XXI) obejmowała pięć rund internetowych, a finał najlepszych dwudziestu zawodników odbył się w dniach 12-14 czerwca 2026 w Zielonej Górze.",
        "Organizatorami zawodów są Wydział Matematyki, Informatyki i Mechaniki Uniwersytetu Warszawskiego, Fundacja Rozwoju Informatyki oraz Digital Technology Poland z Zielonej Góry. Nowością tej edycji było dopuszczenie języka Rust obok C++ i Pythona.",
        "PWD Events zapewniło sprzęt komputerowy oraz kompleksową organizację techniczną finału w Zielonej Górze.",
      ],
      en: [
        "Potyczki Algorytmiczne is one of the oldest and most prestigious algorithmic competitions in Poland, aimed not only at students, and professionals, but at anyone who wants to take part. The 2026 edition (the 21st) consisted of five online rounds, and the final for the top twenty contestants was held on June 12-14, 2026, in Zielona Góra.",
        "The competition is organised by the Faculty of Mathematics, Informatics and Mechanics of the University of Warsaw, the Foundation for Information Technology Development, and Digital Technology Poland from Zielona Góra. A new feature of this edition was the addition of Rust alongside C++ and Python.",
        "PWD Events provided the computer equipment and complete technical organisation for the final in Zielona Góra.",
      ],
    },
  },
];
