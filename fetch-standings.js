
const fs = require("fs");
async function main() {
  const res = await fetch(
    "https://api.football-data.org/v4/competitions/PL/standings",
    { headers: { "X-Auth-Token": process.env.FOOTBALL_DATA_TOKEN } }
  );
  if (!res.ok) throw new Error(`API error ${res.status}`);

  const data = await res.json();
  fs.writeFileSync("standings.json", JSON.stringify(data, null, 2));

  const res2 = await fetch(
  "https://api.football-data.org/v4/competitions/PL/matches",
  { headers: { "X-Auth-Token": process.env.FOOTBALL_DATA_TOKEN}}
  );
 if (!res2.ok) throw new Error(`API error ${res2.status}`);

const data2 = await res2.json();
fs.writeFileSync("matches.json", JSON.stringify(data2, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1); 
});
