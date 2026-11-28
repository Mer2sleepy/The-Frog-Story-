
import { debugMode } from "./debugMode.js";

import { makeBattle } from "./battle.js";

new p5((p) => {
  let font;
  let battleStarted = false;
  let resultSent = false;
  const battle = makeBattle(p);

  window.startMantoadBattle = () => {
    if (battleStarted) return;
    battleStarted = true;
    battle.setup();
  };

  p.preload = () => {
    font = p.loadFont("./assets/power-clear.ttf");
    battle.load();
  };

  p.setup = () => {
    const canvasEl = p.createCanvas(512, 384);
    canvasEl.parent("game");
    // make canvas sharper temporarly
    p.pixelDensity(3);
    canvasEl.canvas.style = "";

    p.textFont(font);
    p.noSmooth(); // for pixels to not become blurry

  };

  //used copilot because battle was starting/battle was not showing picture, even when you clicked around..
  //and used it a bit when things were not appearing 

  p.draw = () => {
    if (!battleStarted) return;
    battle.update();
    battle.draw();
    debugMode.drawFpsCounter(p);

    if (!resultSent && battle.currentState === "winner-declared") {
      resultSent = true;
      window.finishMantoadBattle = (won) => {
        document.getElementById("game").style.display = "none";
        previousPageIndex = 7;
        currentPageIndex = won ? 10 : 6;
        bookOpened = false;
        playSceneAudio(currentPageIndex);
      };      window.finishMantoadBattle(battle.npcPokemon.isFainted);

    }
  };

  p.keyPressed = (keyEvent) => {
    if (keyEvent.key === "Shift") {
      debugMode.toggle();
    }

    if (battleStarted) battle.onKeyPressed(keyEvent);
  

  };
});
