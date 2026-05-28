import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

function daysFromNow(days: number, hour = 15, minute = 0): Date {
  const d = new Date();
  d.setDate(d.getDate() + days);
  d.setHours(hour, minute, 0, 0);
  return d;
}

async function main() {
  // Aufräumen (idempotenter Seed)
  await prisma.tickerEvent.deleteMany();
  await prisma.article.deleteMany();
  await prisma.standing.deleteMany();
  await prisma.match.deleteMany();
  await prisma.player.deleteMany();
  await prisma.team.deleteMany();
  await prisma.sponsor.deleteMany();

  // Verein
  await prisma.club.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      name: "SV Beispielstadt 1920",
      shortName: "SVB",
      foundedYear: 1920,
      primaryColor: "#15803d",
      secondaryColor: "#052e16",
      street: "Sportplatzweg 1",
      zip: "49757",
      city: "Beispielstadt",
      email: "info@svb-beispielstadt.de",
      phone: "01234 / 56789",
      instagramUrl: "https://instagram.com",
      whatsappUrl: "https://whatsapp.com",
      livestreamUrl: "https://staige.tv",
      impressum:
        "SV Beispielstadt 1920 e.V.\nSportplatzweg 1, 49757 Beispielstadt\nVertreten durch den Vorstand.\nE-Mail: info@svb-beispielstadt.de\nRegistergericht: Amtsgericht Beispielstadt, VR 1234",
      datenschutz:
        "Diese Datenschutzerklärung klärt Sie über die Art, den Umfang und Zweck der Verarbeitung von personenbezogenen Daten auf dieser Website auf. Verantwortlicher: SV Beispielstadt 1920 e.V.",
    },
  });

  // Mannschaften
  const herren1 = await prisma.team.create({
    data: { name: "1. Herren", slug: "1-herren", category: "herren", league: "Kreisliga A", sortOrder: 1 },
  });
  const herren2 = await prisma.team.create({
    data: { name: "2. Herren", slug: "2-herren", category: "herren", league: "2. Kreisklasse", sortOrder: 2 },
  });
  const damen = await prisma.team.create({
    data: { name: "Damen", slug: "damen", category: "damen", league: "Kreisliga", sortOrder: 3 },
  });
  await prisma.team.create({
    data: { name: "A-Junioren", slug: "a-junioren", category: "junioren", league: "Kreisliga", sortOrder: 4 },
  });

  // Kader 1. Herren
  const squad = [
    ["Lukas", "Berger", "tor", 1],
    ["Tom", "Schneider", "abwehr", 4],
    ["Jan", "Wagner", "abwehr", 5],
    ["Niklas", "Hoffmann", "mittelfeld", 6],
    ["Finn", "Becker", "mittelfeld", 8],
    ["Leon", "Schulz", "mittelfeld", 10],
    ["Max", "Fischer", "sturm", 9],
    ["Paul", "Weber", "sturm", 11],
    ["David", "Koch", "abwehr", 2],
    ["Tim", "Richter", "mittelfeld", 7],
    ["Jonas", "Klein", "sturm", 19],
  ] as const;
  for (let i = 0; i < squad.length; i++) {
    const [firstName, lastName, position, shirtNumber] = squad[i];
    await prisma.player.create({
      data: {
        teamId: herren1.id,
        firstName,
        lastName,
        position,
        shirtNumber,
        appearances: 18 - i,
        goals: position === "sturm" ? 12 - i : Math.max(0, 4 - i),
        assists: Math.max(0, 6 - i),
        sortOrder: i,
      },
    });
  }

  // Spiele 1. Herren
  await prisma.match.create({
    data: {
      teamId: herren1.id,
      opponent: "TuS Nachbardorf",
      isHome: true,
      kickoff: daysFromNow(-7),
      location: "Sportplatz Beispielstadt",
      competition: "Punktspiel",
      homeGoals: 3,
      awayGoals: 1,
      status: "beendet",
      report:
        "Vor heimischer Kulisse zeigte die Erste eine starke Leistung und gewann verdient mit 3:1. Bereits in der ersten Halbzeit gingen wir in Führung.",
    },
  });

  const liveMatch = await prisma.match.create({
    data: {
      teamId: herren1.id,
      opponent: "SG Waldsee",
      isHome: true,
      kickoff: daysFromNow(0, 15, 0),
      location: "Sportplatz Beispielstadt",
      competition: "Punktspiel",
      homeGoals: 2,
      awayGoals: 1,
      status: "live",
      preview:
        "Im Heimspiel gegen die SG Waldsee will die Erste den nächsten Dreier einfahren und in der Tabelle weiter klettern.",
    },
  });

  await prisma.match.create({
    data: {
      teamId: herren1.id,
      opponent: "FC Bergblick",
      isHome: false,
      kickoff: daysFromNow(7),
      location: "Stadion am Berg",
      competition: "Punktspiel",
      status: "geplant",
      preview:
        "Auswärts beim FC Bergblick wartet eine echte Herausforderung. Der Gegner steht auf einem direkten Aufstiegsplatz.",
    },
  });
  await prisma.match.create({
    data: {
      teamId: damen.id,
      opponent: "SV Rosenheim",
      isHome: true,
      kickoff: daysFromNow(2, 13, 0),
      location: "Sportplatz Beispielstadt",
      competition: "Punktspiel",
      status: "geplant",
    },
  });

  // Liveticker für das Live-Spiel
  const ticker: Array<[number | null, string, string | null, string]> = [
    [0, "anpfiff", null, "Der Schiedsrichter pfeift das Spiel an. Auf geht's!"],
    [12, "tor", "heim", "TOOOR! Max Fischer trifft zum 1:0 nach schöner Vorarbeit von Leon Schulz."],
    [34, "gelb", "gast", "Gelbe Karte für den Gästespieler nach einem Foul im Mittelfeld."],
    [45, "info", null, "Halbzeit. Wir führen mit 1:0."],
    [58, "tor", "gast", "Ausgleich für Waldsee. 1:1."],
    [71, "tor", "heim", "Was für ein Treffer! Paul Weber trifft zum 2:1."],
    [80, "wechsel", "heim", "Wechsel bei uns: Jonas Klein kommt für Tim Richter."],
  ];
  for (const [minute, type, side, text] of ticker) {
    await prisma.tickerEvent.create({
      data: { matchId: liveMatch.id, minute, type, side, text },
    });
  }

  // Tabelle (Liga der 1. Herren)
  const table: Array<[number, string, number, number, number, number, number, number, boolean]> = [
    [1, "FC Bergblick", 18, 14, 2, 2, 48, 18, false],
    [2, "SV Beispielstadt 1920", 18, 12, 4, 2, 41, 20, true],
    [3, "TuS Nachbardorf", 18, 11, 3, 4, 38, 25, false],
    [4, "SG Waldsee", 18, 9, 5, 4, 33, 27, false],
    [5, "VfL Seeblick", 18, 8, 4, 6, 30, 28, false],
    [6, "SC Talheim", 18, 6, 5, 7, 27, 31, false],
    [7, "Spvgg Auwald", 18, 4, 4, 10, 22, 40, false],
    [8, "TSV Hügelland", 18, 2, 3, 13, 16, 46, false],
  ];
  for (const [position, teamName, played, won, drawn, lost, gf, ga, own] of table) {
    await prisma.standing.create({
      data: {
        teamId: herren1.id,
        position,
        teamName,
        played,
        won,
        drawn,
        lost,
        goalsFor: gf,
        goalsAgainst: ga,
        points: won * 3 + drawn,
        isOwnClub: own,
      },
    });
  }

  // Artikel
  await prisma.article.create({
    data: {
      title: "Wichtiger Heimsieg gegen TuS Nachbardorf",
      slug: "heimsieg-gegen-tus-nachbardorf",
      type: "spielbericht",
      excerpt: "Die Erste gewinnt verdient mit 3:1 und festigt Platz 2.",
      content:
        "Vor rund 200 Zuschauern lieferte unsere Erste eine konzentrierte Leistung ab. Nach frühem Rückstandsausgleich drehte das Team die Partie und gewann am Ende verdient mit 3:1.",
      author: "Pressewart",
      teamId: herren1.id,
      published: true,
    },
  });
  await prisma.article.create({
    data: {
      title: "Vorbericht: Topspiel beim FC Bergblick",
      slug: "vorbericht-fc-bergblick",
      type: "vorbericht",
      excerpt: "Am kommenden Sonntag wartet das Spitzenspiel.",
      content:
        "Am kommenden Sonntag reist die Erste zum Tabellenführer FC Bergblick. Mit einem Sieg könnte man bis auf einen Punkt heranrücken.",
      author: "Pressewart",
      teamId: herren1.id,
      published: true,
    },
  });
  await prisma.article.create({
    data: {
      title: "Neue Trikots dank unserem Hauptsponsor",
      slug: "neue-trikots-hauptsponsor",
      type: "news",
      excerpt: "Pünktlich zur Rückrunde gibt es neue Trikots.",
      content:
        "Dank der großzügigen Unterstützung unseres Hauptsponsors konnten wir für alle Mannschaften neue Trikotsätze anschaffen. Vielen Dank!",
      author: "Vorstand",
      published: true,
    },
  });

  // Sponsoren
  const sponsors: Array<[string, string, string]> = [
    ["Bauunternehmen Muster GmbH", "hauptsponsor", "https://example.com"],
    ["Autohaus Beispiel", "premium", "https://example.com"],
    ["Bäckerei Korn", "premium", "https://example.com"],
    ["Sparkasse Beispielstadt", "partner", "https://example.com"],
    ["Getränke Frisch", "partner", "https://example.com"],
    ["Elektro Watt", "partner", "https://example.com"],
  ];
  for (let i = 0; i < sponsors.length; i++) {
    const [name, tier, websiteUrl] = sponsors[i];
    await prisma.sponsor.create({ data: { name, tier, websiteUrl, sortOrder: i } });
  }

  console.log("Seed abgeschlossen.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
