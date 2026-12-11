let ida = ["position", "team", "pts", "gp", "wins","draws", "losses", "gd"];
const tablePosition = document.getElementById("pltable");

function setup(){
    let upArrow = createButton("⬆");
    submitButton.position(pltable.offsetX + 600, pltable.offsetY + 50);
}

fetch("/standings.json")
    .then(response => {
        if (!response.ok) throw new Error(response.status);
        return response.json();
    })
    .then(result => {
        console.log(result);
        for(let rounds =0; rounds < 5; rounds++){
        for(let i = 0; i < ida.length; i++){
            const changeText = document.getElementById(ida[i] + (rounds+1));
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
    })
    .catch(error => console.log('error', error));