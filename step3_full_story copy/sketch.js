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
    'Now you arrived at the fairy tree house.';
  choicesTexts[tempI] =
    'knock on the door, press [1];\n just walk in, press 2 [2];\nTo go back, press [b]';
  safeLoadImage('./assets/kites_02.jpg', tempI);
  consequences[tempI] = [11, 12];
  
    // page 8
  // Change color again (1 → 7), or accept indigo (2 → 10): a deliberate loop.
  tempI = 9;
  pageTexts[tempI] =
    'You'd like to gather some fairy dust so you have a conversation with the fairy.';
  choicesTexts[tempI] =
    'Ask again, press [1];\nBeat up Fairy, press [2];\nTo go back, press [b]';
  safeLoadImage('./assets/kites_02.jpg', tempI);
  consequences[tempI] = [11, 12];


  // page 9
  // Simplify the description (1 → 5), or approve and finish (2 → 21).
  tempI = 10;
  pageTexts[tempI] =
    'You walk up and arrive to the highest point of the mountain and a sudden lighting came and you got the lighting, YEAH!! ';
  choicesTexts[tempI] =
    'You got all your ingredients, time to go home, press [1];\nTo go back, press [b]';
  safeLoadImage('./assets/lighthouse_01.jpg', tempI);
  consequences[tempI] = [13];

  // page 10
  // Hear the dream (1 → 11), or move to the discussion (2 → 12).
  tempI = 11;
  pageTexts[tempI] =
    'You fight with the pink big mantis and sucessfully you win the mantis can got the arm, now you are going to the next path.';
  choicesTexts[tempI] =
    'going to other paths, press [1];\nTo go back, press [b]';
  safeLoadImage('./assets/kites_02.jpg', tempI);
  consequences[tempI] = [5];

  // page 11
  // Only one numbered destination: continue (1 → 12).
  tempI = 12;
  pageTexts[tempI] =
    'You asked the fairy again but the fairy refused and fairy killed you and you DIED!!!!';
  choicesTexts[tempI] =
    'game over, start over, press [1];\nTo go back, press [b]';
  safeLoadImage('./assets/kites_03.jpg', tempI);
  consequences[tempI] = [8];

  // page 12
  // Jump to the quay passage (1 → 15), or hear the reaction (2 → 13).
  tempI = 13;
  pageTexts[tempI] =
    "'You started to beat up the fairy and you win and got the fairy dust. '";
  choicesTexts[tempI] =
    'going to the other paths, press [1];\nTo go back, press [b]';
  consequences[tempI] = [5];

  // page 13
  // Both phrases instruct key 1; there is only one destination (1 → 14).
  tempI = 14;
  pageTexts[tempI] =
    "'You got all your materials and started to walk back home but suddenly you saw a big ugly toad standing in front and said thank you for helping and got all those ingredients so i can make a magic bond and the world will be mine.'";
  choicesTexts[tempI] =
    'Fight, press [1];\nif not, press [2];\nTo go back, press [b]';
  consequences[tempI] = [14,15];

  // page 14
  // Again only key 1 advances (1 → 15).
  tempI = 15;
  pageTexts[tempI] =
    "'You now beat up with the toad, you not only need to save your sister but also the world. YOU WON!!!!'";
  choicesTexts[tempI] =
    'Go home, press [1];\nTo go back, press [b]';
  consequences[tempI] = [16];

  // page 15
  // Visit the quay (1 → 16), or finish (2 → 21).
  tempI = 16;
  pageTexts[tempI] =
    "'You got killed and the toad got the ingredients and made the magic bond. The world is doomed. your sister became a tree and died.";
  choicesTexts[tempI] =
    'start over, press [1];\nTo go back, press [b]';
  consequences[tempI] = [13];

  // page 16
  // Reject the keepers (1 → 21), or continue (2 → 18).
  tempI = 17;
  pageTexts[tempI] =
    'You walk back home with all the ingredients and made the magic cake and you save your sister!!!!';
  choicesTexts[tempI] =
    'we win , press [1];\nTo go back, press [b]';
  safeLoadImage('./assets/lighthouse_02.jpg', tempI);
  consequences[tempI] = [17];

  // page 17
  // Reject the watchers (1 → 21), or continue (2 → 18).
  tempI = 18;
  pageTexts[tempI] =
    'THE END!!! (really???? NO there is other mission you will be going.....).';
  choicesTexts[tempI] =
    'THE END, press [1];\nTo go back, press [b]';
  safeLoadImage('./assets/stars_01.jpg', tempI);
  consequences[tempI] = [1];

  // page 18
  // Follow the kites home (1 → 19), or finish (2 → 21).
  tempI = 19;
  pageTexts[tempI] =
    'Noticing the gaze upon them, the bashful kites wheeled shyly and made for the alley’s gentle wind.';
  choicesTexts[tempI] =
    'If you wish to know what they did next, press [1];\nif it’s immaterial, press [2];\nTo go back, press [b]';
  consequences[tempI] = [19, 21];

  // page 19
  // Ask for a sequel (1 → 20), or finish (2 → 21).
  tempI = 20;
  pageTexts[tempI] =
    'They slipped back through the window, wrapped their strings like scarves, and folded themselves to sleep once more.';
  choicesTexts[tempI] =
    'If you wish to know the sequel, press [1];\nif not, press [2];\nTo go back, press [b]';
  safeLoadImage('./assets/kite_01.jpg', tempI);
  consequences[tempI] = [20, 21];

  // page 20
  // Ending: key 1 returns to page 1, not title page 0.
  tempI = 21;
  pageTexts[tempI] = 'There is no sequel. The night is finished. Finished!';
  choicesTexts[tempI] = 'To go back to the start, press [1]';
  consequences[tempI] = [1];

  // page 21
  // Alternative ending: key 1 also returns to page 1.
  tempI = 22;
  pageTexts[tempI] = 'your sister died and became tree forever. Ended!';
  choicesTexts[tempI] = 'To return to the start, press [1]';
  consequences[tempI] = [1];
  assetsLoaded = true;
}

