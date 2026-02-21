export const TEAM_LOGOS = {
  india: "/Team_logos/India.png",
  pak: "/Team_logos/Pak.webp",
  australia: "/Team_logos/Aus.webp",
  rcb: "/Team_logos/RCB.jpg",
  csk: "/Team_logos/CSK.jpg",
  dc: "/Team_logos/Delhi_Capitals.png",
  england: "/Team_logos/ECB.png",
  kkr: "/Team_logos/KKR.png",
  gt: "/Team_logos/GT.jpg",
  mi: "/Team_logos/MI.webp",
  pbks: "/Team_logos/PBKS.png",
  rr: "/Team_logos/RR.png",
  "shri lanka": "/Team_logos/Shri_lanka.jpg",
  lsg: "/Team_logos/LSG.png",
  srh: "/Team_logos/SRH.png",
  bangladesh: "/Team_logos/Bangladesh.jpg",
  "south africa": "/Team_logos/Southafrica.png",
  canada: "/Team_logos/Canada.png",
  italy: "/Team_logos/Italy.jpg",
  ireland: "/Team_logos/Ireland.png",
  "new zealand": "/Team_logos/Newzealand.png",
  west_indies: "/Team_logos/West_indies.png",
};

export const cleanTeam = (name) =>
  name
    .toLowerCase()
    .replace(/[^a-z\s]/g, "")
    .trim();

export const getTeamsFromDescription = (description) => {
  if (!description) return null;
  let parts = description.split(/v\/s|vs|v/i);
  if (parts.length !== 2) return null;

  const rawTeamA = parts[0].trim();
  const rawTeamB = parts[1].trim();

  const keyA = cleanTeam(rawTeamA);
  const keyB = cleanTeam(rawTeamB);

  return {
    teamA: {
      name: rawTeamA,
      logo: TEAM_LOGOS[keyA] || "/default-team.png",
    },
    teamB: {
      name: rawTeamB,
      logo: TEAM_LOGOS[keyB] || "/default-team.png",
    },
  };
};
