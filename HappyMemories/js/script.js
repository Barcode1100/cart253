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