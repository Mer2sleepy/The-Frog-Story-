// STAGE 3 — New: the complete 22-page story, a layout helper, one-step backtracking,
// and scene audio. Arrays, image loading, and numeric choices build on stages 1–2.
// declare our global
// arrays (aka "model")
let pageTexts = []; // array of texts
let choicesTexts = []; // array of texts
let pageImages = []; // array of images
let consequences = []; // array of lists (aka as arrays)

// declare global var
// to represent current page number (aka "state")
let currentPageIndex = 0;

// declare global var
// to store previously displayed page
// Store only the last page left through a numbered choice. This is one saved index,
// not a full history: pressing b repeatedly does not continue walking backward.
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
  pageImages[tempI] = loadImage('./assets/kite_03.jpg');
  consequences[tempI] = [2];

  // page 2
  // Choose keepers (1 → 16), or offer constellations (2 → 3).
  tempI = 2;
  pageTexts[tempI] =
    'You arrived home and suddenly ran into your sister, who is in bed and hurt;you and the sister have a talk about what happened.';
  choicesTexts[tempI] =
    'find a doctor, press [1];\ngo to Attic, press [2];\nTo go back, press [b]';
  pageImages[tempI] = loadImage('./assets/lighthouse_01.jpg');
  consequences[tempI] = [3, 4];

  // page 3
  // Choose constellations (1 → 17), or finish (2 → 21).
  tempI = 3;
  pageTexts[tempI] =
    'You went out to find a doctor. 10 days later you came back with no doctor with you... Your sister became a TREE FOREVER!!!!?';
  choicesTexts[tempI] =
    'Start over, press [1];\nTo go back, press [b]';
  pageImages[tempI] = loadImage('./assets/kite_02.jpg');
  consequences[tempI] = [2];

  // page 4
  // choose Attic (1 → 9), or continue (2 → 5).
  tempI = 4;
  pageTexts[tempI] =
    'You went to the Attic, climbing up and saw a glowing book you open it and it give you a cake recipe where you can save your sister.';
  choicesTexts[tempI] =
    "Start your adventure, press [1];\nscared and went back home, press [2];\nTo go back, press [b]";
  pageImages[tempI] = loadImage('./assets/kites_01.jpg');
  consequences[tempI] = [5,6];

  // page 5
  // Let the kites dream (1 → 6), or continue to ribbons (2 → 7).
  tempI = 5;
  pageTexts[tempI] =
    'You walk up to the mountain and found three path ways, you are thinking which way to go';
  choicesTexts[tempI] =
    "walk left, press [1];\n walk middle, press [2];\nwalk right, press [3];To go back, press [b]";
  pageImages[tempI] = loadImage('./assets/kite_02.jpg');
  consequences[tempI] = [7, 8, 9];

  // page 6
  // Hear the dream (1 → 11), or skip to ribbons (2 → 7).
  tempI = 6;
  pageTexts[tempI] =
    'You went back home and you wathced your sister became a tree little by little and you can not do anything for her.';
  choicesTexts[tempI] =
    'Start over, press [1];\nTo go back, press [b]';
  pageImages[tempI] = loadImage('./assets/stars_01.jpg');
  consequences[tempI] = [4];

  // page 7
  // Change ribbon color (1 → 8), or continue (2 → 10).
  tempI = 7;
  pageTexts[tempI] =
    'You walk in and saw a pink big mantis sleeping, you want the arm of the manits so you must have a fight.';
  choicesTexts[tempI] =
    "fight, press [1];\nTo go back, press [b]";
  pageImages[tempI] = loadImage('./assets/stars_02.jpg');
  consequences[tempI] = [10];

  // page 8
  // Change color again (1 → 7), or accept indigo (2 → 10): a deliberate loop.
  tempI = 8;
  pageTexts[tempI] =
    'Now you arrived at the fairy tree house and want to get some fairy dust so you and the fiary had a conversation.';
  choicesTexts[tempI] =
    'Ask again, press [1];\nBeat up Fairy, press [2];\nTo go back, press [b]';
  pageImages[tempI] = loadImage('./assets/kites_02.jpg');
  consequences[tempI] = [11, 12];

  // page 9
  // Simplify the description (1 → 5), or approve and finish (2 → 21).
  tempI = 9;
  pageTexts[tempI] =
    'You walk up and arrive to the highest point of the mountain and a sudden lighting came and you got the lighting, YEAH!! ';
  choicesTexts[tempI] =
    'You got all your ingredients, time to go home, press [1];\nTo go back, press [b]';
  pageImages[tempI] = loadImage('./assets/lighthouse_01.jpg');
  consequences[tempI] = [13];

  // page 10
  // Hear the dream (1 → 11), or move to the discussion (2 → 12).
  tempI = 10;
  pageTexts[tempI] =
    'You fight with the pink big mantis and sucessfully you win the mantis can got the arm, now you are going to the next path.';
  choicesTexts[tempI] =
    'going to other paths, press [1];\nTo go back, press [b]';
  pageImages[tempI] = loadImage('./assets/kites_02.jpg');
  consequences[tempI] = [5];

  // page 11
  // Only one numbered destination: continue (1 → 12).
  tempI = 11;
  pageTexts[tempI] =
    'You asked the fairy again but the fairy refused and fairy killed you and you DIED!!!!';
  choicesTexts[tempI] =
    'game over, start over, press [1];\nTo go back, press [b]';
  pageImages[tempI] = loadImage('./assets/kites_03.jpg');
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
  pageImages[tempI] = loadImage('./assets/lighthouse_02.jpg');
  consequences[tempI] = [17];

  // page 17
  // Reject the watchers (1 → 21), or continue (2 → 18).
  tempI = 17;
  pageTexts[tempI] =
    'THE END!!! (really???? NO there is other mission you will be going.....).';
  choicesTexts[tempI] =
    'THE END, press [1];\nTo go back, press [b]';
  pageImages[tempI] = loadImage('./assets/stars_01.jpg');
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
  pageImages[tempI] = loadImage('./assets/kite_01.jpg');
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
}

