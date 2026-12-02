/**
 * Happy Memories
 * Sawyer Power
 * 
 * Traverse a set of memories, attempting to retrieve the happy ones in order to return to reality.
 */

"use strict";

const fadeColour = 255;   

let scene = 0;          // which scene we're in (a position in the scenes list)
let lineNumber = 0;    // which line of that scene is on screen
let shown = 0;         // how many letters of the line are showing (typing effect)

let fadeAlpha = 255;   // how covered the screen is by the fade 
let fadeDir = -1;      

/**
 * Loading the background images.
*/
 async function setup() {
    createCanvas(800, 500);

    textFont("IBM Plex Sans");

    imageMode(CENTER);
    textAlign(CENTER, CENTER);


}


/**
 * Draws the current scene, including background and text.
*/
function draw() {
    const sceneData = scenes[scene];

    if (sceneData.background) {
        image(sceneData.background, width / 2, height / 2);
    } 

    drawLines(sceneData.lines);
    updateFade();

}

// makes the character's text white

function character(text) {
    return {text: text, colour: [255, 255, 255]};
}

// makes the voices's text red

function voice(text) {
    return {text: text, colour: [225, 70, 70]};
}

// Creates a typing effect for the text, revealing one letter at a time, it also draws a black rectangle behind the text to make it more readable.

function drawLines(lines) {
    if (!line) {
        return;
    }

    shown = min(shown + 0.8, line.text.length);

    noStroke();
    fill(0, 170);
    rect(0, height * 0.75, width, height * 0.25);

    fill((line.colour[0], line.colour[1], line.colour[2]));
    textSize(height * 0.035);
    text(line.text.substring(0, floor(shown)), width * 0.1, height * 0.75 + height * 0.25);


}

// Handles the fade in and fade out effect when transitioning between scenes.
//  It increases or decreases the alpha value of a white rectangle that covers the entire canvas, creating a fade effect.

function updateFade() {
    if (fadeDir === 1) {
        fadeAlpha += 6;
             if (fadeAlpha >= 255) {
            fadeAlpha = 255;
            room = (room + 1) % rooms.length;
            lineNumber = 0;
            shown = 0;
            fadeDir = -1;
        }

// this is the fade out effect

    } else if (fadeDir === -1) {
        fadeAlpha -= 6;
        if (fadeAlpha <= 0) {
            fadeAlpha = 0;
            fadeDir = 0;
        }
    }

    if (fadeAlpha > 0) {
        noStroke();
        fill(fadeColour, fadeAlpha);
        rect(0, 0, width, height);
    }
}

// Handles mouse clicks to advance the text or transition to the next scene.

function mousePressed() {
    if (fadeDir !== 0) {
        return;
    }

    // Get the current scene and line

    const lines = scenes[scene].lines;
    const line = lines[lineNumber];

    // If there are more letters to show in the current line, show them. Otherwise, move to the next line or fade out if at the end of the scene.

    if (line && shown < line.text.length) {
        shown = line.text.length;
    } else if (lineNumber < lines.length - 1) {
        lineNumber++;
        shown = 0;
    } else {
        fadeDir = 1;
    }
}

