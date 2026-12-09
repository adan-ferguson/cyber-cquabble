# Cyber Cquabble DX
This is the continuation of a Ludum Dare 60 entry made by me. See the itch.io page for more notes about the game, this readme will just have some info about the source code.

Links:  
[Deluxe Version](https://khananaphone.itch.io/cyber-cquabble) <-- Recommended  
[Ludum Dare Entry](https://ldjam.com/events/ludum-dare/60/cyber-cquabble)  
[Ludum Dare Version Code](../../tree/main)
[Deluxe version Code](../../tree/dx-version)  <-- You are here

This was based on a [scaffold](https://github.com/adan-ferguson/scaffold-jaffold) which I had prepared, and could have used either PixiJS or just straight up Svelte, based on the game. Was set up for ease of development and so that they could be playable in browser, which I prefer doing when doing game jams, though not necessarily a recommended setup. They're just technologies I'm familiar with.

The biggest technical issue I had here was that I wanted to have a low resolution, but then when it came to adding text, it was always blurry or unreadable. In THEORY if the font has letters which are like 5x7, it should have been fine, but I never figured out how to wire it up correctly. I wound up just drawing the text on top via svelte...it's not a TERRIBLE idea because, frankly, browsers are always going to be #1 at rendering text. It's what they're designed to do.