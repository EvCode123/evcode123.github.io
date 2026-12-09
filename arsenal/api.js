const wins = document.getElementById("wins");
const losses = document.getElementById("losses");
const draws = document.getElementById("draws");
const teamname = document.getElementById("teamname");
const season = document.getElementById("season");
const league = document.getElementById("league");

fetch("standings.json")
    .then(response => {
        if (!response.ok) throw new Error(response.status);
        return response.json();
    })
    .then(result => {
        console.log(result);
        const row = result.standings[0].table.find(r => r.team.tla === "ARS");
        wins.textContent = row.won;
        losses.textContent = row.lost;
        draws.textContent = row.draw;
        teamname.textContent = row.team.name;
        season.textContent = result.season.startDate.slice(0, 4);
        league.textContent = result.competition.name;
    })
    .catch(error => console.log('error', error));