// STAGE 3 — New: the complete 22-page story, a layout helper, one-step backtracking,
// and scene audio. Arrays, image loading, and numeric choices build on stages 1–2.
// declare our global
// arrays (aka "model")

//testing agaain in the thingy!
// Christina: all the code for the book and the cooking pot are found from google and google gemini, used to get the code and helped put in the main code.
// line 465-468 also helped from google  



let pageTexts = []; // array of texts
let choicesTexts = []; // array of texts
let pageImages = []; // array of images
let consequences = []; // array of lists (aka as arrays)
// Waveform variables
let song;
let fft;
let particles = [];
let img;

// declare global var
// to represent current page number (aka "state")


//==========code for sprite ================
let spritesheet; 
let player1Sprites = [];
let direction1 = 0
let step1 = 0; 
let x1, y1;
let speed = 2; 
let frameDelay = 6;
const spritePages = [1, 4, 5, 7, 8, 17, 18];
const spriteSize = 80;


let pageForegroundImages = [];


//=========Code for dialogue on page 2===========


let currentPageIndex = 0;
const extendedString = [
  'Sister: Hi y/n, *cough* *cough*',
  'y/n: holy moly bro, what happened???',
  'Sister: I got bitten by a tree snake',
  'y/n: uh oh',
  '*You remember something...you remember that tree snake bites can turn the victim into a tree...*',
  'y/n: so what happened to the snake?',
  'Sister: threw it off a cliff, but i still got bit :(', 
  'System: So what do you do? Get a doctor? Or Go to the Attic to find a cure??',
  'Press [1] for finding a doctor, Press [2] for looking in the attic for Medicine',

];
let index = 0;
let currentCharacter = 0;
let previousPageIndex = 0;

// MAGICAL BOOK VARIABLES
let bookX = 250;
let bookY = 350;
let bookOpened = false;

// COOKING POT MINI-GAME VARIABLES (Page 16)
let cookingPageIndex = 17;
let pot = { x: 0, y: 0, r: 125 };
let ingredients = [];
let droppedInPot = [];
let draggedItem = null;
let cookedDish = null;
let dishDescription = "";
let bubbleTimer = 0;

// CATCH IT JAY MINI-GAME VARIABLES (Page 10)
let catchGamePageIndex = 10;
let catchGameActive = false;
let jay, jayImg, mpcImg, logoImg, electribeImg, mpcOneImg, catchBg;
let catchMusicStart, catchHitSound, catchDropSound, catchE2Sound, catchSnareSound;
let fallingObjects, goodObjects;
let catchPoints = 0; 

// Loads images safely so missing files never freeze the screen on "Loading..."
function safeLoadImage(path, index) {
  loadImage(
    path,
    (img) => {
      pageImages[index] = img;
    },
    () => {
      console.warn("Missing image:", path);
    }
  );
}

