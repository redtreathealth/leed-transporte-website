/* ============================================================
   Leed-Transporte GmbH — Kundenkonten & Tarife  (PROTOTYP)
   ------------------------------------------------------------
   ⚠️  WICHTIG (Prototyp): Passwörter stehen hier im Klartext
       und sind im Browser sichtbar. Das ist NUR für die Demo
       gedacht. Für den echten Betrieb verschieben wir Login
       und Kundenverwaltung zu Supabase (verschlüsselt, sicher).

   👉 Neue Kunden legt NUR der Besitzer hier an: einen Block in
      LEED_ACCOUNTS kopieren und ausfüllen.

   👉 Preise: LEED_DEFAULT_RATES sind die Standard-Tarife.
      Pro Kunde können einzelne Werte unter "rates" überschrieben
      werden (z. B. günstigerer km-Satz, Rabatt).
      Alle Zahlen sind PLATZHALTER, bis die echten Preise da sind.
   ============================================================ */

/* Standard-Tarife — PLATZHALTER, später durch echte Preise ersetzen */
var LEED_DEFAULT_RATES = {
  base:            60,    // Grundpauschale CHF pro Tour
  perKm:           1.80,  // CHF pro Kilometer
  perKg:           0.25,  // CHF pro Kilogramm
  // Preis nach PAKETGRÖSSE (Masse Länge×Breite×Höhe -> Volumen in m³).
  // Es greift die erste Stufe, in die das Volumen passt (Volumen <= maxM3). Grösser = teurer.
  // PLATZHALTER-Preise – die echten Preise je Grösse trägst du hier ein:
  sizeTable: [
    { maxM3: 0.05,     label: 'XS',         price: 6  },
    { maxM3: 0.15,     label: 'S',          price: 12 },
    { maxM3: 0.40,     label: 'M',          price: 20 },
    { maxM3: 0.80,     label: 'L',          price: 30 },
    { maxM3: 1.50,     label: 'XL',         price: 45 },
    { maxM3: 3.00,     label: 'XXL',        price: 65 },
    { maxM3: Infinity, label: 'Übergrösse', price: 90 }
  ],
  fragileGlas:     0.35,  // Zuschlag CHF/kg für Glas
  fragilePorzellan:0.30,  // Zuschlag CHF/kg für Porzellan
  fragileSonstig:  0.20,  // Zuschlag CHF/kg für sonstiges Bruchgut
  // Paletten-Preis (Mengenstaffel) — ECHTE PREISE:
  perPalette:      100,   // 1–3 Paletten: CHF 100 pro Palette
  perPaletteOver3: 80,    // mehr als 3 Paletten: CHF 80 pro Palette
  perPaletteOver8: 68,    // mehr als 8 Paletten: CHF 68 pro Palette
  expressFactor:   1.45,  // Multiplikator bei Expressfahrt
  minPrice:        90,    // Mindestpreis CHF
  discountPct:     0      // Kundenrabatt in %
};

/* Kundenliste — hier trägt der Besitzer die Kunden ein */
var LEED_ACCOUNTS = [
  {
    id: "muster-ag",
    company: "Muster Logistik AG",
    contact: "Max Muster",
    email: "kunde@muster-ag.ch",
    password: "leed2026",
    rates: { perKm: 1.60, discountPct: 8 }      // Stammkunden-Kondition
  },
  {
    id: "alpenbau",
    company: "AlpenBau AG",
    contact: "Sandra Berg",
    email: "disposition@alpenbau.ch",
    password: "alpen2026",
    rates: { perKm: 1.75, perKg: 0.22, discountPct: 5 }
  },
  {
    id: "demo",
    company: "Demo-Kunde",
    contact: "Testzugang",
    email: "demo@leed-transporte.ch",
    password: "demo",
    rates: {}                                    // nutzt Standard-Tarife
  }
];

/* Helfer — Standard- und Kundentarife zusammenführen */
function leedMergedRates(acc){
  return Object.assign({}, LEED_DEFAULT_RATES, (acc && acc.rates) || {});
}

/* Helfer — Konto per E-Mail/Kundennummer + Passwort finden */
function leedFindAccount(login, pw){
  var q = (login || '').trim().toLowerCase();
  for (var i = 0; i < LEED_ACCOUNTS.length; i++){
    var a = LEED_ACCOUNTS[i];
    if ((a.email.toLowerCase() === q || a.id.toLowerCase() === q) && a.password === pw){
      return a;
    }
  }
  return null;
}
