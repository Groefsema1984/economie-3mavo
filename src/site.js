// ===== Instellingen van deze site =====
// Alles wat in de gedeelde modules (map gedeeld/) per site verschilt, staat hier. De rest van gedeeld/ is in alle vier de oefensites gelijk.
//  id          korte naam, ook gebruikt voor opslagsleutels (alle sites delen dezelfde github.io-origin, dus elke site een eigen sleutel)
//  vak         naam van het vak zoals leerlingen en docent die zien
//  examens     hoe de examens van deze site in teksten heten
//  ptAantal    proeftoetsuitslag is het aantal goed (van PROEF_N), niet een cijfer
//  klasWissel  in de docentweergave van klas kunnen wisselen (zinvol als de inhoud per klas verschilt, zoals havo/vwo)
const SITE = { id:'eco3m', vak:'Economie 3 mavo', examens:'de eindexamens economie vmbo-gt (2018-2026)', klasWissel:false, ptAantal:true };

// Samenvattingstool (gedeeld/samenvatting.js)
const SM_CFG = {
  vak: 'Economie 3 mavo',
  groep: 'wereld',          // 'hfd' = hoofdstukken uit l.hfd (Economie Integraal + thema's), 'wereld' = één hoofdstuk per wereld
  exPerHfd: true,       // true = examenvragen per hoofdstuk zoeken in EXAMEN via de eindtermen (mavo)
  sleutel: 'eco3m-sm',  // eigen opslagsleutel per site (alle sites delen dezelfde github.io-origin)
  bron: 'de hoofdstukken en begrippenlijsten op deze oefensite, de syllabus (eindtermen) en de centrale examens economie vmbo-gt'
};