// =====================================
// DRAW CLOSED BOOK
// =====================================
function drawClosedBook() {
  push();
  rectMode(CENTER);

  stroke(235, 190, 90);
  strokeWeight(4);
  fill(95, 45, 135);
  rect(bookX, bookY, 105, 160, 12);

  noStroke();
  fill(255, 220, 110);
  textAlign(CENTER, CENTER);
  textSize(38);
  text("✦", bookX, bookY - 25);

  textSize(10);
  text("MAGIC BOOK", bookX, bookY + 20);

  fill(255);
  textSize(11);
  text("Click the book to open it!", bookX, bookY + 105);
  pop();
}

// =====================================
// DRAW OPEN BOOK
// =====================================
function drawOpenBook() {
  push();
  rectMode(CENTER);

  stroke(100, 65, 35);
  strokeWeight(3);
  fill(255, 244, 210);
  rect(width / 2, height / 2, 570, 370, 12);

  noStroke();
  fill(85, 45, 110);
  textAlign(CENTER, CENTER);
  textSize(25);
  text("THE MAGICAL CAKE", width / 2, height / 2 - 135);

  textAlign(LEFT, TOP);
  fill(65, 45, 35);
  textSize(20);
  text(
    "1. Bottle of Lightning\n\n" +
    "2. Bottle of Fairy Dust\n\n" +
    "3. Mantis Arm",
    width / 2 - 110,
    height / 2 - 55
  );

  // Close button
  rectMode(CORNER);
  fill(110, 55, 140);
  rect(width - 150, 35, 110, 42, 8);

  fill(255);
  textAlign(CENTER, CENTER);
  textSize(16);
  text("CLOSE", width - 95, 56);
  pop();
}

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
  if (typeof pageImages[currentPageIndex] === 'undefined') {
    background(0);
  } else {
    background(pageImages[currentPageIndex]);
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

  // build audio objects
  Object.keys(pageAudioSrc).forEach(k => {
    const a = new Audio(pageAudioSrc[k]);
    a.preload = 'auto';
    a.volume = 0.9; // adjust as needed
    pageAudio[k] = a;
  });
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
