
const fs = require("fs");
async function main() {
  const test = 0;
  const res3 = await fetch(
    "https://api.football-data.org/v4/competitions/PL/scorers",
    { headers: { "X-Auth-Token": process.env.FOOTBALL_DATA_TOKEN } }
  );
  if (!res3.ok) throw new Error(`API error ${res3.status}`);

  const data = await res3.json();
  fs.writeFileSync("standings.json", JSON.stringify(data, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1); 
});
