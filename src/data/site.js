import { TRANSLATIONS } from "./translations.js";

const fr = TRANSLATIONS.fr;

// Les libellés de navigation vivent dans translations.js ; seuls les ids
// (ancres de section) font partie de la structure du site.
export const NAV_ITEMS = fr.nav;

export const SITE_CONTACT = {
  institution: fr.contactSection.institution,
  address: fr.contactSection.address,
  email: "contact@fstg-marrakech.ac.ma",
  brochure: "/brochure-irisi.pdf",
};
