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

    fetch ("/matches.json")
    .then(response => {
        if (!response.ok) throw new Error(response.status);
        return response.json();
    })

    .then(result => {
        
    })