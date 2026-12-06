const scenes = [
   
    {
        image: "assets/images/B1.png",
        title: "Reminicence",
        lines: [],
        choices: [
            { label: "Enter the realm", next: true }
        ]
    },
          
    {
        image: "assets/images/B1.png",
        lines: [
            voice("You've been given another chance."),
            character("..."),
            voice("You are in a place of memories."),
            character("...Memories?"),
            voice("I am allowing you to return to the world of the living."),
            character("why?"),
            voice("Never mind that, you are here now."),
            voice("To return, you will find yourself in a series of planes, each containing a memory."),
            voice("Your memories are tied to your emotions, memories you may not remember having will still stir something within you."),
            voice("For revival, ignore the times you were sad, lonely or afraid."),
            voice("Instead, seek out your happy memories, the ones that make you feel warm and smile..."),
            voice("... as failing to gather 3 positive memories will result in finalising your demise."),
            character("...Demise?"),
            voice("Focus on your own thoughts and you won't be lost."),
            voice("Do you wish to start your memory retrieval?")
        ],
        choices: [
            { label: "I suppose...", next: true },
            { label: "I’m not ready yet.", reply: "Take your time, but know you have to start sometime." }
        ]
    },
    {
        image: "assets/images/B2.png",
        lines: [
            voice("This is the first memory."),
            character("Oh...I can't recall why i was ever here."),
            character("But i think this may have been a few years back."),
            character("There's this frigid wind piercing straight through me."),
            character("Why can i feel it, if i'm barely even tangible?"),
            character("Everything here feels far away... and empty."),
            voice("These memories will not include others."),
            voice("There may have once been others here, but its only you now."),
            voice("Feelings of loneliness in the face of nature are common when you are experiencing an exsistential crisis."),
            character("..."),
            character("Is that what this is?"),
            character("..."),
            character("This was a long winter. "),
            character("I'm pretty sure the temperature dropped so low, that it hurt to even breathe."),
            voice("Have you made your choice?"),
            voice("Is this memories' fragment one you desire?")
        ],
        
      
        choices: [
            { label: "Yes", next: true },
            { label: "No", next: true }
        ]
    },

    {
        image: "assets/images/B3.png",
        lines: [
            character("Uhm...I'm almost certain i've never been here before?"),
            Voice("The accuracy of your memories will shift with timee"),
            Voice("The haziness will increase until it eventually fizzles out completely."),
            Voice("Try and focus on what you see before you."),
            Voice("What you feel may be resurgent of a memory you have long forgotten."),
            character("..."),
            character("Alright..."),
            character("This place...is like, seeing yourself in the mirror but your reflection seems off."),
            character("Its...odd."),
            character("Even the sun feels different, like its washing the world in a fresh light."),
            character("It's certaintly warmer than the previous memory, maybe this is summer?"),
            character("But which summer..."),
            character("..."),
            character("I like watching the clouds."),
            Voice("What do you think of this memory?"),
            Voice("Do you wish to gather this memories' fragment?")

           
        ],
        choices: [
            { label: "Yes", next: true },
            { label: "No", next: true }
        ]
    },

     {
        image: "assets/images/B4.png",
        lines: [
            voice("This is the fourth memory."),
            character("It feels cold…"),
            voice("Is it one you want?")
        ],
        choices: [
            { label: "Yes", next: true },
            { label: "No", next: true }
        ]
    },


];