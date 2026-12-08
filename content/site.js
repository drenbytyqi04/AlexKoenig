// Gjithe permbajtja e faqes eshte ketu. Ndrysho tekstet, foton dhe lidhjet.
export const site = {
  name: "Alex Koenig",
  description:
    "Alex Koenig — curator, writer and researcher. Placeholder description, replace with your own.",
  email: "hello@example.com", // ku shkojne mesazhet e formes se kontaktit
  instagram: "https://www.instagram.com/",

  nav: [
    { label: "Home", href: "/" },
    { label: "Contact Me", href: "/contact" },
  ],

  // Paragrafet e medhenj ne hapje
  intro: [
    "Alex Koenig explores how images, places and stories shape the way we see the world.",
    "Alex is a curator, writer and researcher whose practice moves between exhibitions, publications and public programmes. This paragraph is placeholder text: describe the focus of the work, the methods used and the questions that drive it.",
    "Which stories are told, and which are left out? How do institutions decide what is remembered? Replace these questions with the ones that guide your own work.",
  ],

  portrait: {
    src: "/portrait.svg", // vendos foton tende ne /public dhe ndrysho emrin ketu
    alt: "Portrait of Alex Koenig",
    credit: "Image Credit: Name Surname",
  },

  // Biografia e gjate. Perdor *tekst* per italik dhe [tekst](url) per lidhje.
  bio: [
    "Alex Koenig is currently working on [Project Title](https://example.com), a multi-part exhibition series presented across several cities. This placeholder paragraph should describe the current role, institution and main project.",
    "Conceived as *Project Title*, the series asks how places hold memory and how they might be read differently. Here you can list participating artists, collaborators and partners.",
    "A forthcoming publication extends the project with contributions by writers, artists and researchers. Add the names and publisher here.",
    "Koenig has been a visiting lecturer at various universities and academies, and a fellow or curator in residence at several institutions. Replace this with fellowships, residencies and exhibitions curated.",
    "Selected talks include *Talk Title One* (2025) at Institution, City, *Talk Title Two* (2024) at Institution, City, and *Talk Title Three* (2023) at Institution, City.",
    "Recent publications include “Essay Title” (*Magazine*, 2025) and “Another Essay Title” in *Book Title* (Publisher, 2024).",
  ],
};
