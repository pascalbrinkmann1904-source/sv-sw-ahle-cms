// Ersetzt alle Demo-Inhalte durch echte SV-SW-Ahle-Daten (Stand Saison 2025/26, Quelle: fussball.de / svahle.com).
// Idempotent: löscht vorhandene Inhalte und legt die echten neu an. Ausführen mit: npm run ahle
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const TEAM_URL =
  "https://www.fussball.de/mannschaft/sv-sw-ahle-sv-sw-ahle-westfalen/-/saison/2526/team-id/02PQ0JD4F0000000VS5489B1VU7RM1AE";

// Echte Abschlusstabelle Kreisliga C Gr. 3 (Kreis Herford), Saison 2025/26.
// [Pos, Verein, Sp, S, U, N, Tore+, Tore-, Pkt, eigenerVerein]
const TABLE: Array<[number, string, number, number, number, number, number, number, number, boolean]> = [
  [1, "VfL Mennighüffen II", 23, 19, 2, 2, 131, 24, 59, false],
  [2, "SG Schweicheln II", 23, 19, 1, 3, 110, 40, 58, false],
  [3, "SC Bünde III", 23, 17, 3, 3, 130, 35, 54, false],
  [4, "SV Sundern", 23, 17, 1, 5, 104, 28, 52, false],
  [5, "TuS Bardüttingdorf", 23, 14, 2, 7, 111, 48, 44, false],
  [6, "SC Hiddenhausen", 24, 13, 2, 9, 62, 45, 41, false],
  [7, "FC Dardania Herford", 23, 11, 1, 11, 88, 48, 34, false],
  [8, "SC Batman", 23, 10, 2, 11, 55, 70, 32, false],
  [9, "SC Enger III", 23, 6, 3, 14, 46, 75, 21, false],
  [10, "Türkischer Verein Herford II", 23, 4, 4, 15, 36, 116, 16, false],
  [11, "VfL Klosterbauerschaft II", 23, 4, 2, 17, 25, 97, 14, false],
  [12, "SV SW Ahle", 23, 3, 2, 18, 30, 117, 11, true],
  [13, "TuS Eintracht Südlengern", 23, 0, 1, 22, 8, 193, 1, false],
];

async function main() {
  // 1) Alle (Demo-)Inhalte entfernen
  await prisma.tickerEvent.deleteMany();
  await prisma.article.deleteMany();
  await prisma.standing.deleteMany();
  await prisma.match.deleteMany();
  await prisma.player.deleteMany();
  await prisma.team.deleteMany();
  await prisma.sponsor.deleteMany();

  // 2) Verein mit echten Daten
  const clubData = {
    name: "SV SW Ahle",
    shortName: "SWA",
    foundedYear: 1919,
    primaryColor: "#1f2937",
    secondaryColor: "#0f172a",
    street: null,
    zip: "32278",
    city: "Kirchlengern",
    email: "svswahle@gmail.com",
    phone: null,
    instagramUrl: "https://www.instagram.com/sv_sw_ahle/",
    facebookUrl: "https://www.facebook.com/SVSWAHLE/",
    whatsappUrl: null,
    livestreamUrl: null,
    impressum:
      "Angaben gemäß § 5 TMG\n\nSV Schwarz-Weiß Ahle 1919 e.V.\n32278 Kirchlengern\nE-Mail: svswahle@gmail.com\n\n[Bitte ergänzen: vertretungsberechtigter Vorstand, vollständige Anschrift, Registergericht und Vereinsregisternummer.]",
    datenschutz:
      "Der Schutz Deiner persönlichen Daten ist dem SV Schwarz-Weiß Ahle 1919 e.V. ein wichtiges Anliegen. Verantwortlich für die Datenverarbeitung auf dieser Website ist der SV Schwarz-Weiß Ahle 1919 e.V., E-Mail: svswahle@gmail.com.\n\nHinweis: Beim Einbinden von fussball.de-Widgets werden Daten an die DFB GmbH (fussball.de) übertragen.\n\n[Bitte vollständige Datenschutzerklärung ergänzen.]",
    fussballdeKey: null,
  };
  await prisma.club.upsert({ where: { id: 1 }, update: clubData, create: { id: 1, ...clubData } });

  // 3) Einzige aktive Fußball-Mannschaft: Herren
  const herren = await prisma.team.create({
    data: {
      name: "Herren",
      slug: "herren",
      category: "herren",
      league: "Kreisliga C Gr. 3 (Kreis Herford)",
      sortOrder: 1,
      fussballdeUrl: TEAM_URL,
      // fussballdeWettbewerb: bewusst leer -> sobald Schlüssel + Wettbewerbsnummer gesetzt sind, übernimmt das Live-Widget
    },
  });

  // 4) Echte Abschlusstabelle
  for (const [position, teamName, sp, s, u, n, gf, ga, pkt, own] of TABLE) {
    await prisma.standing.create({
      data: {
        teamId: herren.id,
        position,
        teamName,
        played: sp,
        won: s,
        drawn: u,
        lost: n,
        goalsFor: gf,
        goalsAgainst: ga,
        points: pkt,
        isOwnClub: own,
      },
    });
  }

  // 5) Reales nächstes Spiel (Quelle fussball.de). Weitere Spiele kommen automatisch übers Widget.
  await prisma.match.create({
    data: {
      teamId: herren.id,
      opponent: "VfL Klosterbauerschaft II",
      isHome: false,
      kickoff: new Date(2026, 4, 31, 13, 0, 0),
      location: null,
      competition: "Kreisliga C",
      status: "geplant",
    },
  });

  console.log("Echte SV-SW-Ahle-Daten gesetzt. Kader bleibt leer (auf fussball.de nicht zur Veröffentlichung freigegeben).");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
