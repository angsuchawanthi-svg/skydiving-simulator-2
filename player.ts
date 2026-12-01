// ============================================================================
// SKYDIVING TRAINING SIMULATOR — MAKECODE ARCADE (TYPESCRIPT)
// ============================================================================

// Sprite Art Assets (16x16 / 32x24 Pixel Art)
const IMG_DIVER = img`
    . . . . . . . . . . . . . . . .
    . . 2 2 . . . . . . . . 2 2 . .
    . . . 8 8 . . . . . . 8 8 . . .
    . . . . 8 8 8 8 8 8 8 8 . . . .
    . . 1 1 8 8 8 8 8 8 8 8 5 5 5 .
    . . . . 8 8 8 8 8 8 8 8 5 1 5 .
    . . . 8 8 . . . . . . 8 8 . . .
    . . 2 2 . . . . . . . . 2 2 . .
`;

const IMG_CANOPY_MAIN = img`
    . . . . . . 8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 . . . . . .
    . . . . 8 8 9 9 9 9 9 9 9 9 9 9 9 9 9 9 9 9 9 9 9 9 8 8 . . . .
    . . 8 8 9 9 9 9 9 9 9 9 9 9 9 9 9 9 9 9 9 9 9 9 9 9 9 9 8 8 . .
    8 8 9 9 9 9 9 9 9 9 9 9 9 9 9 9 9 9 9 9 9 9 9 9 9 9 9 9 9 9 8 8
    8 8 . . 1 . . . . . 1 . . . . . . . . . . 1 . . . . . 1 . . 8 8
    . . . . . 1 . . . . . 1 . . . . . . . . 1 . . . . . 1 . . . . .
    . . . . . . 1 . . . . . 1 . . . . . . 1 . . . . . 1 . . . . . .
    . . . . . . . 1 . . . . . 1 . . . . 1 . . . . . 1 . . . . . . .
    . . . . . . . . 1 . . . . . 1 . . 1 . . . . . 1 . . . . . . . .
    . . . . . . . . . 1 . . . . . 5 5 . . . . . 1 . . . . . . . . .
    . . . . . . . . . . 1 . . . 5 1 1 5 . . . 1 . . . . . . . . . .
    . . . . . . . . . . . 1 . . . 8 8 . . . 1 . . . . . . . . . . .
    . . . . . . . . . . . . 1 . 8 8 8 8 . 1 . . . . . . . . . . . .
    . . . . . . . . . . . . . . 8 8 8 8 . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . 8 . . 8 . . . . . . . . . . . . . .
    . . . . . . . . . . . . . 2 2 . . 2 2 . . . . . . . . . . . . .
`;

const IMG_CANOPY_RESERVE = img`
    . . . . . . 4 4 4 4 4 4 4 4 4 4 4 4 4 4 4 4 4 4 4 4 . . . . . .
    . . . . 4 4 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 4 4 . . . .
    . . 4 4 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 4 4 . .
    4 4 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 4 4
    4 4 . . 1 . . . . . 1 . . . . . . . . . . 1 . . . . . 1 . . 4 4
    . . . . . 1 . . . . . 1 . . . . . . . . 1 . . . . . 1 . . . . .
    . . . . . . 1 . . . . . 1 . . . . . . 1 . . . . . 1 . . . . . .
    . . . . . . . 1 . . . . . 1 . . . . 1 . . . . . 1 . . . . . . .
    . . . . . . . . 1 . . . . . 1 . . 1 . . . . . 1 . . . . . . . .
    . . . . . . . . . 1 . . . . . 5 5 . . . . . 1 . . . . . . . . .
    . . . . . . . . . . 1 . . . 5 1 1 5 . . . 1 . . . . . . . . . .
    . . . . . . . . . . . 1 . . . 8 8 . . . 1 . . . . . . . . . . .
    . . . . . . . . . . . . 1 . 8 8 8 8 . 1 . . . . . . . . . . . .
    . . . . . . . . . . . . . . 8 8 8 8 . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . 8 . . 8 . . . . . . . . . . . . . .
    . . . . . . . . . . . . . 2 2 . . 2 2 . . . . . . . . . . . . .
`;

