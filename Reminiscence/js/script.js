/**
 * Reminiscence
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
let fadeTarget = 0;    // the scene to go to once the screen is fully covered
let mistakes = 0;      // how many memories the player chose wrong this run

let reply = null;      // the voice's answer when "not ready" is picked

let optionSound;       // plays when a button is clicked
let transitionSound;   // plays on every white fade
let music;             // the game music, starts when "Enter the realm" is clicked

let titleCard;         // the title card i drew for this game
let dialogueBox;       // the custom dialouge box i cooked up.
let choiceImage;       // Choice box asset i concocted

let endingMusic = null; // the ending's song, made when an ending starts



/**
 * Loads the background image for every scene and sets up the canvas.
 */
async function setup() {

    optionSound = new Audio("assets/audio/option.mp3");
    transitionSound = new Audio("assets/audio/Transition.mp3");
    music = new Audio("assets/audio/reminicense(final).wav");
    music.loop = true;     // keeps repeating
    music.volume = 0.2;    // 0 is silent, 1 is full volume
    optionSound.volume = 1;
    
    
    await document.fonts.load("32px 'VT323'");

    for (const s of scenes) {
        s.background = await loadImage(s.image);
        
    }
    titleCard = await loadImage("assets/images/TitleCard(final).png");

    dialogueBox = await loadImage("assets/images/dialogue.png");

    choiceImage = await loadImage("assets/images/Choice.png");

    createCanvas(1600, 1000);
    textFont("VT323");
    imageMode(CENTER);
    textAlign(LEFT, TOP);
}

/**
 * Draws the current scene, including the background, title, lines, and choices.
 */
function draw() {
    const sceneData = scenes[scene];

    if (sceneData.background) {
        image(sceneData.background, width / 2, height / 2, width, height);
    }

    drawTitle(sceneData);
    

    drawLines(sceneData.lines);
    drawChoices(sceneData);
    updateFade();
}

// Types the current line (or the reply) out one letter at a time.
// Types the current line (or the reply) out one letter at a time.
function drawLines(lines) {
    const current = reply || lines[lineNumber];
    if (!current) {
        return;
    }

    //changes text scroll speed

    shown = min(shown + 0.6, current.text.length);

    image(dialogueBox, width / 2, height * 0.875, width, height * 0.25);

    //size of text as well as the stroke to make the letters pop out a little bit more

    fill(...current.colour);
    textSize(height * 0.055);
    stroke(0);
    strokeWeight(1.5);
    textAlign(LEFT, TOP);
    text(
        current.text.substring(0, floor(shown)),
        width * 0.05, height * 0.78,
        width * 0.9, height * 0.2
    );
}
// Position of choice button number 1.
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
    if (s.lines.length === 0) {
        return true;     // no lines, so show the choices straight away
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

    tint(over ? 255 : 200);   // a bit dimmer until the mouse is over it
    image(choiceImage, b.x + b.w / 2, b.y + b.h / 2, b.w, b.h);
    noTint();

    noStroke();
    fill(255);
    text(c.label, b.x + b.w / 2, b.y + b.h / 2);
});

}

// Draws the title card image if the scene has a title.
function drawTitle(sceneData) {
    if (!sceneData.title) {
        return;
    }
    image(titleCard, width / 2, height * 0.3);
}

// Makes the character's text white
function character(words) {
    return { text: words, colour: [255, 255, 255] };
}

// Makes the voice's text red
function voice(words) {
    return { text: words, colour: [200, 0, 0] };
}

// Plays my sound effect from the start
function playSound(sound) {
    sound.currentTime = 0;
    sound.play();
}

// Changes the music when a scene starts. 
// Going back to the title screen stops it.
function updateMusic() {
    const song = scenes[scene].song;

    if (song) {
        music.pause();
        endingMusic = new Audio("assets/audio/" + song);
        endingMusic.loop = true;
        endingMusic.volume = 0.5;
        endingMusic.play();
    }
    else if (scene === 0) {
        music.currentTime = 0;
        if (endingMusic) {
            endingMusic.pause();
            endingMusic = null;
        }
    }
}

// Starts the white fade to a scene (by its number) and plays the transition sound
function startFade(target) {
    fadeTarget = target;
    fadeDir = 1;
    playSound(transitionSound);
}



// Fades to white and back, moving to the next scene when fully covered.
function updateFade() {
    if (fadeDir === 1) {
        // fading out
        fadeAlpha += 6;
        if (fadeAlpha >= 255) {
            fadeAlpha = 255;
           scene = fadeTarget;

           scene = fadeTarget;
           updateMusic();
                       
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
    const nextScene = (scene + 1) % scenes.length;

    // Choice buttons
    if (atChoice()) {
        s.choices.forEach((c, i) => {
            const b = choiceBox(i);
            if (mouseX > b.x && mouseX < b.x + b.w && mouseY > b.y && mouseY < b.y + b.h) {
                playSound(optionSound);

                // The button on the title screen ("Enter the realm") starts a new run and the music
                if (scene === 0) {
                    mistakes = 0;
                    if (music.paused) {
                        music.play();
                    }
                }

                if (s.memory) {
                    // A memory scene: taking a good memory or leaving a bad one is the right choice
                    if (c.take !== (s.memory === "good")) {
                        mistakes++;
                    }

                    if (s.lastMemory && mistakes > 0) {
                        startFade(scenes.length - 1);   // the bad ending is always the last scene
                    }
                    else {
                        startFade(nextScene);           // the next memory, or the good ending after the last one
                    }
                }
                else if (c.next) {
                    startFade(nextScene);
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
    else if (s.after !== undefined) {
        startFade(s.after);   // this scene says where to go next (the endings go back to the title)
    }
    else {
        startFade(nextScene);
    }
}

// Press F to go fullscreen, press F again (or Esc) to exit
function keyPressed() {
    if (key === "f" || key === "F") {
        if (document.fullscreenElement) {
            document.exitFullscreen();
        }
        else {
            document.documentElement.requestFullscreen();
        }
    }
}