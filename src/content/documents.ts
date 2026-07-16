import type { DocumentEntry } from "@/types/content";

// when the `href` field is empty, the doc is rendered as "Coming soon"
export const documents: DocumentEntry[] = [
    {
        id: "umowa-spolki",
        title: { pl: "Umowa spółki", en: "Bylaws" },
        href: "https://storage.pwd.events/f/5348",
    },
    {
        id: "regulamin-najmu",
        title: { pl: "Regulamin najmu sprzętu", en: "Equipment rental terms" },
    },
];