// This first setup is superseded by the later setup declaration in this same file.
// JavaScript uses the later definition, which also creates the audio objects.
function setup() {
  createCanvas(windowWidth, windowHeight);
  background(0);
}

// Delegate rendering to displayCurrentPage so the frame loop stays separate from layout.
function draw() {
  displayCurrentPage();

  // Show the magical book only on attic page (page 4)
  if (currentPageIndex === 4) {
    if (bookOpened === false) {
      drawClosedBook();
    } else {
      drawOpenBook();
    }
  }
}

// =====================================
// MOUSE PRESSED — MAGICAL BOOK
// =====================================
function mousePressed() {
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
  }
}

// Keep canvas and book position aligned if window size changes
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  bookX = width * 0.78;
  bookY = height * 0.55;
}

function windowResized(){
  resizeCanvas(windowWidth, windowHeight);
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
function mousePressed() {
  if (currentPageIndex === 5) {

let scene = "choice"; // Tracks the current state: "choice", "walking", or "next_scene"
let charX = 100;      // Character's horizontal starting position
let charY = 280;      // Character's vertical position
let chosenPath = "";  // Stores which path the player picked

function setup() {
  createCanvas(600, 400);
  textAlign(CENTER, CENTER);
}

function draw() {
  background(220);

  // Draw the ground
  fill(100, 200, 100);
  noStroke();
  rect(0, 310, width, 90);

  // 1. STATE: MAKING A CHOICE
  if (scene === "choice") {
    drawCharacter(charX, charY, false); // Standing still

    // Story text
    fill(0);
    textSize(20);
    textFont ('Fantasy',24)
    text("You reach a fork in the road. Which way do you go?", width / 2, 80);

    // Draw Choice Buttons
    drawButton(100, 160, 160, 50, "Go to the Fairy Tree");
    drawButton(300, 160, 160, 50, "Go to the Mantis");
     drawButton(510, 160, 160, 50, "Go to the Mountain");
  } 
  
  // 2. STATE: WALKING RIGHT
  else if (scene === "walking") {
    fill(0);
    textSize(18);
    text("Heading toward the " + chosenPath + "...", width / 2, 80);

    // Move the character to the right
    charX += 3; 
    
    // Draw the character with a walking animation
    drawCharacter(charX, charY, true);

    // Check if the character walked completely off the right side of the screen
    if (charX > width + 30) {
      scene = "next_scene"; // Switch to the next scene
      charX = -30;          // Reset character to the left edge for the new scene
    }
  } 
  
  // 3. STATE: THE NEW SCENE
  else if (scene === "next_scene") {
    // Change background color based on the choice made earlier
    if (chosenPath === "Fairy Tree") {
      background(237, 205, 62); // Forest green
    }     if (chosenPath === "Mantis") {
      background(255, 186, 206);  // Castle slate gray
    }    if (chosenPath === "Mountain") {
      background(255, 186, 206);  // Castle slate gray
    }

    // Draw the ground again over the new background
    fill(80, 160, 80);
    rect(0, 310, width, 90);

    // Have the character walk onto the new screen and stop at x = 150
    if (charX < 150) {
      charX += 3;
      drawCharacter(charX, charY, true);
    } else {
      drawCharacter(charX, charY, false);
      
      // Show the new story text
      fill(255);
      textSize(24);
      text("Welcome to the " + chosenPath + "!", width / 2, 120);
      
      // Reset button to try again
      drawButton(width / 2, 200, 140, 40, "Play Again");
    }
  }
}

// Helper function to draw the character with simple walking legs
function drawCharacter(x, y, isWalking) {
  push();
  translate(x, y);

  // Body
  fill(81, 176, 91);
  rect(-15, -20, 30, 40, 5);

  // Head
  fill(128, 237, 139);
  circle(0, -35, 25);

  // Legs (animated if walking)
  stroke(81, 176, 91);
  strokeWeight(4);
  if (isWalking) {
    // sin() creates a smooth back-and-forth swinging motion
    let swing = sin(frameCount * 0.25) * 12; 
    line(-5, 20, -5 + swing, 35);
    line(5, 20, 5 - swing, 35);
  } else {
    // Standing still
    line(-5, 20, -5, 35);
    line(5, 20, 5, 35);
  }
  pop();
}

// Helper function to draw clickable buttons
function drawButton(x, y, w, h, label) {
  rectMode(CENTER);
  fill(255);
  stroke(0);
  strokeWeight(2);
  rect(x, y, w, h, 8);

  fill(0);
  noStroke();
  textSize(16);
  text(label, x, y);
  rectMode(CORNER); // Reset rectMode back to default
}

// Handle mouse clicks for choices
function mousePressed() {
  if (scene === "choice") {
    // Check if "Go to the Forest" button was clicked
    if (mouseX > 120 && mouseX < 280 && mouseY > 135 && mouseY < 185) {
      chosenPath = "Fairy Tree";
      scene = "walking";
    }
    // Check if "Go to the Castle" button was clicked
    if (mouseX > 290 && mouseX < 380 && mouseY > 135 && mouseY < 185) {
      chosenPath = "Mantis";
      scene = "walking";
    }
         if (mouseX > 520 && mouseX < 600 && mouseY > 135 && mouseY < 185) {
      chosenPath = "Mountain";
      scene = "walking";
    }
  } 
  // Check if "Play Again" button was clicked
  else if (scene === "next_scene" && charX >= 150) {
    if (mouseX > width / 2 - 70 && mouseX < width / 2 + 70 && mouseY > 180 && mouseY < 220) {
      charX = 100;
      scene = "choice";
    }

    Waveform for fairy tree////
    function mousePressed() {
  if (currentPageIndex === 8) {
    let song;
let fft;
let particles = [];
let img;

function setup() {
  createCanvas(windowWidth, windowHeight);

  angleMode(DEGREES);
  imageMode(CENTER);
  rectMode(CENTER);

  // FFT analyses the audio signal.
  fft = new p5.FFT(512);

  // Load the audio and connect it to the FFT.
  loadSound("./audio/whimsical-morning-cinematic-string-cue-ra-music-1-1-00-10.mp3").then((loadedSound) => {
    song = loadedSound;
    song.connect(fft);
    console.log("audio loaded");
  });

  // Load the background image.
  loadImage(
"Untitled951_20261127204226.PNG",
    (loadedImage) => {
      img = loadedImage;
      img.filter(BLUR, 1);
    }
  );
}

function draw() {
  background(0);
  translate(width / 2, height / 2);

  // Get the waveform and frequency spectrum.
  let wave = fft.waveform();
  let spectrum = fft.analyze();

  // Measure the low frequencies from 20–200 Hz.
  let amp = getEnergy(spectrum, 20, 200);
      // console.log(amp);


  // Shake the image when the low frequencies are strong.
  push();

  if (amp > 5) {
    rotate(random(-1, 1));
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
      let x = r * sin(i) * t;
      let y = r * cos(i);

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
}


// Click to play or pause.
function mousePressed() {

  if (!song) return;

  if (song.isPlaying()) {
    song.pause();
  } else {
    song.play();
  }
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
  return (total / (end - start + 1)) * 255;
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


function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
  }
}
