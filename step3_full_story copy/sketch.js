// STAGE 3 — New: the complete 22-page story, a layout helper, one-step backtracking,
// and scene audio. Arrays, image loading, and numeric choices build on stages 1–2.
// declare our global
// arrays (aka "model")

//testing agaain in the thingy!




let pageTexts = []; // array of texts
let choicesTexts = []; // array of texts
let pageImages = []; // array of images
let consequences = []; // array of lists (aka as arrays)

// declare global var
// to represent current page number (aka "state")

let spritesheet; 
let player1Sprites = [];
let direction1 = 0
let step1 = 0; 
let x1, y1;
let speed = 2; 
let frameDelay = 6;
const spritePages = [1];
const spriteSize = 80;
let pageForegroundImages = [];


let currentPageIndex = 0;


//*below, in constant sprite pages, the numbers represent the pg numbers
//*meaning, that if you add a comma, and another number, it would add where it is



let previousPageIndex = 0;

// MAGICAL BOOK VARIABLES
let bookX = 250;
let bookY = 350;
let bookOpened = false;

// COOKING POT MINI-GAME VARIABLES (Page 16)
let cookingPageIndex = 16;
let pot = { x: 0, y: 0, r: 90 };
let ingredients = [];
let droppedInPot = [];
let draggedItem = null;
let cookedDish = null;
let dishDescription = "";
let bubbleTimer = 0;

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
    './assets/cutout.png',
    () => {},
    () => console.warn('Missing image: ./assets/cutout.png')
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
  consequences[tempI] = [1];

  // page 1
  // Choose go back home (1 → 2)
  tempI = 1;
  pageTexts[tempI] =
    'The story begins with the frog baker living in deep wood is walking back from after work. ';
  choicesTexts[tempI] =
    'If so, press [1];\nTo go back, press [b]';
  safeLoadImage('./assets/sleep.jpg', tempI);
  consequences[tempI] = [2];
  safeLoadImage('./assets/speak.jpg', tempI);

  // page 2
  // Choose keepers (1 → 16), or offer constellations (2 → 3).
  tempI = 2;
  pageTexts[tempI] =
    'You arrived home and suddenly ran into your sister, who is in bed and hurt;you and the sister have a talk about what happened.';
  choicesTexts[tempI] =
    'find a doctor, press [1];\ngo to Attic, press [2];\nTo go back, press [b]';
  safeLoadImage('./assets/frog.1.jpg', tempI);
  consequences[tempI] = [3, 4];

  // page 3
  // Choose constellations (1 → 17), or finish (2 → 21).
  tempI = 3;
  pageTexts[tempI] =
    'You went out to find a doctor. 10 days later you came back with no doctor with you... Your sister became a TREE FOREVER!!!!?';
  choicesTexts[tempI] =
    'Start over, press [1];\nTo go back, press [b]';
  safeLoadImage('./assets/kite_02.jpg', tempI);
  consequences[tempI] = [2];

  // page 4
  // choose Attic (1 → 9), or continue (2 → 5).
  tempI = 4;
  pageTexts[tempI] =
    'You went to the Attic, climbing up and saw a glowing book you open it and it give you a cake recipe where you can save your sister.';
  choicesTexts[tempI] =
    "Start your adventure, press [1];\nscared and went back home, press [2];\nTo go back, press [b]";
  safeLoadImage('./assets/kites_01.jpg', tempI);
  consequences[tempI] = [5,6];

  // page 5
  // Let the kites dream (1 → 6), or continue to ribbons (2 → 7).
  tempI = 5;
  pageTexts[tempI] =
    'You walk up to the mountain and found three path ways, you are thinking which way to go';
  choicesTexts[tempI] =
    "walk left, press [1];\n walk middle, press [2];\nwalk right, press [3];To go back, press [b]";
  safeLoadImage('./assets/kite_02.jpg', tempI);
  consequences[tempI] = [7, 8, 9];

  // page 6
  // Hear the dream (1 → 11), or skip to ribbons (2 → 7).
  tempI = 6;
  pageTexts[tempI] =
    'You went back home and you watched your sister became a tree little by little and you can not do anything for her.';
  choicesTexts[tempI] =
    'Start over, press [1];\nTo go back, press [b]';
  safeLoadImage('./assets/stars_01.jpg', tempI);
  consequences[tempI] = [4];

  // page 7
  // Change ribbon color (1 → 8), or continue (2 → 10).
  tempI = 7;
  pageTexts[tempI] =
    'You walk in and saw a pink big mantis sleeping, you want the arm of the manits so you must have a fight.';
  choicesTexts[tempI] =
    "fight, press [1];\nTo go back, press [b]";
  safeLoadImage('./assets/mantis.jpg', tempI);
  consequences[tempI] = [10];
   // page 7
  // Change ribbon color (1 → 8), or continue (2 → 10).
  tempI = 7;
  pageTexts[tempI] =
    'CONGRATULATIONS, ITEM ACQUIRED';
  choicesTexts[tempI] =
    "fight, press [1];\nTo go back, press [b]";
  safeLoadImage('./assets/mantis.jpg', tempI);
  consequences[tempI] = [10];

  // page 8
  // Change color again (1 → 7), or accept indigo (2 → 10): a deliberate loop.
  tempI = 8;
  pageTexts[tempI] =
    'Now you arrived at the fairy tree house and want to get some fairy dust so you and the fiary had a conversation.';
  choicesTexts[tempI] =
    'Ask again, press [1];\nBeat up Fairy, press [2];\nTo go back, press [b]';
  safeLoadImage('./assets/kites_02.jpg', tempI);
  consequences[tempI] = [11, 12];

  // page 9
  // Simplify the description (1 → 5), or approve and finish (2 → 21).
  tempI = 9;
  pageTexts[tempI] =
    'You walk up and arrive to the highest point of the mountain and a sudden lighting came and you got the lighting, YEAH!! ';
  choicesTexts[tempI] =
    'You got all your ingredients, time to go home, press [1];\nTo go back, press [b]';
  safeLoadImage('./assets/lighthouse_01.jpg', tempI);
  consequences[tempI] = [13];

  // page 10
  // Hear the dream (1 → 11), or move to the discussion (2 → 12).
  tempI = 10;
  pageTexts[tempI] =
    'You fight with the pink big mantis and sucessfully you win the mantis can got the arm, now you are going to the next path.';
  choicesTexts[tempI] =
    'going to other paths, press [1];\nTo go back, press [b]';
  safeLoadImage('./assets/kites_02.jpg', tempI);
  consequences[tempI] = [5];

  // page 11
  // Only one numbered destination: continue (1 → 12).
  tempI = 11;
  pageTexts[tempI] =
    'You asked the fairy again but the fairy refused and fairy killed you and you DIED!!!!';
  choicesTexts[tempI] =
    'game over, start over, press [1];\nTo go back, press [b]';
  safeLoadImage('./assets/kites_03.jpg', tempI);
  consequences[tempI] = [8];

  // page 12
  // Jump to the quay passage (1 → 15), or hear the reaction (2 → 13).
  tempI = 12;
  pageTexts[tempI] =
    "'You started to beat up the fairy and you win and got the fairy dust. '";
  choicesTexts[tempI] =
    'going to the other paths, press [1];\nTo go back, press [b]';
  consequences[tempI] = [5];

  // page 13
  // Both phrases instruct key 1; there is only one destination (1 → 14).
  tempI = 13;
  pageTexts[tempI] =
    "'You got all your materials and started to walk back home but suddenly you saw a big ugly toad standing in front and said thank you for helping and got all those ingredients so i can make a magic bond and the world will be mine.'";
  choicesTexts[tempI] =
    'Fight, press [1];\nif not, press [2];\nTo go back, press [b]';
  consequences[tempI] = [14,15];

  // page 14
  // Again only key 1 advances (1 → 15).
  tempI = 14;
  pageTexts[tempI] =
    "'You now beat up with the toad, you not only need to save your sister but also the world. YOU WON!!!!'";
  choicesTexts[tempI] =
    'Go home, press [1];\nTo go back, press [b]';
  consequences[tempI] = [16];

  // page 15
  // Visit the quay (1 → 16), or finish (2 → 21).
  tempI = 15;
  pageTexts[tempI] =
    "'You got killed and the toad got the ingredients and made the magic bond. The world is doomed. your sister became a tree and died.";
  choicesTexts[tempI] =
    'start over, press [1];\nTo go back, press [b]';
  consequences[tempI] = [13];

  // page 16
  // Reject the keepers (1 → 21), or continue (2 → 18).
  tempI = 16;
  pageTexts[tempI] =
    'You walk back home with all the ingredients and made the magic cake and you save your sister!!!!';
  choicesTexts[tempI] =
    'we win , press [1];\nTo go back, press [b]';
  safeLoadImage('./assets/lighthouse_02.jpg', tempI);
  consequences[tempI] = [17];

  // page 17
  // Reject the watchers (1 → 21), or continue (2 → 18).
  tempI = 17;
  pageTexts[tempI] =
    'THE END!!! (really???? NO there is other mission you will be going.....).';
  choicesTexts[tempI] =
    'THE END, press [1];\nTo go back, press [b]';
  safeLoadImage('./assets/stars_01.jpg', tempI);
  consequences[tempI] = [1];

  // page 18
  // Follow the kites home (1 → 19), or finish (2 → 21).
  tempI = 18;
  pageTexts[tempI] =
    'Noticing the gaze upon them, the bashful kites wheeled shyly and made for the alley’s gentle wind.';
  choicesTexts[tempI] =
    'If you wish to know what they did next, press [1];\nif it’s immaterial, press [2];\nTo go back, press [b]';
  consequences[tempI] = [19, 21];

  // page 19
  // Ask for a sequel (1 → 20), or finish (2 → 21).
  tempI = 19;
  pageTexts[tempI] =
    'They slipped back through the window, wrapped their strings like scarves, and folded themselves to sleep once more.';
  choicesTexts[tempI] =
    'If you wish to know the sequel, press [1];\nif not, press [2];\nTo go back, press [b]';
  safeLoadImage('./assets/kite_01.jpg', tempI);
  consequences[tempI] = [20, 21];

  // page 20
  // Ending: key 1 returns to page 1, not title page 0.
  tempI = 20;
  pageTexts[tempI] = 'There is no sequel. The night is finished. Finished!';
  choicesTexts[tempI] = 'To go back to the start, press [1]';
  consequences[tempI] = [1];

  // page 21
  // Alternative ending: key 1 also returns to page 1.
  tempI = 21;
  pageTexts[tempI] = 'your sister died and became tree forever. Ended!';
  choicesTexts[tempI] = 'To return to the start, press [1]';
  consequences[tempI] = [1];
  assetsLoaded = true;
}


