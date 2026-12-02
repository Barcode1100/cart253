const scenes = [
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
            voice("Is it one you want?")
        ]
    },

    {
        image: "assets/images/B3.png",
        lines: [
            voice("This is the second memory."),
            character("It feels cold…"),
            voice("Is it one you want?")
        ]
    }


];