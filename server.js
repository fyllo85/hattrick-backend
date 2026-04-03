const express = require("express");
const app = express();

// jucători demo
const players = [
  { name: "A", scoring: 9, defending: 3, playmaking: 5 },
  { name: "B", scoring: 2, defending: 9, playmaking: 4 },
  { name: "C", scoring: 5, defending: 5, playmaking: 9 },
  { name: "D", scoring: 8, defending: 4, playmaking: 6 },
  { name: "E", scoring: 3, defending: 8, playmaking: 5 },
  { name: "F", scoring: 7, defending: 6, playmaking: 6 },
  { name: "G", scoring: 6, defending: 6, playmaking: 7 },
  { name: "H", scoring: 4, defending: 7, playmaking: 6 },
  { name: "I", scoring: 9, defending: 2, playmaking: 5 },
  { name: "J", scoring: 5, defending: 5, playmaking: 8 },
  { name: "K", scoring: 8, defending: 3, playmaking: 6 }
];

// AI poziții
function getPosition(p) {
  if (p.scoring > p.defending && p.scoring > p.playmaking) return "ATT";
  if (p.defending > p.scoring && p.defending > p.playmaking) return "DEF";
  return "MID";
}

// best team
app.get("/team", (req, res) => {
  const team = players.map(p => ({
    ...p,
    position: getPosition(p)
  }));
  res.json(team);
});

// simulare meci
app.get("/match", (req, res) => {
  const attack = players.reduce((s,p)=>s+p.scoring,0)/players.length;
  const defense = players.reduce((s,p)=>s+p.defending,0)/players.length;

  const goalsFor = Math.round(Math.random()*attack);
  const goalsAgainst = Math.round(Math.random()*defense);

  let result = "Draw";
  if (goalsFor > goalsAgainst) result = "Win 🏆";
  if (goalsFor < goalsAgainst) result = "Loss ❌";

  res.json({goalsFor, goalsAgainst, result});
});

app.listen(3000);
