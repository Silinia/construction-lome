// Données du chantier — ajouter chaque nouveau devis dans ce tableau (ordre chronologique).
// montant : prix du devis (FCFA) · paye : montant déjà réglé (FCFA)
// lot : regroupement affiché dans le devis · categorie : "Main d'œuvre" ou "Matériaux" (totaux globaux)
const CHANTIER = {
  titre: "Construction Lomé",
  devise: "FCFA",
  // Photos du chantier : ajouter un groupe par visite (fichiers dans le dossier photos/)
  photos: [
    {
      date: "28 décembre 2026",
      legende: "Élévation des murs de l'étage",
      images: Array.from({ length: 15 }, (_, i) => `photos/chantier-2026-12-${String(i + 1).padStart(2, "0")}.jpg`)
    }
  ],
  devis: [
    {
      nom: "Construction de l'étage",
      date: "Juillet 2024",
      lignes: [
        { lot: "Maçonnerie",  libelle: "Ciment",                          categorie: "Matériaux",    montant: 155800, paye: 155800 },
        { lot: "Maçonnerie",  libelle: "Gravier (3 m³)",                  categorie: "Matériaux",    montant: 80000,  paye: 80000 },
        { lot: "Maçonnerie",  libelle: "Sable (1 tonne)",                 categorie: "Matériaux",    montant: 120000, paye: 120000 },
        { lot: "Maçonnerie",  libelle: "Ramassage du sable",              categorie: "Matériaux",    montant: 20000,  paye: 20000 },
        { lot: "Maçonnerie",  libelle: "Briques (70)",                    categorie: "Matériaux",    montant: 5000,   paye: 5000 },
        { lot: "Maçonnerie",  libelle: "Maçon (Jo) — main d'œuvre",       categorie: "Main d'œuvre", montant: 470000, paye: 150000 },
        { lot: "Coffrage",    libelle: "Coffreur — main d'œuvre",         categorie: "Main d'œuvre", montant: 100000, paye: 100000 },
        { lot: "Ferraillage", libelle: "Barres de 10 (92 × 1 475)",       categorie: "Matériaux",    montant: 135700, paye: 135700 },
        { lot: "Ferraillage", libelle: "Barres de 6 (65 × 475)",          categorie: "Matériaux",    montant: 30875,  paye: 30875 },
        { lot: "Ferraillage", libelle: "Fil de fer (13 rouleaux)",        categorie: "Matériaux",    montant: 13000,  paye: 13000 },
        { lot: "Ferraillage", libelle: "Ferrailleur — main d'œuvre",      categorie: "Main d'œuvre", montant: 80000,  paye: 80000 }
      ]
    },
    {
      nom: "Devis Jo",
      date: "Décembre 2026",
      lignes: [
        { lot: "Main d'œuvre", libelle: "Jo — main d'œuvre",          categorie: "Main d'œuvre", montant: 220000, paye: 100000 },
        { lot: "Main d'œuvre", libelle: "Ferrailleur — main d'œuvre", categorie: "Main d'œuvre", montant: 90000,  paye: 90000 },
        { lot: "Matériaux",    libelle: "Sable",                      categorie: "Matériaux",    montant: 50000,  paye: 50000 },
        { lot: "Matériaux",    libelle: "Ferraille",                  categorie: "Matériaux",    montant: 103450, paye: 103450 },
        { lot: "Matériaux",    libelle: "Ciment",                     categorie: "Matériaux",    montant: 40000,  paye: 40000 },
        { lot: "Matériaux",    libelle: "Ciment — achat supplémentaire (2 × 41 000)", categorie: "Matériaux", montant: 82000, paye: 82000 },
        { lot: "Matériaux",    libelle: "Briques",                    categorie: "Matériaux",    montant: 144650, paye: 144650 },
        { lot: "Matériaux",    libelle: "Concassé",                   categorie: "Matériaux",    montant: 23000,  paye: 23000 }
      ]
    }
  ]
};
