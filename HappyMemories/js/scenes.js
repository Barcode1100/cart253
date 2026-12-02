const scenes = [
   
    {
        image: "assets/images/B1.png",
        title: "Happy Memories",
        lines: [],
        choices: [
            { label: "Enter the realm", next: true }
        ]
    },
          
    {
        image: "assets/images/B1.png",
        lines: [
            voice("You've awoken after a deep sleep."),
            character("..."),
            voice("You are in a place of memories."),
            character("...Memories?"),
            voice("Returning to reality is simple."),
            voice("To return, you will find yourself in a series of planes, each containing a memory."),
            voice("Your memories are tied to your emotions, memories you may not remember having will still stir something within you."),
            voice("For revival, ignore the times you were sad, lonely or afraid."),
            voice("Instead, seek out the happy memories, the ones that bring you joy."),
            voice("Failing to gather 3 positive memories will result in your demise."),
            character("...demise?"),
            voice("Focus on your own thoughts and you won't be lost."),
            voice("Begin memory retrieval?")
        ],
        choices: [
            { label: "Ok.", next: true },
            { label: "I’m not ready yet.", reply: "Take your time…" }
        ]
    },
    {
        image: "assets/images/B2.png",
        lines: [
            voice("This is the first memory."),
            character("It feels cold…"),
            character("I don't remember this one."),
            voice("You won't remember any of them, but you will feel them."),
            character("...it's cold..."),
            character("...everything feels far away? "),
            character("I think the light will run out soon..."),
            character("...and there is nothing else out there but me."),
            voice("These memories will not include others."),
            voice("There may have once been others here, but its only you now."),
            voice("Focus on yourself for now."),
            voice("Is this memory one you want?")
        ],
        choices: [
            { label: "Yes", next: true },
            { label: "No", next: true }
        ]
    },

    {
        image: "assets/images/B3.png",
        lines: [
            voice("This is the third memory."),
            character("The sun..."),
            character(""),
            voice("Is it one you want?")
        ],
        choices: [
            { label: "Yes", next: true },
            { label: "No", reply: "Take your time…" }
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
            { label: "No", reply: "Take your time…" }
        ]
    },


];