// Styling for the page layout
// Compute margins, text-box sizes, and the page-number position from window dimensions.
// pageTextHeight uses windowWidth, so vertical spacing also depends on window width.
function displayCurrentPage() {

  let leftMargin = 100;
  let topMargin = leftMargin;
  let contentWidth = windowWidth - leftMargin * 2;
  let contentMargin = 50;
  let pageTextHeight = windowWidth * 0.4;
  let choicesTextHeight = 125;
  let choicesTextY = topMargin + pageTextHeight + contentMargin;
  let pageNumX = windowWidth / 2;
  let pageNumY = windowHeight * 0.95;

// Unlike stage 2, this display uses background(image) without the blur filter.
// Pages without an assigned image explicitly clear to black.
  // background image or solid
  background(0);
  if (typeof pageImages[currentPageIndex] !== 'undefined') {
   push();
   imageMode(CORNER);
   //draws the image to the canvas...
   image(pageImages[currentPageIndex], 0, 0, windowWidth, windowHeight);
    pop();
  }

  if (pageForegroundImages[currentPageIndex]) {
    push();
    imageMode(CENTER);
    image(pageForegroundImages[currentPageIndex], width / 2 - 20, height - 670, 870, 200);
  }


// Draw the story with a window-scaled font, then choices at a fixed size of 20,
// and finally the current page index near the bottom as a navigation reference.
  fill(255);
  textAlign(LEFT, TOP);
  textSize(constrain(width / 35, 18, 34));
  text(
    pageTexts[currentPageIndex],
    leftMargin,
    topMargin,
    contentWidth,
    pageTextHeight
  );

  textSize(20);
  text(
    choicesTexts[currentPageIndex],
    leftMargin,
    choicesTextY,
    contentWidth,
    choicesTextHeight
  );

 


 text(currentPageIndex, pageNumX, pageNumY);
 //Meredith: I used a moving sprite code I found online, and tried to modify it here
 //I used a lot of googling to try and integrate it. 

if (spritePages.includes(currentPageIndex)) {
  drawPlayerSprite(); 
 }
}
 