function preload() {
  spritesheet = loadImage(
    './assets/silly.png',
    () => {},
    () => console.warn('Missing image: ./assets/silly.png')
  );

  // ********************
  // "The Frog Story""
  // ********************

// tempI groups the assignments for one scene under a single index.
// Each consequences array lists destinations in key order: [1], then [2].
// The page blocks below repeat this pattern; the short notes describe their routes.
  let tempI = 0;
  pageTexts[tempI] = 'THE FROG STORY!!!' ;
  choicesTexts[tempI] = 'To begin, press 1';
  safeLoadImage('./assets/Untitled954_20261129234301.PNG', tempI);
  consequences[tempI] = [1];




  // page 1
  // Choose go back home (1 → 2)
  tempI = 1;
  pageTexts[tempI] =
    'You are a baker living in the deep woods, and you just finished work; its time for you to come home! ';
  choicesTexts[tempI] =
    'To Continue, press [1];\nTo go back, press [b]';
  safeLoadImage('./assets/sleep.jpg', tempI);
  consequences[tempI] = [2];
  loadImage(
    './assets/speak.jpg',
    (img) => {
      pageForegroundImages[1] = img;
    },
  )
  

  // page 2
  // Choose keepers (1 → 3), or offer constellations (2 → 4).
  tempI = 2;
  pageTexts[tempI] =
    'You arrived home and suddenly ran into your sister, who is in bed and hurt;you and the sister have a talk about what happened.';
  choicesTexts[tempI] =
    '';
  safeLoadImage('./assets/Untitled956.MOV', tempI);
  consequences[tempI] = [3, 4];


  // page 3
  // Choose constellations (1 → 2)
  tempI = 3;
  pageTexts[tempI] =
    'You went out to find a doctor. 10 days later you came back with no doctor with you... Your sister became a TREE FOREVER!';
  choicesTexts[tempI] =
    'Start over, press [1];\nTo go back, press [b]';
  safeLoadImage('./assets/1278342_gallowjolt_graveyard-sp00k-animated-loop.gif', tempI);
  consequences[tempI] = [2];

  // page 4
  // choose Attic (1 → 5), or continue (2 → 6).
  tempI = 4;
  pageTexts[tempI] =
    'You went to the Attic and saw a glowing book. You opened it, and it gives you a cake recipe that can save your sister.';
  choicesTexts[tempI] =
    "Start your adventure, press [1];\nscared and went back home, press [2];\nTo go back, press [b]";
  safeLoadImage('./assets/attick.png', tempI);
  consequences[tempI] = [5,6];

  // page 5
  // (1 → 7), or (2 → 8), or (2 → 9) .
  tempI = 5;
  pageTexts[tempI] =
    'You walk up to the mountain and found three path ways, you are thinking which way to go';
  choicesTexts[tempI] =
    "walk left, press [1];\n walk middle, press [2];\nwalk right, press [3];To go back, press [b]";
  safeLoadImage('./assets/output-onlinegiftools.gif', tempI);
  consequences[tempI] = [7, 8, 10];

  // page 6
  // (1 → 4)
  tempI = 6;
  pageTexts[tempI] =
    'You went back home and you watched your sister became a tree little by little and you can not do anything for her.';
  choicesTexts[tempI] =
    'Start over, press [1];\nTo go back, press [b]';
  safeLoadImage('./assets/stars_01.jpg', tempI);
  consequences[tempI] = [4];


   // page 7
  // (1 → 10)
  tempI = 7;
  pageTexts[tempI] =
    'Oh look, a mantis, just what you need for the ingredients';
  choicesTexts[tempI] =
    "fight, press [1];\nTo go back, press [b]";
    safeLoadImage('./assets/sleepman.gif', tempI);
  consequences[tempI] = [11];

  // page 8
  // Change color again (1 → 7), or accept indigo (2 → 10): a deliberate loop.
  tempI = 8;
  pageTexts[tempI] =
    'Now you arrived at the fairy tree house.';
  choicesTexts[tempI] =
    'knock on the door, press [1];\n just walk in, press 2 [2];\nTo go back, press [b]';
  safeLoadImage('./assets/kites_02.jpg', tempI);
  consequences[tempI] = [9, 9];
  
  // page 9
  // (1 → 11), or (2 → 12)
  tempI = 9;
  pageTexts[tempI] = 
    '';
  choicesTexts[tempI] =
    'Ask again, press [1];\nBeat up Fairy, press [2];\nTo go back, press [b]';
  safeLoadImage('./assets/comicfairy.jpg', tempI);
  consequences[tempI] = [12, 13];

  // page 10
  // (1 → 13)
  tempI = 10;
  pageTexts[tempI] =
    'You walk up and arrive to the highest point of the mountain and a sudden lighting came and you got the lighting, YEAH!! ';
  choicesTexts[tempI] =
    'You got all your ingredients, time to go home, press [1];\nTo go back, press [b]';
  safeLoadImage('./assets/lighthouse_01.jpg', tempI);
  consequences[tempI] = [14];

  // page 11
  // (1 → 5)
  tempI = 11;
  pageTexts[tempI] =
    '';
  choicesTexts[tempI] =
    'going to other paths, press [1]';
  safeLoadImage('./assets/mantis.jpg', tempI);
  consequences[tempI] = [5];

  // page 12
  // (1 → 8).
  tempI = 12;
  pageTexts[tempI] =
    'You asked the fairy again but the fairy refused and fairy killed you and you DIED!!!!';
  choicesTexts[tempI] =
    'game over, start over, press [1];\nTo go back, press [b]';
  safeLoadImage('./assets/pepo21.gif', tempI);
  consequences[tempI] = [8];

  // page 13
  // (1 → 5)
  tempI = 13;
  pageTexts[tempI] =
    "'You started to beat up the fairy and you win and got the fairy dust. '";
  choicesTexts[tempI] =
    'going to the other paths, press [1];\nTo go back, press [b]';
  safeLoadImage('./assets/output-onlinegiftools (1).gif', tempI);
  consequences[tempI] = [5];

  // page 14
  // (1 → 14), or (2 → 15).
  tempI = 14;
  pageTexts[tempI] =
    'You got all your materials and started to walk back home, but suddenly you saw a big ugly toad standing in front of you. Turns out he has that same exact recipe book as you-  "thank you for helping me get all of those ingredients," He said, "Now, i can make a magical bom, and the world will be mine!!!!!';
  choicesTexts[tempI] =
    'Fight, press [1];\n be a wimp, press [2];\nTo go back, press [b]';
    safeLoadImage('./assets/TO.gif', tempI);
  consequences[tempI] = [15,16];

  // page 15
  // (1 → 16).
  tempI = 15;
  pageTexts[tempI] =
    'You decided that you didnt have time to take out your weapons, so you ran straight towards the guy and kicked him. HE DIED.';
  choicesTexts[tempI] =
    'Go home, press [1];\nTo go back, press [b]';
    safeLoadImage('./assets/ATTACK.gif', tempI);
  consequences[tempI] = [17];

  // page 16
  // (1 → 13)
  tempI = 16;
  pageTexts[tempI] =
    "'You got killed and the toad got the ingredients and made the magic bond. The world is doomed. your sister became a tree and died.";
  choicesTexts[tempI] =
    'start over, press [1];\nTo go back, press [b]';
      safeLoadImage('./assets/pablo-gomez-claveras-toma-500base-chumbala.gif', tempI);
  consequences[tempI] = [14];

  // page 17
  // (1 → 17)
  tempI = 17;
  pageTexts[tempI] =
    'You walk back home with all the ingredients and made the magic cake for your sister. ';
  choicesTexts[tempI] =
    'we win , press [1];\nTo go back, press [b]';
  safeLoadImage('./assets/lighthouse_02.jpg', tempI);
  consequences[tempI] = [18];

  // page 18
  // (1 → 1)
  tempI = 18;
  pageTexts[tempI] =
    'You successfully saved your sister from being a tree.';
  choicesTexts[tempI] =
    'THE END, press [1];\nTo go back, press [b]';
  safeLoadImage('./assets/stars_01.jpg', tempI);
   consequences[tempI] = [1];

// Load Catch It Jay mini-game images safely (won't freeze Loading... if missing)
  jayImg = loadImage(
    './assets/FrogJumpingGIFbyPlayKids-ezgif.com-remove-background.gif',
    () => {},
    () => console.warn('Missing jayImg')
  );
  mpcImg = loadImage(
    './assets/images.png',
    () => {},
    () => console.warn('Missing mpcImg')
  );
  logoImg = loadImage(
    './assets/349a68cde6bef2b0a1f066a6fd42531b.jpg',
    () => {},
    () => console.warn('Missing logoImg')
  );
  electribeImg = loadImage(
    './assets/764601ba612ba68fbeb6aaac80a7f453.jpg',
    () => {},
    () => console.warn('Missing electribeImg')
  );
  mpcOneImg = loadImage(
    './assets/8b0ea9931e94a13d860f3373c0918adc.jpg',
    () => {},
    () => console.warn('Missing mpcOneImg')
  );
  catchBg = loadImage(
    './assets/mountain_PNG16.png',
    () => {},
    () => console.warn('Missing catchBg')
  );

  // Load Catch It Jay mini-game audio
  catchMusicStart = createAudio('./assets/audio/dirty diana but i added a guitar solo — clip 2_59–3_14.mp3');
  catchHitSound = createAudio('./assets/audio/bitcrushed-drums_100bpm_[cut_0sec] (1).mp3');
  catchDropSound = createAudio('./assets/audio/92902c32-b6a7-419b-bf9f-fda29260c11c.wav');
  catchE2Sound = createAudio('./assets/audio/92902c32-b6a7-419b-bf9f-fda29260c11c.wav');
  catchSnareSound = createAudio('./assets/audio/92902c32-b6a7-419b-bf9f-fda29260c11c.wav');
  // Load waveform background image
  img = loadImage('./assets/Untitled951_20261127204226.PNG');

 // assetsLoaded = true;
}



