
let canvasHeight = 300;
let yearInput;
let years = 0;
// positions since 1920
let place = [9, 17, 11, 19, 20, 2, 11, 10, 9, 14, 1, 2, 1, 1, 1, 6, 3, 1, 5,
null, null, null, null, null, null, null,
13, 1, 5, 6, 5, 3, 1, 12, 9, 5, 5, 12, 3, 13, 11, 10, 7, 8, 13, 14, 7, 9, 4, 12,
1, 5, 2, 10, 16, 17, 8, 5, 7, 4, 3, 5, 10, 6, 7, 7, 4, 6, 1, 4, 1, 4, 10, 4, 12,
5, 3, 1, 2, 2, 2, 1, 2, 1, 2, 4, 4, 3, 4, 3, 4, 3, 4, 4, 3, 2, 5, 6, 5, 8, 8,
5, 2, 2, 2, 1];


function setup() {
    createCanvas(windowWidth, canvasHeight);
    getInput();
}

function draw(){
    background(225, 127, 127);
    if (years === 0) {
        return;
    }
    if (!Number.isInteger(years) || years < 1920 || years > 2026) {
        text("Not an option", 30, canvasHeight / 2);
        return;
    }    
    const position = place[years - 1920];
    if (position === null) { 
        text("No league season in " + years, windowWidth, canvasHeight);
        } else {
        text("In " + years + " Arsenal placed:", windowWidth / 2, canvasHeight -160);
        text(position,windowWidth/2 + 150, canvasHeight -160);
    }
    
}

function getInput(){
      yearInput = createInput();
    yearInput.position(windowWidth / 2- 75, canvasHeight -160);
    yearInput.attribute("placeholder", "Type a season 1920-2026");
    let submitButton = createButton("Submit");
    submitButton.position(windowWidth / 2 - 75, canvasHeight - 120);

  submitButton.mousePressed(() => {
    years = Number(yearInput.value().trim());
  });
}