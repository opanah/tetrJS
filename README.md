# tetrJS
## Table of Contents
- [About](#about)
- [Features](#features)
- [Future directions](#future-directions)
- [Setup](#setup)
- [Acknowledgements](#acknowledgements)
## About
This project is a work-in-progress version that is designed to be able to play and be embedded client-side on a website using only JavaScript. It is based on an older project that I made when I was initially learning JavaScript, which had fewer features, and was made to run inside a library that no longer exists. I decided to update the project using a new library, p5.js, as well as re-do some of the old code using better technique. The reason I chose to use p5 is that it is similar to the old library that the project was using before.
<br><br>
<img src="./assets/old_demo.gif" width="200">
<br>
*A recording of the old version of the project*
## Features
- Adjustable handling settings like ARR, DAS, SDS
- Random piece generation with default to 7-bag selection to match the modern standard ruleset
- Implemented kick-tables, with the ability to modify the kick table to match other rulesets'
- Customizable skins and color palettes
- Designed in a way that allows modular custom designs, such as adding custom pieces
- Different gameplay modes such as a standard mode, where gravity increases over time, a 40-line clear mode, and a 2-minute blitz mode
- Uses browser cookies to store the user's settings
## Future directions
Though the base features of the project are not all finished yet, once they are, some features I would also like to implement are:
- A PvP local multiplayer mode in the style of a competitive 1v1, similar to TETR.IO
- Extra gamemodes with varied board sizes or piece shapes
## Setup
The project is designed to work in the p5.js library,
but should otherwise be able to run in an HTML frame element on any website as long as the library is included. To set up the project, simply place game.js and the p5 library into a website's files and create a frame with the "game" ID. The name of the ID can also be easily changed in the game.js file to match the needs of the website.
## Acknowledgements
This project uses the p5.js library, which can be found at [github.com/processing/p5.js](https://github.com/processing/p5.js/).