// --------------------------------

/* --- AUDIO ON SCENE LOAD ------------------------- */

// 1) Map each page index → audio file path (replace with your files)
// New audio lookup: object keys match the story indexes, and values point to MP3 files.
// These are browser HTML Audio objects, separate from the image preload mechanism.
const pageAudioSrc = {
  0: './assets/audio/p0_title.mp3',
  1: './assets/audio/Forest.mp3',
  2: './assets/audio/ Help Me.mp3',
  3: './assets/audio/p3_constellations_prompt.mp3',
  4: './assets/audio/attic.mp3',
  5: './assets/audio/115. Grimey.mp3',
  6: './assets/audio/p6_dreaming.mp3',
  7: './assets/audio/MantisSle.mp3',
  8: './assets/audio/p8_indigo_ribbons.mp3',
  9: './assets/audio/p9_silver_seams.mp3',
  10: './assets/dirty diana but i added a guitar solo — clip 2_59–3_14.mp3',
  11: './assets/audio/124. Flouring With You.mp3',
  12: './assets/audio/p12_analyze.mp3',
  13: './assets/audio/p13_teasing.mp3',
  14: './assets/audio/118. Swallow Hollow.mp3',
  15: './assets/audio/125. BREADY STEADY GO.mp3',
  16: './assets/audio/p16_keepers_watch.mp3',
  17: './assets/audio/p17_constellations_watch.mp3',
  18: './assets/audio/p18_noticed_watchers.mp3',
  19: './assets/audio/p19_back_home.mp3',
  20: './assets/audio/p20_no_sequel.mp3',
  21: './assets/audio/p21_ended.mp3',
  //dont change 1000, because its used for battle music
  1000:'./assets/audio/FIGHT!!.mp3'
};

// 2) Create Audio objects (run once in setup)
// The active (later) setup creates one reusable Audio object per listed page.
// Object.keys visits the lookup keys; preload requests buffering and volume sets level.
// No clip is played in setup, so the title page starts silent.
let pageAudio = {}; 
function setup() {
  createCanvas(windowWidth, windowHeight);
  background(0);
  // Initialize the waveform audio analyzer
fft = new p5.FFT(0.8, 512);
song = loadSound('./assets/whimsical-morning-cinematic-string-cue-ra-music-1-1-00-10.mp3', () => fft.setInput(song), () => console.warn('Song not found'));
// Blur the waveform background image
img.filter(BLUR, 1);

  if (spritesheet && spritesheet.width > 0 && spritesheet.height > 0) {
    const frameWidth = spritesheet.width / 12;
    const frameHeight = spritesheet.height / 4;
    for (let row = 0; row < 4; row++) {
      player1Sprites[row] = [];
      for (let col = 0; col < 6; col++) {
        player1Sprites[row][col] = spritesheet.get(
          col * frameWidth,
          row * frameHeight,
          frameWidth,
          frameHeight
        );
      }
    }
  }

  x1 = width / 2;
  y1 = height / 2;
  imageMode(CENTER);

  // Create the Page 16 ingredients once the canvas has a size.
  setupCookingPot();
setupCatchGame();


  // build audio objects
  Object.keys(pageAudioSrc).forEach(k => {
    const a = new Audio(pageAudioSrc[k]);
    a.preload = 'auto';
    a.volume = 0.9; // adjust as needed
    pageAudio[k] = a;
  });

  const loadingScreen = document.getElementById('loading-screen');
  if (loadingScreen) {
    loadingScreen.remove();
  }
}

// 3) Helpers to stop any currently playing clip and play scene audio
// Visit every clip, pause it, and try to rewind to the beginning.
// Skip absent objects; the empty catch ignores a rewind failure.
function stopAllAudio() {
  for (const k in pageAudio) {
    const a = pageAudio[k];
    if (!a) continue;
    a.pause();
    try {
      a.currentTime = 0;
    } catch (e) {}
  }
}

// Stop and rewind all clips before starting the requested scene, preventing overlap.
// play returns a Promise; the empty catch suppresses rejected playback requests.
function playSceneAudio(index) {
  stopAllAudio();
  const a = pageAudio[index];
  if (a) {
    // playback will succeed after a user gesture (your keypress)
    a.play().catch(() => {});
  }
}

