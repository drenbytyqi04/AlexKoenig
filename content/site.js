// Gjithe permbajtja e faqes eshte ketu. Ndrysho tekstet, foton dhe lidhjet.
export const site = {
  name: "Alex F. Koenig",
  description:
    "Alex F. Koenig (1978) is a curator based between Glasgow & New Mexico, focusing on the politics of representation and the role of voice and music in contemporary art.",
  email: "alexfischelkoenig@gmail.com", // ku shkojne mesazhet e formes se kontaktit
  instagram: "https://www.instagram.com/",

  nav: [
    { label: "Home", href: "/" },
    { label: "Contact Me", href: "/contact" },
  ],

  // Pjesa 1: tekst i madh ne krye (Crimson Text)
  intro: [
    "Alex F. Koenig (1978) is a curator based between Glasgow & New Mexico.",
    "Koenig’s curatorial practice focuses on the politics of representation, with particular attention to the role of voice and music in contemporary art. He is interested in what listening can reveal about how stories are told, whose experiences enter public memory, and who gets to decide which histories are preserved. His engagement with decolonial strategies informs how he approaches these questions, especially when artists work with memories and forms of knowledge that institutions have historically overlooked.",
  ],

  portrait: {
    src: "/portrait.jpg", // per ta nderruar, zevendeso /public/portrait.jpg
    alt: "Portrait of Alex F. Koenig",
    credit: "", // p.sh. "Image Credit: Emri Mbiemri" — bosh = nuk shfaqet
  },

  // Pjesa 2: tekst me i vogel prane fotos (PT Serif).
  // Mund te shtosh paragrafe te tjere (ekspozita, publikime...).
  // Perdor *tekst* per italik dhe [tekst](url) per lidhje.
  bio: [
    "He is particularly drawn to voices from places and communities rarely involved in institutional decision-making, as well as to artists developing forms of expression for experiences that existing categories struggle to hold. Voice and music can carry memories across languages and generations, giving people ways to articulate belonging on their own terms. Through his exhibitions and collaborations, Koenig makes space for practices that ask what it takes to survive, how autonomy is sustained, and what changes when people have greater control over how they are represented.",
  ],
};
