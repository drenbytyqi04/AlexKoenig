// Gjithe permbajtja e faqes eshte ketu. Ndrysho tekstet, foton dhe lidhjet.
export const site = {
  name: "Alex F. Koenig",
  description:
    "Alex F. Koenig (born 1978) is a curator who lives and works between Glasgow and New Mexico, focusing on the politics of representation and the role of voice and music in contemporary art.",
  email: "alexfischelkoenig@gmail.com", // ku shkojne mesazhet e formes se kontaktit

  // Teksti i te drejtave te autorit ne fund te cdo faqeje
  copyright:
    "Unless otherwise specified, all texts, images, and materials presented on this website are protected by copyright and belong to Alex Fischel Koenig or their respective rights holders. No content may be reproduced, distributed, or otherwise used without prior written permission from the relevant rights holder.",

  nav: [
    { label: "Home", href: "/" },
    { label: "Contact Me", href: "/contact" },
  ],

  // Pjesa 1: tekst i madh ne krye (Crimson Text)
  intro: [
    "Alex F. Koenig (born 1978) is a curator who lives and works between Glasgow and New Mexico.",
    "His curatorial practice focuses on the politics of representation, with particular attention to the role of voice and music in contemporary art. He is interested in what listening can reveal about how stories are told, which experiences become part of collective memory, and who decides what is preserved. Decolonial strategies inform his approach to these questions, particularly in his work with artists who engage with memories and forms of knowledge historically overlooked by institutions.",
  ],

  portrait: {
    src: "/alex-koenig-portrait.jpg", // per ta nderruar: vendos foton e re ne /public me emer te ri dhe ndryshoje ketu
    alt: "Portrait of Alex F. Koenig",
    credit: "Image Credit: Ariel Goldberg",
  },

  // Pjesa 2: tekst me i vogel prane fotos (PT Serif).
  // Mund te shtosh paragrafe te tjere (ekspozita, publikime...).
  // Perdor *tekst* per italik dhe [tekst](url) per lidhje.
  bio: [
    "Koenig pays particular attention to voices from places and communities at the margins of institutional decision-making, as well as to artists developing new forms of expression for experiences that exceed existing categories. Voice and music carry memories across languages and generations, allowing people to articulate belonging on their own terms. Through his exhibitions and collaborations, he creates space for practices that examine the conditions of survival, the preservation of autonomy, and the possibility of determining how one is represented.",
    "Koenig seeks to develop his work beyond conventional exhibition formats and binary divisions between art and life, author and audience. He approaches curating as an open process in which artworks, narratives, and experiences establish unexpected connections and invite new ways of understanding.",
  ],
};
