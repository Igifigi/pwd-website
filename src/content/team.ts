import type { TeamMember } from "@/types/content";

export const team: TeamMember[] = [
    {
        id: "ignacy-swiderski",
        slug: "iswiderski",
        name: "Ignacy Świderski",
        initials: "IŚ",
        photo: "/photos/prezes3.jpg",
        role: { pl: "Prezes zarządu", en: "President of the board" },
        bio: {
            pl: "Odpowiadam za całość działalności operacyjnej PWD Events: od finansów, przez relacje z klientami, aż po nadzór nad realizacją zleceń. W świecie zawodów informatycznych działam od 2023 roku. Wierzę, że wspólnie z zespołem możemy osiągnąć naprawdę wiele — i z każdym kolejnym eventem widzę, jak rośnie jakość tego, co razem tworzymy.",
            en: "I manage all operations at PWD Events, overseeing everything from finance and client relations to project execution. I have been active in the competitive world since 2023. I truly believe that together with my team, we can achieve great things.",
        },
        phone: "+48 71 880 86 78",
        email: "iswiderski@pwd.events",
        linkedin: "https://www.linkedin.com/in/ignacy-%C5%9Bwiderski-282069245/",
        gallery: [
            "/photos/sala1.jpg",
            "/photos/kamizelka.jpg",
            "/photos/euc_zakonczenie.jpg",
        ],
    },
    {
        id: "mateusz-masiarz",
        slug: "mmasiarz",
        name: "Mateusz Masiarz",
        initials: "MM",
        photo: "/photos/mateusz.jpg",
        role: {
            pl: "Członek zarządu",
            en: "Board member",
        },
        email: "mmasiarz@pwd.events",
        bio: {
            pl: "W świecie zawodów informatycznych działam od 2022 roku, przez większość tego czasu jako szef zespołu technicznego Olimpiady Informatycznej i innych konkursów. Przez te lata odpowiadałem za systemy zawodnicze, i za to, żeby w dniu zawodów wszystko po prostu działało. Wierzę, że najlepsze zaplecze techniczne to takie, którego uczestnicy w ogóle nie zauważają.",
            en: "I've been working in the world of competitive programming since 2022, for most of that time as head of the technical team for the Polish Olympiad in Informatics and other competitions. Over these years, I was responsible for the contest systems, and for making sure that on competition day, everything simply worked. I believe that the best technical infrastructure is the kind participants never even notice.",
        },
        linkedin: "https://www.linkedin.com/in/mateusz-masiarz-216005308/",
    },
//    {
//        id: "jakub-rozek",
//        name: "Jakub Rożek",
  //      initials: "JR",
    //    photo: "/photos/kuba.jpg",
      //  bio: {
        //    pl: "Miejsce na Twoją historię: skąd zainteresowanie zawodami informatycznymi, czym zajmujesz się w PWD Events i co Cię motywuje.",
          //  en: "Space for your story: how you got into IT competitions, what you do at PWD Events, and what motivates you.",
//        },
 //   },
    {
        id: "kacper-misiaszek",
        slug: "kmisiaszek",
        name: "Kacper Misiaszek",
        initials: "KM",
        photo: "/photos/kacper.jpg",
        email: "kmisiaszek@pwd.events",
        bio: {
            pl: "Cześć! W PWD Events jestem specialistą od sprzętu i oprogramowania. W wolnym czasie wspinam się po skałach.",
            en: "Hi! In PWD Events I care about software and hardware. In my free time I enjoy mountain climbing.",
        },
    },
  //  {
    //    id: "pawel-dietrich",
      //  name: "Paweł Dietrich",
        //initials: "PD",
//        photo: "/photos/pawel.jpg",
  //      bio: {
    //        pl: "Miejsce na opis pracy przy konfiguracji i utrzymaniu floty sprzętu.",
      //      en: "Space to describe your work configuring and maintaining the equipment fleet.",
        //},
//    },
];