// =====================================
// MAIN DRAW LOOP
// =====================================
function draw() {
  // Always draw the current story page (text, choices, background image)
  displayCurrentPage();

  if (previousPageIndex === 7 && currentPageIndex === 10) {
    currentPageIndex = 11;
    playSceneAudio(11);
  }

  // Show the magical book only on attic page (page 4)
  if (currentPageIndex === 4) {
    if (bookOpened === false) {
      drawClosedBook();
    } else {
      drawOpenBook();
    }

  }

  // Show the Cooking Pot mini-game on page 16 below your original text
  if (currentPageIndex === cookingPageIndex) {
    if (ingredients.length === 0) {
      setupCookingPot();
    }
    drawKitchenTable();
    drawCookingPot();
    drawIngredients();
    drawCookingUI();

  }

  if (currentPageIndex === catchGamePageIndex) {
    drawCatchGame();
  } else if (catchGameActive) {
    if (catchMusicStart) catchMusicStart.stop();
    catchGameActive = false;
  }
}

// =====================================
// MOUSE & KEYBOARD CONTROLS
// =====================================
function mousePressed() {
  // Page 4: Magical Book
  if (currentPageIndex === 4) {
    if (bookOpened === false) {
      if (
        mouseX > bookX - 60 &&
        mouseX < bookX + 60 &&
        mouseY > bookY - 90 &&
        mouseY < bookY + 90
      ) {
        bookOpened = true;
      }
    } else {
      if (
        mouseX > width - 150 &&
        mouseX < width - 40 &&
        mouseY > 35 &&
        mouseY < 77
      ) {
        bookOpened = false;
      }
    }
    return;
  }

    if (currentPageIndex === 2) {
    const line = extendedString[index];
    if (currentCharacter < line.length) {
      currentCharacter = line.length;
    } else {
      index = (index + 1) % extendedString.length;
      currentCharacter = 0;
    }
    return;
  }
  if (currentPageIndex === 8) {
    if (song && song.isPlaying()) {
      song.pause();
    } else if (song) {
      song.play();
    }
    return;
  }
  // Page 16: Cooking Pot Mini-Game
  if (currentPageIndex === cookingPageIndex) {
    cookingMousePressed();
  }
}

function mouseDragged() {
  if (currentPageIndex === cookingPageIndex) {
    cookingMouseDragged();
  }
}

