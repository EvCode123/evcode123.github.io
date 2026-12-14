let ida = ["position", "team", "pts", "gp", "wins","draws", "losses", "gd"];
let startPosition = 0;
const scrollDown = document.getElementById("scrolldown");
const scrollUp = document.getElementById("scrollup");

fetch("/standings.json")
    .then(response => {
        if (!response.ok) throw new Error(response.status);
        return response.json();
    })
    .then(result => {
         function makeTable() {
        for(let rounds = 0 + startPosition; rounds < 5 + startPosition; rounds++){
        for(let i = 0; i < ida.length; i++){
            const changeText = document.getElementById(ida[i] + (rounds - startPosition + 1));
            if(ida[i] === "position"){
                changeText.textContent = result.standings[0].table[rounds].position;
            }
            if(ida[i] === "team"){
                changeText.textContent = result.standings[0].table[rounds].team.shortName;
            }
            if(ida[i] === "pts"){
                changeText.textContent = result.standings[0].table[rounds].points;
            }
            if(ida[i] === "gp"){
                changeText.textContent = result.standings[0].table[rounds].playedGames;
            }
            if(ida[i] === "wins"){
                changeText.textContent = result.standings[0].table[rounds].won;
            }
            if(ida[i] === "draws"){
                changeText.textContent = result.standings[0].table[rounds].draw;
            }
            if(ida[i] === "losses"){
                changeText.textContent = result.standings[0].table[rounds].lost;
            }
            if(ida[i] === "gd"){
                changeText.textContent = result.standings[0].table[rounds].goalDifference;
            }
        }
    }
    }
        console.log(result);
        makeTable();
        scrollDown.onclick = () => {
    if (startPosition < result.standings[0].table.length - 5) {
        startPosition++;
        makeTable();
    }
};

scrollUp.onclick = () => {
    if (startPosition > 0) {
        startPosition--;
        makeTable();
    }
};
 }
)
    .catch(error => console.log('error', error));

   fetch("/matches.json")
    .then(response => {
        if (!response.ok) throw new Error(response.status);
        return response.json();
    })

    .then(result => {
        const today = new Date().toISOString().slice(0, 10).replace(/-/g, "");
        const gameOneDate = document.getElementById("date1");
        const gameOneHomeTeam = document.getElementById("hometeam1");
        const gameOneAwayTeam = document.getElementById("awayteam1");
        const gameTwoDate = document.getElementById("date2");
        const gameTwoHomeTeam = document.getElementById("hometeam2");
        const gameTwoAwayTeam = document.getElementById("awayteam2");
        const gameThreeDate = document.getElementById("date3");
        const gameThreeHomeTeam = document.getElementById("hometeam3");
        const gameThreeAwayTeam = document.getElementById("awayteam3");

        let matchNumbers = [{
            date: null,
            hometeam: null,
            awayteam: null
        },

        {
            date: null,
            hometeam: null, 
            awayteam: null
        },

        {
            date: null, 
            hometeam: null,
            awayteam: null
        },
        {
            date: null,
            hometeam: null,
            awayteam: null
        }];

        
for (let matchDay = 0; matchDay < result.matches.length; matchDay++) {

    let home = result.matches[matchDay].homeTeam.shortName;
    let away = result.matches[matchDay].awayTeam.shortName;

    const gameDate = result.matches[matchDay].utcDate.slice(0, 10);
    const formattedGameDate = gameDate.replace(/-/g, "");
    const regularFormattedDateParts = gameDate.split("-");
    const regularFormattedDate = regularFormattedDateParts[1] + "-" + regularFormattedDateParts[2] + "-" + regularFormattedDateParts[0];
 
    if (
        (home === "Arsenal" || away === "Arsenal") &&
        today <= formattedGameDate
    ) {

        if (
            matchNumbers[0].date === null ||
            formattedGameDate < matchNumbers[0].date
        ) {
            matchNumbers[1] = matchNumbers[0];

            matchNumbers[0] = {
                date: regularFormattedDate,
                hometeam: home,
                awayteam: away
            };

        } else if (
            matchNumbers[1].date === null ||
            formattedGameDate < matchNumbers[1].date
        ) {
            matchNumbers[1] = {
                date: regularFormattedDate,
                hometeam: home,
                awayteam: away
            };
        } else if (
            matchNumbers[2].date === null || 
            formattedGameDate < matchNumbers[2].date 
        ){
            matchNumbers[2] = {
                date: regularFormattedDate,
                hometeam: home,
                awayteam: away
            }
        }
    }
}

gameOneDate.textContent = matchNumbers[0].date;
gameOneHomeTeam.textContent = matchNumbers[0].hometeam;
gameOneAwayTeam.textContent = matchNumbers[0].awayteam;

gameTwoDate.textContent = matchNumbers[1].date;
gameTwoHomeTeam.textContent = matchNumbers[1].hometeam;
gameTwoAwayTeam.textContent = matchNumbers[1].awayteam;

gameThreeDate.textContent = matchNumbers[2].date;
gameThreeHomeTeam.textContent = matchNumbers[2].hometeam;
gameThreeAwayTeam.textContent = matchNumbers[2].awayteam;
    })
    .catch(error => console.error(error));