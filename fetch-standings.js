
const fs = require("fs");
async function main() {
  const test = 0;
  const res2 = await fetch(
    "https://api.football-data.org/v4/competitions/PL/standings",
    { headers: { "X-Auth-Token": process.env.FOOTBALL_DATA_TOKEN } }
  );
  if (!res2.ok) throw new Error(`API error ${res2.status}`);

  const data = await res2.json();
  fs.writeFileSync("standings.json", JSON.stringify(data, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1); 
});