function drawPlayerSprite(){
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

x1 = constrain (x1, spriteSize / 2, width - spriteSize / 1);
//Change the spriteSize (y1) in so u can change the starting point 
//of the frog in terms of the y axis... 
y1 = constrain (y1, spriteSize / .13, height - spriteSize / .1);
return moving;
}







// --------------------------------

/* --- AUDIO ON SCENE LOAD ------------------------- */

// 1) Map each page index → audio file path (replace with your files)
// New audio lookup: object keys match the story indexes, and values point to MP3 files.
// These are browser HTML Audio objects, separate from the image preload mechanism.
const pageAudioSrc = {
  0: './assets/audio/p0_title.mp3',
  1: './assets/audio/p1_intro.mp3',
  2: './assets/audio/p2_lighthouse_prompt.mp3',
  3: './assets/audio/p3_constellations_prompt.mp3',
  4: './assets/audio/p4_kites_sleeping.mp3',
  5: './assets/audio/p5_seldom_dream.mp3',
  6: './assets/audio/p6_dreaming.mp3',
  7: './assets/audio/p7_ribbons.mp3',
  8: './assets/audio/p8_indigo_ribbons.mp3',
  9: './assets/audio/p9_silver_seams.mp3',
  10: './assets/audio/p10_shared_dream.mp3',
  11: './assets/audio/p11_caged_stars.mp3',
  12: './assets/audio/p12_analyze.mp3',
  13: './assets/audio/p13_teasing.mp3',
  14: './assets/audio/p14_since_when.mp3',
  15: './assets/audio/p15_quay.mp3',
  16: './assets/audio/p16_keepers_watch.mp3',
  17: './assets/audio/p17_constellations_watch.mp3',
  18: './assets/audio/p18_noticed_watchers.mp3',
  19: './assets/audio/p19_back_home.mp3',
  20: './assets/audio/p20_no_sequel.mp3',
  21: './assets/audio/p21_ended.mp3',
};

