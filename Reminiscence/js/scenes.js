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

            character("..."),
            character("What happened…"),
            voice("You've been given another chance."),
            character("..."),
            voice("You are in a void of memories."),
            character("...Memories?"),
            character("Why...I don't understand."),
            voice("I am allowing you to return to the world of the living."),
            character("Am I..."),
            voice("..."),
            voice("To return, you will find yourself in a series of planes, each containing a memory."),
            voice("Your memories are tied to your emotions, memories you may not remember having will still stir something within you."),
            voice("To return you must understand yourself."),
            voice("Ignore the times you were sad, lonely or afraid."),
            voice("Instead, seek out your happy memories, the ones that make you feel warm and smile..."),
            voice("You will traverse through 6 of your most potent memories to gather their fragments."),
            voice("Failing to gather 3 positive memory fragments will result in finalising your demise."),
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
        memory: "bad",
        lines: [
            voice("This is the first memory."),
            character("Oh...I can't recall why i was ever here."),
            character("But i think this may have been a few years back."),
            character("There's this frigid wind piercing straight through me."),
            character("Why can i feel it, if i'm barely even tangible?"),
            character("Everything here feels far away... and empty."),
            voice("These memories will not include others."),
            voice("There may have once been people here, but its only you now."),
            voice("Of course..."),
            voice("...feelings of loneliness in the face of nature are common when you are experiencing an exsistential crisis."),
            character("..."),
            character("Is that what this is?"),
            character("..."),
            character("It was a long winter. "),
            character("I'm pretty sure the temperature dropped so low, that it hurt to even breathe."),
            voice("Hm."),
            voice("Have you made your choice?"),
            voice("Is this memories' fragment one you desire?")
        ],
        
      
        choices: [
            { label: "Yes", take: true },
            { label: "No", take: false }
        ]
    },

    {
        image: "assets/images/B3.png",
        memory: "good",
        lines: [
            character("..."),
            character("..."),
            character("..."),
            character("Uhm...I'm almost certain i've never been here before?"),
            voice("The accuracy of your memories will shift with time."),
            voice("The haziness will increase until it eventually fizzles out completely."),
            voice("Try and focus on what you see before you."),
            voice("What you feel may be resurgent of a memory you have long forgotten."),
            character("..."),
            character("Alright..."),
            character("This place...is like, seeing yourself in the mirror but your reflection seems off."),
            character("Its...odd."),
            character("The sun feels different, but strangely comforting."),
            character("Like its washing the world in a fresh light."),
            character("It's certaintly warmer than the previous memory, maybe this is summer?"),
            character("But which summer..."),
            character("..."),
            character("I like watching the clouds."),
            voice("What do you think of this memory?"),
            voice("Do you wish to gather this memories' fragment?")

           
        ],
        choices: [
            { label: "Yes", take: true },
            { label: "No", take: false }
        ]
    },

     {
        image: "assets/images/B4.png",
        memory: "good",
        lines: [
            
            character("This is the most 'realistic' memory i've seen so far."),
            character("I should feel grounded?"),
            character("But why do i still feel so transparent?"),
            character("Why do i feel even less real."),
            character("I find it so difficult to determine where these memories even come from."),
            character("Is this even me?"),
            character("Is it something i lost?"),
            character("is it-"),
            voice("Stay focused, you are here to gather your memories."),
            voice("You are not here to question your existence."),
            character("..."),
            character("...right...i'm experiencing an exsistential crisis."),
            character("This place isn't warm, nor is it cold."),
            character("It just is."),
            character("There's a fog so thick i can't see anything except what's directly in front of me."),
            character("But...with a proper chance, i'd like to keep walking."),
            voice("How do you feel about this memory."),
            voice("Is it a fragment you want?")

            
        ],
        choices: [
            { label: "Yes", take: true },
            { label: "No", take: false }
        ]
    },

    {
        image: "assets/images/B5.png",
        memory: "bad",
        lines: [
            
            character("..."),
            character("..."),
            character("..."),
            character("Since when can something so crystalline blue..."),
            character("...burn so deeply red?"),
            character("I think i wanted to live in a place like this once."),
            character("I should feel happy."),
            character("but i can't help but feel a little sad."),
            character("To know I was meant to be here...and I can't stay."),
            character("Does the passing of time still frighten me?"),
            character("..."),
            character("It's giving me the weirdest feeling."),
            character("..."),
            voice("How do you wish to proceed here?"),
            voice("Are you going to take the fragment?")
           

            
        ],
        choices: [
            { label: "Yes", take: true },
            { label: "No", take: false }
        ]
    },

     {
        image: "assets/images/B7.png",
        memory: "good",
        lines: [
            
            character("..."),
            character("...!"),
            character("I know i have never been here, but..."),
            character("I know this place."),
            character("Why am i so sure of such a confusing thing!"),
            voice("Your mind is capable of much more than you think."),
            character("But is this really a memory?"),
            voice("...focus."),
            character("right...fine."),
            character("..."),
            character("This place feels like a home i've never lived in."),
            character("The air is so clear, and I somehow don't feel so alone."),
            character("But, I can't help but think...that i've made an irreversible choice here."),
            character("Even if i feel like... i haven't stepped foot here."),
            character("..."),
            character("I wonder..."),
            character("If it will be morning, or night soon."),
            voice("Have you made a decision?"),
            voice("Are you going to take it?")

          
           

            
        ],
        choices: [
            { label: "Yes", take: true },
            { label: "No", take: false }
        ]
    },

     {
        image: "assets/images/B6.png",
        memory: "bad",
        lastMemory: true,
        lines: [
            
            voice("Your final memory..."),
            voice("Think carefully."),
            character("..."),
            character("They said the sun would continue to shine on earth for billions of years to come."),
            character("I hold onto that hope."),
            character("So why does it feel so non-exsistent here?"),
            character("In fact, there is no possible way this can be real?"),
            character("Have i really experienced this?"),
            voice("You have."),
            voice("Nothing I have shown you has come from anything but you."),
            voice("Each memory resounds deeply within your soul, scenes which i've simply pulled out."),
            character("But when would i have been here?"),
            voice("Recently i believe, as it is the closest memory i've procured from you."),
            character("recently..."), 
            character("..."),      
            character("Is this place really in the same plane of exsistence as my other memories?"),
            voice("..."),
            voice("Are you prepared to make your decision?"),
            character("Why is choosing wrong going to lead to my demise?"),
            character("Why was I ever in a place like this in the first place?"),
            character("This..."),
            character("This IS my final memory isn't it."),
            character("Who even are you?"),
            voice("Will you return this memory to it's rightful place?")     
          
           

            
        ],
        choices: [
            { label: "I Can't", take: false },
            { label: "...", take: true }
        ]
    },

        // Good ending
    {
        image: "assets/images/BEND.png",
        song: "GoodEnding.wav",
        lines: [
            character("..."),
            character("..."),
            character("..."),
            character("..."),
            character("..."),
            character("This is real."),
            character("..."),
            character("I feel like i'm missing something."),
            character("A LOT of things."),
            character("That voice...is gone"),
            
            character("...i suppose i must've looked to the sky with questions..."),
            character("and recieved an answer I still don't understand."),
            character("Do i drown in a blissful ignorance?"),
            character("Or do i attempt to search for what has yet to be seen..."),
            character("..."),
            character("..."),
            character("..."),
            character("This won't be the end.")

        ],
        after: 0    // after this, go back to the title screen
    },

    // Bad ending 
    {
        image: "assets/images/BadEnd.png",
        song: "BadEnding.mp3",
        lines: [
            voice("I believe you have a lot left to experience."),
            voice("In the pursuit of understanding oneself."),
            voice("You've arrived exactly where you were supposed to be."),
            voice("But you were not ready."),
            voice("You may repeat the cycle an infinite number of times..."),
            voice("...to understand the patterns."),
            voice("But the loss on the first try will become a permanent scar.")
        ],
        after: 0
    }





];