/**
 * Happy Memories
 * Sawyer Power
 * 
 * Traverse a set of memories, attempting to retrieve the happy ones in order to return to reality.
 */

"use strict";

const fadeColour = 255;

let scene = 0;         // which scene we're in (a position in the scenes list)
let lineNumber = 0;    // which line of that scene is on screen
let shown = 0;         // how many letters of the line are showing (typing effect)

let fadeAlpha = 255;   // how covered the screen is by the fade
let fadeDir = -1;      // -1 fading in, 1 fading out, 0 not fading

let reply = null;      // the voice's answer when "not ready" is picked


/**
 * Loads the background image for every scene and sets up the canvas.
 */
async function setup() {
    
    await document.fonts.load("16px 'IBM Plex Mono'");

    for (const s of scenes) {
        s.background = await loadImage(s.image);
    }

    createCanvas(1600, 1000);
    textFont("IBM Plex Mono");
    imageMode(CENTER);
    textAlign(LEFT, TOP);
}

/**
 * Draws the current scene, including background and text.
 */
function draw() {
    const sceneData = scenes[scene];

    if (sceneData.background) {
        image(sceneData.background, width / 2, height / 2, width, height);
    }

    drawLines(sceneData.lines);
    drawChoices(sceneData);
    updateFade();
}

// Types the current line (or the reply) out one letter at a time.
function drawLines(lines) {
    const current = reply || lines[lineNumber];
    if (!current) {
        return;
    }

    shown = min(shown + 0.8, current.text.length);

    noStroke();
    fill(0, 170);
    rect(0, height * 0.75, width, height * 0.25);

    fill(...current.colour);
    textSize(height * 0.035);
    textAlign(LEFT, TOP);
    text(
        current.text.substring(0, floor(shown)),
        width * 0.05, height * 0.78,
        width * 0.9, height * 0.2
    );
}

// Position of choice button number i.
function choiceBox(i) {
    const w = width * 0.5;
    const h = height * 0.09;
    return { x: (width - w) / 2, y: height * 0.5 + i * (h + 15), w: w, h: h };
}

// True when the last line has finished typing and the scene has choices to show.
function atChoice() {
    const s = scenes[scene];
    if (!s.choices || reply) {
        return false;
    }
    const last = s.lines[s.lines.length - 1];
    return lineNumber === s.lines.length - 1 && shown >= last.text.length;
}

// Draws the choice buttons, highlighting the one under the mouse.
function drawChoices(sceneData) {
    if (!atChoice() || fadeDir !== 0) {
        return;
    }
    textAlign(CENTER, CENTER);
    textSize(height * 0.03);

    // Draw each choice button, highlighting the one under the mouse.

    sceneData.choices.forEach((c, i) => {
        const b = choiceBox(i);
        const over = mouseX > b.x && mouseX < b.x + b.w && mouseY > b.y && mouseY < b.y + b.h;
        noStroke();
        fill(0, over ? 220 : 170);
        rect(b.x, b.y, b.w, b.h);
        fill(255);
        text(c.label, b.x + b.w / 2, b.y + b.h / 2);
    });
}



// Makes the character's text white
function character(words) {
    return { text: words, colour: [255, 255, 255] };
}

// Makes the voice's text red
function voice(words) {
    return { text: words, colour: [225, 70, 70] };
}

// Types the current line out one letter at a time, on a dark box so it's readable.
function drawLines(lines) {
    const current = lines[lineNumber];
    if (!current) {
        return;
    }

    shown = min(shown + 0.8, current.text.length);

    noStroke();
    fill(0, 170);
    rect(0, height * 0.75, width, height * 0.25);

    fill(...current.colour);
    textSize(height * 0.035);
    text(
        current.text.substring(0, floor(shown)),
        width * 0.05, height * 0.78,   // top left of the text
        width * 0.9, height * 0.2      // box size, so long lines wrap
    );
}

// Fades to white and back, moving to the next scene when fully covered.
function updateFade() {
    if (fadeDir === 1) {
        // fading out
        fadeAlpha += 6;
        if (fadeAlpha >= 255) {
            fadeAlpha = 255;
            scene = (scene + 1) % scenes.length;
                       
            lineNumber = 0;
            reply = null;
            shown = 0;
            fadeDir = -1;
            
            shown = 0;
            fadeDir = -1;
        }
    }
    else if (fadeDir === -1) {
        // fading in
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

// Click to finish the line, go to the next line, or fade to the next scene.
function mousePressed() {
    if (fadeDir !== 0) {
        return;
    }

    const s = scenes[scene];
    const lines = s.lines;

    // Choice buttons
    if (atChoice()) {
        s.choices.forEach((c, i) => {
            const b = choiceBox(i);
            if (mouseX > b.x && mouseX < b.x + b.w && mouseY > b.y && mouseY < b.y + b.h) {
                if (c.next) {
                    fadeDir = 1;
                }
                else {
                    reply = voice(c.reply);
                    shown = 0;
                }
            }
        });
        return;
    }

    // Reply showing, finish it, then bring the question back
    if (reply) {
        if (shown < reply.text.length) {
            shown = reply.text.length;
        }
        else {
            reply = null;
            shown = lines[lines.length - 1].text.length;
        }
        return;
    }

    const current = lines[lineNumber];

    if (current && shown < current.text.length) {
        shown = current.text.length;
    }
    else if (lineNumber < lines.length - 1) {
        lineNumber++;
        shown = 0;
    }
    else {
        fadeDir = 1;
    }
}