function mouseReleased() {
  if (currentPageIndex === cookingPageIndex) {
    cookingMouseReleased();
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  bookX = width * 0.88;
  bookY = height * 0.30;
  updateCookingPositions();
}

// =====================================
// STORY PAGE RENDERING & SPRITE
// =====================================
function displayCurrentPage() {
  let leftMargin = 100;
  let topMargin = currentPageIndex === cookingPageIndex ? 36 : leftMargin;
  let contentWidth = windowWidth - leftMargin * 2;
  let contentMargin = currentPageIndex === cookingPageIndex ? 16 : 50;
  let pageTextHeight = currentPageIndex === cookingPageIndex ? 95 : windowWidth * 0.4;
  let choicesTextHeight = 125;
  let choicesTextY = topMargin + pageTextHeight + contentMargin;
  let pageNumX = windowWidth / 2;
  let pageNumY = windowHeight * 0.95;

   if (currentPageIndex === 8) {
    drawWaveformScene();
  } else {
    background(0);
    if (typeof pageImages[currentPageIndex] !== 'undefined') {
      push();
      imageMode(CORNER);
      image(pageImages[currentPageIndex], 0, 0, windowWidth, windowHeight);
      pop();
    }
  }
  if (pageForegroundImages[currentPageIndex]) {
    push();
    imageMode(CENTER);
    image(pageForegroundImages[currentPageIndex], width / 2 - 20, height - 660, 1400, 190);
    pop();
  }

  // Subtle dark readability bar behind Page 16 text so words stay crisp
  if (currentPageIndex === cookingPageIndex) {
    push();
    rectMode(CORNER);
    noStroke();
    fill(0, 150);
    rect(leftMargin - 20, topMargin - 12, contentWidth + 40, pageTextHeight + choicesTextHeight - 10, 12);
    pop();
  }

  fill(235, 8, 75);
  textAlign(LEFT, TOP);
  textSize(currentPageIndex === cookingPageIndex ? constrain(width / 42, 18, 26) : constrain(width / 35, 18, 34));
  text(
    pageTexts[currentPageIndex],
    leftMargin,
    topMargin,
    contentWidth,
    pageTextHeight
  );

  textSize(currentPageIndex === cookingPageIndex ? 17 : 20);
  text(
    choicesTexts[currentPageIndex],
    leftMargin,
    choicesTextY,
    contentWidth,
    choicesTextHeight
  );

  

  text(currentPageIndex, pageNumX, pageNumY);

  if (currentPageIndex === 2) {
    const line = extendedString[index];
    currentCharacter = min(currentCharacter + 0.5, line.length);

    //the actual box itself

    image(pageForegroundImages[1], width / 2, height - 125, 1000, 200);

    //color of the dialogue text
    fill(165, 42, 42);
    textAlign(LEFT, TOP);
   
    //size of the dialogue text specifically... 

    textSize(30);
    text(
      line.substring(0, floor(currentCharacter)),
      width / 2 - 400,
      height - 160, 600, 500);
  }

  if (spritePages.includes(currentPageIndex)) {
    drawPlayerSprite();
  }
}

function drawPlayerSprite() {
  const moving = handleMovement();
  const row = direction1 < 4 ? direction1 : direction1 - 4;
  const col = direction1 < 4 ? step1 % 3 : 3 + (step1 % 3);

  if (player1Sprites[row] && player1Sprites[row][col]) {
    image(player1Sprites[row][col], x1, y1, spriteSize, spriteSize);
  }

  if (moving && frameCount % frameDelay === 0) {
    step1 = (step1 + 1) % 3;
  }
}

function handleMovement() {
  let moving = false;

  if (keyIsDown(DOWN_ARROW)) {
    direction1 = 0;
    y1 += speed;
    moving = true;
  } else if (keyIsDown(LEFT_ARROW)) {
    direction1 = 1;
    x1 -= speed;
    moving = true;
  } else if (keyIsDown(RIGHT_ARROW)) {
    direction1 = 2;
    x1 += speed;
    moving = true;
  } else if (keyIsDown(UP_ARROW)) {
    direction1 = 3;
    y1 -= speed;
    moving = true;
  }

  if (!moving) {
    step1 = 0;
  }

  x1 = constrain(x1, spriteSize / 2, width - spriteSize / 1);
  y1 = constrain(y1, spriteSize / 0.13, height - spriteSize / 0.1);
  return moving;
}
// --------------------------------

// New navigation: b restores previousPageIndex and starts that page's audio.
// For numbered choices, validate the array position before saving the page being left.
// Only a valid choice updates the current page and starts its associated clip.
function keyPressed() {
 
  
 
 
  // Stop navigation while the magical book is open
  if (bookOpened === true) {
    return;
  }
    if (currentPageIndex === cookingPageIndex && (key === 'r' || key === 'R')) {
    setupCookingPot();
    return;
  }

if (currentPageIndex === 7 && key === '1' && typeof window.startMantoadBattle === 'function') {
    const battleLayer = document.getElementById('game');
    if (battleLayer && battleLayer.style.display !== 'block') {
      battleLayer.style.display = 'block';
      window.startMantoadBattle();
      playSceneAudio(1000);
    }
    return;
  }

  const gameLayer = document.getElementById('game');
  if (gameLayer && gameLayer.style.display === 'block') return;
  // Go back to the previous page
  if (key === 'b' || key === 'B') {
    currentPageIndex = previousPageIndex;
    bookOpened = false;
    playSceneAudio(currentPageIndex);
    return;
  }

  let consequencesCurrentPage = consequences[currentPageIndex];
  if (!consequencesCurrentPage) {
    return;
  }

  let userInputAsInt = parseInt(key);
  let consequencesIndex = userInputAsInt - 1;

  if (
    Number.isInteger(userInputAsInt) &&
    consequencesIndex >= 0 &&
    consequencesIndex < consequencesCurrentPage.length
  ) {
    previousPageIndex = currentPageIndex;
    currentPageIndex = consequencesCurrentPage[consequencesIndex];
        if (currentPageIndex === cookingPageIndex) {
      setupCookingPot();
    }
    bookOpened = false;
    playSceneAudio(currentPageIndex);
  }
}

// =====================================
// MAGICAL BOOK DRAWING
// =====================================
function drawClosedBook() {
  push();
  rectMode(CENTER);
  imageMode(CENTER);
  noStroke();

  // Soft glow behind the book
  drawingContext.shadowBlur = 25;
  drawingContext.shadowColor = 'rgba(255, 220, 120, 0.85)';
  fill(90, 45, 20);
  rect(bookX, bookY, 105, 135, 9);

  // Cover and spine
  drawingContext.shadowBlur = 0;
  fill(155, 95, 35);
  rect(bookX, bookY, 96, 128, 7);
  fill(95, 45, 20);
  rect(bookX - 42, bookY, 13, 128, 7);

  // Magical symbol
  fill(255, 215, 90);
  textAlign(CENTER, CENTER);
  textSize(42);
  text('✦', bookX + 6, bookY);

  // Hint
  textSize(16);
  fill(255);
  text('Click to open', bookX, bookY + 125);
  pop();
}

function drawOpenBook() {
  push();
  rectMode(CENTER);
  textAlign(CENTER, TOP);
  noStroke();

  // Dim the scene while the book is open
  fill(0, 210);
  rect(width / 2, height / 2, width, height);

  // Open pages
  fill(245, 225, 170);
  rect(width / 2 - 165, height / 2, 310, 420, 12);
  rect(width / 2 + 165, height / 2, 310, 420, 12);

  // Folded center
  fill(220, 195, 140);
  rect(width / 2, height / 2, 24, 420, 8);

  // ADD THIS LINE so text coordinates start from top-left instead of shifting up-left!
  rectMode(CORNER);

  // Recipe text
  fill(70, 45, 25);
  textSize(20);
  textAlign(CENTER, TOP);
  text(
    'TO MAKE A CAKE THAT CAN CURE ALL; GET:\n\n1. Mantis arm\n2. Fairy dust\n3. Lightning\n\n* WARNING:WILL MAKE MAGICAL ATOMIC BOM WHEN DONE WRONG!!! ',
    width / 2 + 20,
    height / 2 - 180,
    290,
    360
  );

  // Close button
  fill(155, 45, 45);
  rect(width - 150, 35, 110, 42, 10);
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(18);
  text('Close', width - 95, 56);
  pop();
}

// =====================================
// COOKING POT MINI-GAME FUNCTIONS (Page 16)
// =====================================
function setupCookingPot() {
  let centerX = width / 2;
  let centerY = height * 0.64;
  pot = { x: centerX + 90, y: centerY + 35, r: 125};

  let shelfX = centerX - 220;
  ingredients = [
    { name: "Mantis Leg", emoji: "🦗", color: "#4e9a51", x: shelfX, y: centerY - 95, startX: shelfX, startY: centerY - 95, r: 32, used: false },
    { name: "Fairy Dust", emoji: "✨", color: "#e879f9", x: shelfX, y: centerY + 5,  startX: shelfX, startY: centerY + 5,  r: 32, used: false },
    { name: "Lightning",  emoji: "⚡", color: "#facc15", x: shelfX, y: centerY + 105, startX: shelfX, startY: centerY + 105, r: 32, used: false }
  ];
  droppedInPot = [];
  cookedDish = null;
  dishDescription = "";
}

function updateCookingPositions() {
  let centerX = width / 2;
  let centerY = height * 0.64;
  pot.x = centerX + 90;
  pot.y = centerY + 35;
  pot.r= 125;

  let shelfX = centerX - 220;
  let offsets = [-95, 5, 105];
  for (let i = 0; i < ingredients.length; i++) {
    ingredients[i].startX = shelfX;
    ingredients[i].startY = centerY + offsets[i];
    if (!ingredients[i].used && ingredients[i] !== draggedItem) {
      ingredients[i].x = ingredients[i].startX;
      ingredients[i].y = ingredients[i].startY;
    }
  }
}

function drawKitchenTable() {
  push();
  rectMode(CORNER);
  let tableY = pot.y + 30;

  // Semi-transparent wooden table so your Page 16 background image still shows behind
  noStroke();
  fill(88, 60, 40, 230);
  rect(0, tableY, width, height - tableY);
  fill(70, 46, 30);
  rect(0, tableY, width, 10);

  // Ingredient shelf on the left
  let shelfX = width / 2 - 220;
  fill(64, 43, 28, 235);
  stroke(45, 30, 18);
  strokeWeight(3);
  rect(shelfX - 90, height * 0.64 - 150, 180, 315, 14);
  pop();
}

function drawCookingPot() {
  push();
  rectMode(CORNER);
  fill(0, 0, 0, 80);
  noStroke();
  ellipse(pot.x, pot.y + 112, pot.r * 2.15, 42);

  noFill();
  stroke(35, 38, 44);
  strokeWeight(11);
  arc(pot.x - pot.r + 5, pot.y + 8, 50, 50, HALF_PI, PI + HALF_PI);
  arc(pot.x + pot.r - 5, pot.y + 8, 50, 50, -HALF_PI, HALF_PI);

  fill(52, 56, 64);
  stroke(28, 30, 35);
  strokeWeight(4);
  arc(pot.x, pot.y, pot.r * 2, pot.r * 2, 0, PI, CHORD);
  rect(pot.x - pot.r, pot.y - 32, pot.r * 2, 36, 8);

  fill(38, 42, 48);
  ellipse(pot.x, pot.y - 32, pot.r * 2, 52);

  let liquidColor = color(85, 155, 195);
  if (cookedDish) liquidColor = color(168, 85, 247);
  else if (droppedInPot.length === 2) liquidColor = color(250, 204, 21);
  else if (droppedInPot.length === 1) liquidColor = color(105, 195, 130);

  fill(liquidColor);
  noStroke();
  ellipse(pot.x, pot.y - 30, pot.r * 1.78, 40);

  if (droppedInPot.length > 0) {
    bubbleTimer += 0.09;
    fill(255, 250, 200, 190);
    for (let i = 0; i < 6; i++) {
      let bx = pot.x - 60 + i * 24;
      let by = pot.y - 32 - abs(sin(bubbleTimer + i * 0.9)) * 26;
      let br = 6 + sin(bubbleTimer * 2 + i) * 3;
      circle(bx, by, br);
    }
  }
  pop();
}

function drawIngredients() {
  for (let item of ingredients) {
    if (!item.used && item !== draggedItem) {
      drawSingleIngredient(item, false);
    }
  }
  if (draggedItem && !draggedItem.used) {
    drawSingleIngredient(draggedItem, true);
  }
}

function drawSingleIngredient(item, isDragging) {
  push();
  let drawR = isDragging ? item.r * 1.15 : item.r;

  fill(0, 0, 0, 70);
  noStroke();
  circle(item.x + 3, item.y + 5, drawR * 2);

  fill(item.color);
  stroke(255, 240, 210);
  strokeWeight(isDragging ? 3.5 : 2);
  circle(item.x, item.y, drawR * 2);

  textAlign(CENTER, CENTER);
  textSize(24);
  text(item.emoji, item.x, item.y + 1);

  fill(245, 235, 220);
  noStroke();
  textSize(12);
  text(item.name, item.x, item.y + drawR + 14);
  pop();
}

function drawCookingUI() {
  push();
  rectMode(CORNER);
  textAlign(CENTER, CENTER);

  // Mini-game prompt above pot (below your original Page 16 story words)
  fill(255, 240, 210);
  textSize(18);
  textStyle(BOLD);
  text("Drag All 3 Ingredients into the Pot", pot.x, pot.y - 165);

  textStyle(NORMAL);
  textSize(14);
  fill(220, 210, 195);
  let insideText = droppedInPot.length > 0 ? "In pot: " + droppedInPot.join(" + ") : "Pot is empty (0/3)";
  text(insideText, pot.x, pot.y - 142);

  // Finished Magical Cake popup
  if (cookedDish) {
    noStroke();
    fill(245, 210, 175);
    rect(pot.x - 38, pot.y - 98, 76, 30, 6);
    fill(255,165,210);
    rect(pot.x - 40, pot.y - 103, 80, 12, 6);
    fill(250, 204, 21);
    rect(pot.x - 3, pot.y - 115, 6, 12, 2);

    fill(255, 235, 130);
    textSize(20);
    textStyle(BOLD);
    text("🎂 " + cookedDish + " ✨", pot.x, pot.y - 125);

    // Cook Again button
    fill(217, 107, 67);
    rect(pot.x - 150, pot.y + 95, 135, 34, 9);
    fill(255);
    textSize(13);
    textStyle(BOLD);
    text("Cook Again (R)", pot.x - 82, pot.y + 112);

    // Continue Story button (same as pressing 1)
    fill(78, 154, 81);
    rect(pot.x + 15, pot.y + 95, 135, 34, 9);
    fill(255);
    text("We Win! [1]", pot.x + 82, pot.y + 112);
  }
  pop();
}

function cookingMousePressed() {
  if (cookedDish) {
    // Cook Again button
    if (mouseX > pot.x - 150 && mouseX < pot.x - 15 && mouseY > pot.y + 95 && mouseY < pot.y + 129) {
      setupCookingPot();
      return;
    }
    // We Win! [1] button -> advances to Page 17
    if (mouseX > pot.x + 15 && mouseX < pot.x + 150 && mouseY > pot.y + 95 && mouseY < pot.y + 129) {
      previousPageIndex = currentPageIndex;
      currentPageIndex = 18;
      playSceneAudio(currentPageIndex);
      return;
    }
    return;
  }

  for (let item of ingredients) {
    if (!item.used && dist(mouseX, mouseY, item.x, item.y) < item.r) {
      draggedItem = item;
      break;
    }
  }
}

function cookingMouseDragged() {
  if (draggedItem) {
    draggedItem.x = mouseX;
    draggedItem.y = mouseY;
  }
}

function cookingMouseReleased() {
  if (!draggedItem) return;

  if (dist(draggedItem.x, draggedItem.y, pot.x, pot.y - 15) < pot.r) {
    draggedItem.used = true;
    droppedInPot.push(draggedItem.name);

    if (droppedInPot.length === 3) {
      cookedDish = "Magical Cake";
      dishDescription = "Crackling with mantis strength, fairy magic, and lightning!";
    }
  } else {
    draggedItem.x = draggedItem.startX;
    draggedItem.y = draggedItem.startY;
  }

  draggedItem = null;
}

function drawWaveformScene() {
  background(0);
    push();
  translate(width / 2, height / 2);
  rectMode(CENTER);

  // Get the waveform and frequency spectrum.
  let wave = fft.waveform();
  let spectrum = fft.analyze();

  // Measure the low frequencies from 20–200 Hz.
  let amp = getEnergy(spectrum, 20, 200);
      // console.log(amp);


  // Shake the image when the low frequencies are strong.
  push();

  if (amp > 5) {
   rotate(radians(random(-1, 1)));
  }

  if (img) {
    image(img, 0, 0, width + 100, height + 100);
  }

  pop();

  // Darken the background slightly.
  fill(20, 120);
  noStroke();
  rect(0, 0, width, height);

  // Draw the waveform around both sides of a circle.
  stroke(255,204,102);
  strokeWeight(3);
  noFill();

  // Draw the waveform twice.

  // t will have two values:
  // first loop:  t = -1
  // second loop: t = 1
  //
  // This allows us to draw one half of the waveform,
  // then mirror it onto the other side of the circle.
  for (let t = -1; t <= 1; t += 2) {

    beginShape();
    // Draw 180 degrees of the circular waveform.
    for (let i = 0; i <= 180; i += 0.5) {

      // Choose a sample from the waveform.
      // i goes from 0–180, but the waveform array
      // may contain hundreds of samples.
      // map() converts our angle into an array position.
      let index = floor(
        map(i, 0, 180, 0, wave.length - 1)
      );

      // Audio amplitude controls the radius.
      // Convert the waveform amplitude into a radius.
      // Quiet/negative waveform values move closer
      // to the centre and positive values move further out.
      let r = map(
        wave[index],
        -1,
        1,
        90,
        350
      );

      // Convert radius and angle into x/y coordinates.
      //
      // t is the important part here:
      //
      // When t = 1:
      // x = r * sin(i)
      // This draws one side of the circle.
      //
      // When t = -1:
      // x = r * sin(i) * -1
      // The x coordinate becomes negative,
      // which mirrors the shape onto the other side.
      //
      // y stays the same, so we are only flipping horizontally.
      let x = r * sin(radians(i)) * t;
      let y = r * cos(radians(i));

      vertex(x, y);
    }

    endShape();
  }


  // Creates a new particle and adds it to the particles array.
  particles.push(new Particle());

  // Update and draw all particles.
  // Start at the last particle
  // Keep going until we reach particle 0
  for (let i = particles.length - 1; i >= 0; i--) {

    // If particles are withing the canvas
    if (!particles[i].edges()) {

      // Strong bass makes particles move faster.
      particles[i].update(amp > 180); // move it
      particles[i].show(); // draw it

    } else {
      // If particles are not withing the canvas
      // Remove particles that leave the screen.
      particles.splice(i, 1);
      
      // splice() removes a particle from the array.
      // If we loop forwards and remove an item, all the particles after it 
      // immediately shift down one index. That can cause us to accidentally 
      // skip a particle.
    }
  }
  pop();
}

// Find the average energy in a frequency range.
// measures the average energy between low Hz and high Hz values
function getEnergy(spectrum, lowHz, highHz) {

  let nyquist = getAudioContext().sampleRate / 2;

  let start = floor(
    map(lowHz, 0, nyquist, 0, spectrum.length)
  );

  let end = floor(
    map(highHz, 0, nyquist, 0, spectrum.length)
  );

  let total = 0;

  for (let i = start; i <= end; i++) {
    total += spectrum[i];
  }

  // Convert the current 0–1 spectrum range to 0–255.
  return total / (end - start + 1);
}


class Particle {

  // So each particle stores three important things:
  // Position — where am I? = this.pos
  // Velocity — how fast and in what direction am I moving? = this.vel
  // Acceleration — how is my velocity changing? = this.acc

  // constructor() runs whenever we create a new Particle.
  constructor() {

    // Start at a random position around the centre.
    // mult(250) moves its starting position 250 pixels out.
    this.pos = p5.Vector.random2D().mult(250);

    // Start with no movement.
    this.vel = createVector(0, 0);

    // Acceleration points away from the centre.
    // This gradually increases the particle's speed.
    this.acc = this.pos.copy().mult(
      random(0.00001, 0.0001)
    );

    // Give each particle a slightly different size.
    this.w = random(3, 5);

    this.color = [
      random(114, 209),
      random(255, 229, 145),
      random(255, 196, 0)
    ];
  }


  update(bassHit) {

    // Add the acceleration vector to the velocity vector.
    // Because this happens every frame, the particle
    // gradually moves faster in its current direction
    this.vel.add(this.acc); // acceleration changes velocity

    
    // Add the velocity to the particle's current position.
    // This is what actually moves the particle on screen.
    this.pos.add(this.vel); // velocity changes position

    // Move farther when the bass is strong.
    // bassHit is a Boolean value:
    // true  = the bass is above our threshold
    // false = the bass is below our threshold
    if (bassHit) {

      // These three extra additions mean that during a
      // bass hit the particle moves much farther during
      // this particular animation frame.
      this.pos.add(this.vel);
      this.pos.add(this.vel);
      this.pos.add(this.vel);
    }
  }


  // Check whether the particle has left the canvas.
  // If so, we remove the partcile with .splice
  edges() {

    return (
      this.pos.x < -width / 2 ||
      this.pos.x > width / 2 ||
      this.pos.y < -height / 2 ||
      this.pos.y > height / 2
    );
  }


  show() {
    noStroke();
    fill(this.color);
    ellipse(this.pos.x, this.pos.y, this.w);
  }
}
// =====================================
// CATCH IT JAY MINI-GAME
// =====================================
function setupCatchGame() {
  fallingObjects = new Set();
  goodObjects = [mpcImg, electribeImg, mpcOneImg];
  catchPoints = 0;
  jay = new Jay();
}

function catchGameMousePressed() {
  if (mouseX > 0 && mouseX < width && mouseY > 0 && mouseY < height) {
    if (!catchGameActive) {
      catchGameActive = true;
      if (catchMusicStart) catchMusicStart.loop();
    }
    let fs = fullscreen();
    fullscreen(!fs);
  }
}

function drawCatchGame() {
  if (!jay) setupCatchGame();

  push();
  imageMode(CENTER);

  // Draw mini-game background without breaking story layout
  if (catchBg && catchBg.width > 0) {
    image(catchBg, width / 2, height / 2, width, height);
  }

  // Spawn falling objects
  if (fallingObjects.size < 100 && random() < 0.04) {
    let i = random(goodObjects);
    if (i && i.width > 0) {
      fallingObjects.add(new FallingObject(random(0, width), 0, i));
      if (catchDropSound) catchDropSound.play();
    }
    if (random() < 0.2 && logoImg && logoImg.width > 0) {
      fallingObjects.add(new FallingObject(random(0, width), 0, logoImg));
    }
  }

  // Update and draw falling objects
  fallingObjects.forEach((o) => {
    o.update();
    o.show();

    if (o.hits(jay)) {
      fallingObjects.delete(o);

      // Flash overlay without wiping canvas state
      noStroke();
      fill(constrain(catchPoints, 0, 255), 15, 63, 140);
      rectMode(CORNER);
      rect(0, 0, width, height);

      if (catchHitSound) catchHitSound.play();
      if (catchSnareSound) catchSnareSound.play();

      catchPoints += o.score;
    } else if (o.y > height + 100) {
      // Clean up off-screen objects so the game stays fast
      fallingObjects.delete(o);
    }
  });

  jay.update();
  jay.show();

  // Draw score & story navigation reminder on top so text stays readable
  fill(0, 160);
  noStroke();
  rectMode(CORNER);
  rect(20, 20, 420, 85, 10);

  fill("white");
  textAlign(LEFT, TOP);
  textSize(28);
  text("Score: " + catchPoints, 35, 30);
  textSize(15);
  text("Click screen to play music/fullscreen • Press [1] to continue story", 35, 68);

  pop();
}

class FallingObject {
  constructor(x, y, img) {
    this.x = x;
    this.y = y;
    this.v = 3;
    this.img = img;
    this.score = 5;

    if (this.img == mpcOneImg) {
      this.w = 80;
    } else if (this.img == electribeImg) {
      this.w = 110;
      if (catchE2Sound) catchE2Sound.play();
    } else if (this.img == mpcImg) {
      this.w = 110;
    } else {
      this.w = 130;
      this.score = -10;
    }

    let aspectRatio = this.img && this.img.height > 0 ? this.img.width / this.img.height : 1;
    this.h = this.w / aspectRatio;
  }

  update() {
    this.y += this.v;
  }

  show() {
    if (this.img && this.img.width > 0) {
      image(this.img, this.x, this.y, this.w, this.h);
    }
  }

  hits(jay) {
    return (
      abs(this.x - jay.x) < (this.w + jay.w) / 2 &&
      abs(this.y - jay.y) < (this.h + jay.h) / 2
    );
  }
}

class Jay {
  constructor() {
    this.h = 180;
    this.w = 180;
    this.x = width / 2;
    this.y = height - this.h / 2 - 20;
  }

  update() {
    this.y = height - this.h / 2 - 20;
    this.x = constrain(mouseX, 33, width - 50);
  }

  show() {
    if (jayImg && jayImg.width > 0) {
      image(jayImg, this.x, this.y, this.w, this.h);
    }
  }
}
