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

function character(text) {
    return {text: text, colour: [255, 255, 255]};
}

function voice(text) {
    return {text: text, colour: [225, 70, 70]};
}