// 2) Create Audio objects (run once in setup)
// The active (later) setup creates one reusable Audio object per listed page.
// Object.keys visits the lookup keys; preload requests buffering and volume sets level.
// No clip is played in setup, so the title page starts silent.
let pageAudio = {};
function setup() {
  createCanvas(windowWidth, windowHeight);
  background(0);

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
  bookX = width * 0.78;
  bookY = height * 0.55;
  updateCookingPositions();
}

function keyPressed() {
  // Stop navigation while the magical book is open
  if (bookOpened === true) {
    return;
  }

  // Reset cooking pot with R on page 16
  if (currentPageIndex === cookingPageIndex && (key === 'r' || key === 'R')) {
    setupCookingPot();
    return;
  }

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

  background(0);
  if (typeof pageImages[currentPageIndex] !== 'undefined') {
    push();
    imageMode(CORNER);
    image(pageImages[currentPageIndex], 0, 0, windowWidth, windowHeight);
    pop();
  }

  if (pageForegroundImages[currentPageIndex]) {
    push();
    imageMode(CENTER);
    image(pageForegroundImages[currentPageIndex], width / 2 - 20, height - 670, 870, 200);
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

  fill(255);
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
  drawingContext.shadowBlur = 30;
  drawingContext.shadowColor = 'rgba(255, 220, 120, 0.85)';
  fill(90, 45, 20);
  rect(bookX, bookY, 130, 170, 10);

  // Cover and spine
  drawingContext.shadowBlur = 0;
  fill(155, 95, 35);
  rect(bookX, bookY, 120, 160, 8);
  fill(95, 45, 20);
  rect(bookX - 52, bookY, 16, 160, 8);

  // Magical symbol
  fill(255, 215, 90);
  textAlign(CENTER, CENTER);
  textSize(52);
  text('✦', bookX + 8, bookY);

  // Hint
  textSize(18);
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
    'MAGICAL CAKE\n\n1. Mantis arm\n2. Fairy dust\n3. Lightning\n\nBring the ingredients\nhome to save your sister.',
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
  pot = { x: centerX + 90, y: centerY + 35, r: 90 };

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
  ellipse(pot.x, pot.y + 78, pot.r * 2.15, 34);

  noFill();
  stroke(35, 38, 44);
  strokeWeight(9);
  arc(pot.x - pot.r + 5, pot.y + 8, 40, 40, HALF_PI, PI + HALF_PI);
  arc(pot.x + pot.r - 5, pot.y + 8, 40, 40, -HALF_PI, HALF_PI);

  fill(52, 56, 64);
  stroke(28, 30, 35);
  strokeWeight(4);
  arc(pot.x, pot.y, pot.r * 2, pot.r * 2, 0, PI, CHORD);
  rect(pot.x - pot.r, pot.y - 24, pot.r * 2, 28, 8);

  fill(38, 42, 48);
  ellipse(pot.x, pot.y - 24, pot.r * 2, 40);

  let liquidColor = color(85, 155, 195);
  if (cookedDish) liquidColor = color(168, 85, 247);
  else if (droppedInPot.length === 2) liquidColor = color(250, 204, 21);
  else if (droppedInPot.length === 1) liquidColor = color(105, 195, 130);

  fill(liquidColor);
  noStroke();
  ellipse(pot.x, pot.y - 22, pot.r * 1.78, 30);

  if (droppedInPot.length > 0) {
    bubbleTimer += 0.09;
    fill(255, 250, 200, 190);
    for (let i = 0; i < 6; i++) {
      let bx = pot.x - 45 + i * 18;
      let by = pot.y - 24 - abs(sin(bubbleTimer + i * 0.9)) * 22;
      let br = 5 + sin(bubbleTimer * 2 + i) * 3;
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
      currentPageIndex = 17;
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