const IMG_MALFUNCTION = img`
    . . . . . . 2 2 2 . 2 2 2 . . .
    . . . . . 2 2 3 2 2 2 3 2 2 . .
    . . . . . . 2 2 . 2 . 2 2 . . .
    . . . . . . . 1 2 . 2 1 . . . .
    . . . . . . . . 2 1 2 . . . . .
    . . . . . . . . 1 2 1 . . . . .
    . . . . . . . 5 5 . . . . . . .
    . . . . . . 5 1 1 5 . . . . . .
    . . . . . . . 8 8 . . . . . . .
    . . . . . . 8 8 8 8 . . . . . .
    . . . . . . 8 8 8 8 . . . . . .
    . . . . . . 8 . . 8 . . . . . .
    . . . . . 2 2 . . 2 2 . . . . .
`;

const IMG_TARGET = img`
    . . 1 1 1 1 1 1 1 1 1 1 1 1 . .
    . 1 2 2 1 1 1 1 1 1 1 1 2 2 1 .
    1 1 1 2 2 1 1 1 1 1 1 2 2 1 1 1
    1 1 1 1 2 2 2 2 2 2 2 2 1 1 1 1
    1 1 1 2 2 1 1 1 1 1 1 2 2 1 1 1
    . 1 2 2 1 1 1 1 1 1 1 1 2 2 1 .
    . . 1 1 1 1 1 1 1 1 1 1 1 1 . .
`;

const IMG_CLOUD = img`
    . . . . . 1 1 1 1 1 1 . . . . .
    . . . 1 1 1 1 1 1 1 1 1 1 . . .
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 1 .
    1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 1 .
`;

// ============================================================================
// SIMULATION STATE
// ============================================================================

let phase = "FREEFALL"; // "FREEFALL" | "MALFUNCTION" | "CANOPY"
let drillMode = false;

let altitudeFt = 10000;
let descentFps = 175;
let windKts = 6;
let pullAltitude = 0;
let malfStartMs = 0;
let cutawaySec = -1;
let flaring = false;

// ============================================================================
// SCENE & SPRITES SETUP
// ============================================================================

scene.setBackgroundColor(9); // Sky blue

// Green landing zone at the bottom of the screen
const groundSprite = sprites.create(image.create(160, 14), SpriteKind.Food);
groundSprite.image.fill(7);
groundSprite.setPosition(80, 113);

// Red X target pad
const targetSprite = sprites.create(IMG_TARGET, SpriteKind.Food);
targetSprite.setPosition(80, 110);

// Player skydiver sprite
const diver = sprites.create(IMG_DIVER, SpriteKind.Player);
diver.setPosition(35, 22);
diver.setStayInScreen(true);

// Ambient clouds
const clouds: Sprite[] = [];
for (let i = 0; i < 4; i++) {
    const c = sprites.create(IMG_CLOUD, SpriteKind.Projectile);
    c.setPosition(randint(10, 150), randint(25, 85));
    clouds.push(c);
}

// ============================================================================
// START BRIEFING & MODE SELECTION
// ============================================================================
let consent = game.ask("Can we collect your data?",  "A = Yes B = No")
if (controller.A.isPressed()){
    consent === true
} else {
    consent === false
}

game.splash("SKYDIVING SIMULATOR", "A: Deploy/Cutaway | UP: Flare");
drillMode = game.ask("MALFUNCTION DRILL?", "Press A for Drill, B for Normal");

// Randomize wind (-8 to +8 kts) and place diver upwind
windKts = randint(-8, 8);
if (Math.abs(windKts) < 2) {
    windKts = 4;
}
diver.x = 80 - windKts * 5;

// ============================================================================
// CONTROLS (A BUTTON = DEPLOY / CUTAWAY)
// ============================================================================

controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (phase === "FREEFALL") {
        pullAltitude = Math.round(altitudeFt);

        if (drillMode) {
            phase = "MALFUNCTION";
            malfStartMs = game.runtime();
            diver.setImage(IMG_MALFUNCTION);
            music.wawawawaa.play();
            diver.sayText("MALFUNCTION! PRESS A!", 1500, false);
        } else {
            phase = "CANOPY";
            diver.setImage(IMG_CANOPY_MAIN);
            music.baDing.play();
        }
    } else if (phase === "MALFUNCTION") {
        cutawaySec = Math.round((game.runtime() - malfStartMs) / 10) / 100;
        phase = "CANOPY";
        diver.setImage(IMG_CANOPY_RESERVE);
        music.powerUp.play();
        diver.sayText("RESERVE OPEN (" + cutawaySec + "s)", 1200, false);
    }
});

// ============================================================================
// MAIN PHYSICS & HUD LOOP
// ============================================================================

game.onUpdate(function () {
    const dt = 0.033; // ~30 FPS step

    // Horizontal steering (Left / Right) + wind drift
    let steer = 0;
    if (controller.left.isPressed()) steer = -1;
    if (controller.right.isPressed()) steer = 1;

    if (phase === "FREEFALL") {
        descentFps = 175;
        diver.x += (steer * 45 + windKts * 2.5) * dt;

        if (altitudeFt <= 4500 && altitudeFt >= 3500) {
            diver.sayText("PULL [A]!", 100, false);
        }

        // Auto-AAD reserve deployment at 1,000 ft
        if (altitudeFt <= 1000) {
            pullAltitude = 1000;
            phase = "CANOPY";
            diver.setImage(IMG_CANOPY_RESERVE);
            diver.sayText("AAD FIRED!", 1000, false);
        }
    } else if (phase === "MALFUNCTION") {
        descentFps = 95;
        diver.x += windKts * 3 * dt;
    } else if (phase === "CANOPY") {
        // Hold UP to flare below 150 ft
        flaring = controller.up.isPressed() && altitudeFt <= 150;

        if (flaring) {
            descentFps = Math.max(5, descentFps - 90 * dt);
            diver.x += (steer * 12 + windKts * 1.2) * dt;
        } else {
            descentFps = 18;
            diver.x += (steer * 28 + windKts * 2.5) * dt;
        }

        if (altitudeFt <= 80 && !flaring) {
            diver.sayText("FLARE [UP]!", 100, false);
        }
    }

    // Update altitude & vertical screen position (starts descending visually below 3,000 ft)
    altitudeFt = Math.max(0, altitudeFt - descentFps * dt);
    if (altitudeFt < 3000) {
        diver.y = 104 - (altitudeFt / 3000) * 82;
    } else {
        diver.y = 22;
    }

    // Drift background clouds
    for (let c of clouds) {
        c.x += windKts * 1.5 * dt;
        if (c.x > 165) c.x = -5;
        if (c.x < -5) c.x = 165;
    }

    // Update HUD Score (Altitude) & Lives/Countdown (Wind)
    info.setScore(Math.round(altitudeFt));

    // Touchdown & Debrief
    if (altitudeFt <= 0) {
        evaluateJump();
    }
});

// ============================================================================
// DEBRIEF & KPI EVALUATION
// ============================================================================

function evaluateJump(): void {
    const distFromTarget = Math.abs(Math.round(diver.x - targetSprite.x));
    const pullOk = pullAltitude >= 3500 && pullAltitude <= 4500;
    const epOk = cutawaySec < 0 ? true : cutawaySec <= 3.0;
    const accuracyOk = distFromTarget <= 12;
    const flareOk = descentFps <= 10;

    const allPassed = pullOk && epOk && accuracyOk && flareOk;

    let report =
        "Pull: " + pullAltitude + "ft (" + (pullOk ? "OK" : "LATE/EARLY") + ")\n" +
        "Target Err: " + distFromTarget + "px (" + (accuracyOk ? "OK" : "MISS") + ")\n" +
        "Touchdown: " + Math.round(descentFps) + "fps (" + (flareOk ? "SOFT" : "HARD") + ")";

    if (cutawaySec >= 0) {
        report += "\nEP Cutaway: " + cutawaySec + "s (" + (epOk ? "OK" : "SLOW") + ")";
    }

    game.showLongText(report, DialogLayout.Center);
    game.over(allPassed, allPassed ? effects.confetti : effects.dissolve);
}