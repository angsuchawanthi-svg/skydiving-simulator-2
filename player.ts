// ============================================================================
// SKYDIVING TRAINING SIMULATOR — MAKECODE ARCADE (10/10 RATING)
// ============================================================================

// 1. Freefall Skydiver
const IMG_DIVER_ARCH = img`
    . . . . . . . . . . . . . . . . . . . .
    . . 2 2 2 . . . . . . . . . . 2 2 2 . .
    . . . 8 8 8 . . . . . . . . 8 8 8 . . .
    . . . . 8 6 8 8 4 4 4 8 8 6 8 . . . . .
    . . 1 1 8 6 6 8 4 e 4 8 6 6 8 5 5 5 . .
    . . 1 1 8 6 6 8 4 4 4 8 6 6 8 5 9 9 5 .
    . . . . 8 6 8 8 8 8 8 8 8 6 8 5 5 5 . .
    . . . 8 8 8 . . . . . . . . 8 8 8 . . .
    . . 2 2 2 . . . . . . . . . . 2 2 2 . .
    . . . . . . . . . . . . . . . . . . . .
`;

// 2. Ram-Air Main Canopy
const IMG_CANOPY_MAIN = img`
    . . . . . . 8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 . . . . . .
    . . . 8 8 6 6 9 9 6 6 9 9 6 6 9 9 6 6 9 9 6 6 9 9 6 6 8 8 . . .
    . 8 8 6 9 9 1 9 6 9 9 1 9 6 9 9 1 9 6 9 9 1 9 6 9 9 1 9 6 8 8 .
    8 6 9 9 1 1 9 6 9 9 1 1 9 6 9 9 1 1 9 6 9 9 1 1 9 6 9 9 1 9 6 8
    8 8 6 6 9 9 6 8 8 6 6 9 9 6 8 8 6 6 9 9 6 8 8 6 6 9 9 6 8 8 6 8
    . 8 8 . . 1 . . . . . 1 . . . . . . . . . . 1 . . . . . 1 . 8 .
    . . . . . . 1 . . . . . 1 . . . . . . . . 1 . . . . . 1 . . . .
    . . . . . . . 1 . . . . . 1 . . . . . . 1 . . . . . 1 . . . . .
    . . . . . . . . 1 . . . . . 1 . . . . 1 . . . . . 1 . . . . . .
    . . . . . . . . . 1 . . . . . 1 . . 1 . . . . . 1 . . . . . . .
    . . . . . . . . . . 1 . . . . 5 5 5 . . . . . 1 . . . . . . . .
    . . . . . . . . . . . 1 . . . 5 9 5 . . . . 1 . . . . . . . . .
    . . . . . . . . . . . . 1 . 8 6 8 6 8 . . 1 . . . . . . . . . .
    . . . . . . . . . . . . . . 8 6 8 6 8 . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . 8 . 8 . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . 8 8 . 8 8 . . . . . . . . . . . . .
    . . . . . . . . . . . . . 2 2 . . . 2 2 . . . . . . . . . . . .
`;

// 3. Flared Main Canopy
const IMG_CANOPY_FLARE = img`
    . . . . . . . 8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 . . . . . . .
    . . . . 8 8 6 6 9 9 6 6 9 9 6 6 9 9 6 6 9 9 6 6 9 6 8 8 . . . .
    . . 8 8 6 9 9 1 9 6 9 9 1 9 6 9 9 1 9 6 9 9 1 9 6 9 9 6 8 8 . .
    . 8 6 9 9 1 1 9 6 9 9 1 1 9 6 9 9 1 1 9 6 9 9 1 1 9 6 9 9 6 8 .
    8 8 6 6 9 9 6 8 8 6 6 9 9 6 8 8 6 6 9 9 6 8 8 6 6 9 9 6 8 8 6 8
    8 8 . . . 1 . . . . . 1 . . . . . . . . . . 1 . . . . . 1 . 8 8
    . . . . . . 1 . . . . . 1 . . . . . . . . 1 . . . . . 1 . . . .
    . . . . . . . 1 . . . . . 1 . . . . . . 1 . . . . . 1 . . . . .
    . . . . . . . . 1 . . . . . 1 . . . . 1 . . . . . 1 . . . . . .
    . . . . . . . . . 1 . . . . 5 5 5 . . . . . . . 1 . . . . . . .
    . . . . . . . . . . 1 . 8 8 5 9 5 8 8 . . . . 1 . . . . . . . .
    . . . . . . . . . . . 8 . . 8 6 8 . . 8 . . 1 . . . . . . . . .
    . . . . . . . . . . . . . . 8 6 8 . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . 8 8 . 8 8 . . . . . . . . . . . . . .
    . . . . . . . . . . . . 8 8 . . . 8 8 . . . . . . . . . . . . .
    . . . . . . . . . . . 2 2 . . . . . 2 2 . . . . . . . . . . . .
    . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
`;

// 4. Reserve Canopy
const IMG_CANOPY_RESERVE = img`
    . . . . . . 4 4 4 4 4 4 4 4 4 4 4 4 4 4 4 4 4 4 4 4 . . . . . .
    . . . 4 4 2 2 5 5 2 2 5 5 2 2 5 5 2 2 5 5 2 2 5 5 2 2 4 4 . . .
    . 4 4 2 5 5 1 5 2 5 5 1 5 2 5 5 1 5 2 5 5 1 5 2 5 5 1 5 2 4 4 .
    4 2 5 5 1 1 5 2 5 5 1 1 5 2 5 5 1 1 5 2 5 5 1 1 5 2 5 5 1 5 2 4
    4 4 2 2 5 5 2 4 4 2 2 5 5 2 4 4 2 2 5 5 2 4 4 2 2 5 5 2 4 4 2 4
    . 4 4 . . 1 . . . . . 1 . . . . . . . . . . 1 . . . . . 1 . 4 .
    . . . . . . 1 . . . . . 1 . . . . . . . . 1 . . . . . 1 . . . .
    . . . . . . . 1 . . . . . 1 . . . . . . 1 . . . . . 1 . . . . .
    . . . . . . . . 1 . . . . . 1 . . . . 1 . . . . . 1 . . . . . .
    . . . . . . . . . 1 . . . . . 1 . . 1 . . . . . 1 . . . . . . .
    . . . . . . . . . . 1 . . . . 5 5 5 . . . . . 1 . . . . . . . .
    . . . . . . . . . . . 1 . . . 5 9 5 . . . . 1 . . . . . . . . .
    . . . . . . . . . . . . 1 . 8 6 8 6 8 . . 1 . . . . . . . . . .
    . . . . . . . . . . . . . . 8 6 8 6 8 . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . 8 . 8 . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . 8 8 . 8 8 . . . . . . . . . . . . .
    . . . . . . . . . . . . . 2 2 . . . 2 2 . . . . . . . . . . . .
`;

// 5. Malfunction Sprite
const IMG_MALFUNCTION = img`
    . . . . . 2 2 2 . . 2 2 2 . . . .
    . . . . 2 3 2 3 2 2 3 2 3 2 . . .
    . . . . 2 2 2 2 . . 2 2 2 2 . . .
    . . . . . 2 2 . 2 2 . 2 2 . . . .
    . . . . . . 1 2 . . 2 1 . . . . .
    . . . . . . . 1 2 2 1 . . . . . .
    . . . . . . . . 2 1 . . . . . . .
    . . . . . . . 1 2 2 1 . . . . . .
    . . . . . . . 5 5 5 . . . . . . .
    . . . . . . . 5 9 5 . . . . . . .
    . . . . . . 8 6 8 6 8 . . . . . .
    . . . . . . 8 6 8 6 8 . . . . . .
    . . . . . . . 8 . 8 . . . . . . .
    . . . . . . 8 8 . 8 8 . . . . . .
    . . . . . 2 2 . . . 2 2 . . . . .
`;

// 6. Dropzone Target Pad
const IMG_TARGET = img`
    . . . . 1 1 1 1 1 1 1 1 1 1 1 1 . . . .
    . . 1 1 1 2 2 2 1 1 1 1 2 2 2 1 1 1 . .
    . 1 1 1 1 1 2 2 2 1 1 2 2 2 1 1 1 1 1 .
    1 1 1 1 1 1 1 2 2 2 2 2 2 1 1 1 1 1 1 1
    1 1 1 1 1 1 1 2 2 2 2 2 2 1 1 1 1 1 1 1
    . 1 1 1 1 1 2 2 2 1 1 2 2 2 1 1 1 1 1 .
    . . 1 1 1 2 2 2 1 1 1 1 2 2 2 1 1 1 . .
    . . . . 1 1 1 1 1 1 1 1 1 1 1 1 . . . .
`;

// 7. Windsock Sprites
const IMG_WINDSOCK_RIGHT = img`
    . 1 1 . . . . . . . . . . .
    1 1 4 4 1 1 4 4 . . . . . .
    1 1 4 4 1 1 4 4 1 1 4 4 . .
    1 1 4 4 1 1 4 4 1 1 4 4 . .
    1 1 4 4 1 1 4 4 . . . . . .
    1 1 . . . . . . . . . . . .
    1 1 . . . . . . . . . . . .
    1 1 . . . . . . . . . . . .
    1 1 . . . . . . . . . . . .
    1 1 . . . . . . . . . . . .
    b b . . . . . . . . . . . .
`;

const IMG_WINDSOCK_LEFT = img`
    . . . . . . . . . . . . 1 1 .
    . . . . . . 4 4 1 1 4 4 1 1 1
    . . 4 4 1 1 4 4 1 1 4 4 1 1 1
    . . 4 4 1 1 4 4 1 1 4 4 1 1 1
    . . . . . . 4 4 1 1 4 4 1 1 1
    . . . . . . . . . . . . 1 1 1
    . . . . . . . . . . . . 1 1 1
    . . . . . . . . . . . . 1 1 1
    . . . . . . . . . . . . 1 1 1
    . . . . . . . . . . . . 1 1 1
    . . . . . . . . . . . . b b .
`;

// 8. Clouds & Direction Arrows
const IMG_CLOUD = img`
    . . . . . . . 1 1 1 1 1 . . . . . . . .
    . . . . . 1 1 1 1 1 1 1 1 1 . . . . . .
    . . . 1 1 1 1 1 1 1 1 1 1 1 1 1 . . . .
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 . .
    1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1
    9 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 9
    . 9 9 9 9 9 9 9 9 9 9 9 9 9 9 9 9 9 9 .
`;

const IMG_POINTER_LEFT = img`
    . . . 2 2 .
    . . 2 5 2 .
    . 2 5 5 2 .
    2 5 5 5 2 .
    . 2 5 5 2 .
    . . 2 5 2 .
    . . . 2 2 .
`;

const IMG_POINTER_RIGHT = img`
    . 2 2 . . .
    . 2 5 2 . .
    . 2 5 5 2 .
    . 2 5 5 5 2
    . 2 5 5 2 .
    . 2 5 2 . .
    . 2 2 . . .
`;

const IMG_POINTER_DOWN = img`
    7 7 7 7 7 7 7
    7 5 5 5 5 5 7
    . 7 5 5 5 7 .
    . . 7 5 7 . .
    . . . 7 . . .
`;

// ============================================================================
// COMPACT HARDWARE WORLD (320 x 640 PX — LOW RAM & HIGH FPS)
// ============================================================================

const WORLD_W = 320;
const GROUND_Y = 608;
const EXIT_Y = 32;
const PX_PER_1000FT = (GROUND_Y - EXIT_Y) / 10; // 57.6 px per 1,000 ft
const TARGET_X = 160;

function setupScrollableWorld(): void {
    const cols = 20;
    const rows = 40;
    const mapData = control.createBuffer(cols * rows);

    for (let r = 0; r < rows; r++) {
        let tileIdx = 1; // Deep stratosphere
        if (r >= 12 && r < 26) tileIdx = 2; // Mid-sky blue
        if (r >= 26 && r < 38) tileIdx = 3; // Bright lower sky
        if (r >= 38) tileIdx = 4;           // Dropzone grass

        for (let c = 0; c < cols; c++) {
            mapData.setUint8(r * cols + c, tileIdx);
        }
    }

    const t1 = image.create(16, 16); t1.fill(8);
    const t2 = image.create(16, 16); t2.fill(6);
    const t3 = image.create(16, 16); t3.fill(9);
    const t4 = image.create(16, 16); t4.fill(7); t4.fillRect(0, 0, 16, 2, 6);

    tiles.setTilemap(tiles.createTilemap(
        mapData,
        img`. . . . . . . . . . . . . . . . . . . .`,
        [t1, t1, t2, t3, t4],
        TileScale.Sixteen
    ));
}

// ============================================================================
// SIMULATION & PRIVACY STATE
// ============================================================================

let phase = "BRIEFING"; // "BRIEFING" | "FREEFALL" | "MALFUNCTION" | "CANOPY" | "DEBRIEF"
let drillMode = false;
let dataConsentGranted = false;

let altitudeFt = 10000;
let descentFps = 320;
let windKts = 6;
let pullAltitude = 0;
let malfStartMs = 0;
let cutawaySec = -1;
let flaring = false;
let lastPromptCode = 0;
let lastScoreShown = -1;

let flightLog: string[] = [];

function recordEvent(entry: string): void {
    if (dataConsentGranted) {
        flightLog.push(entry);
    }
}

// ============================================================================
// LIGHTWEIGHT SYNTHWAVE SOUNDTRACK
// ============================================================================

music.setVolume(95);

forever(function () {
    if (phase === "FREEFALL") {
        music.playMelody("A4 C5 E5 A5 G5 E5 D5 E5", 170);
    } else if (phase === "MALFUNCTION") {
        music.playMelody("F5 B4 F5 B4 G5 C#5 G5 C#5", 190);
    } else if (phase === "CANOPY") {
        music.playMelody("C5 E5 G5 B5 A5 G5 E5 G5", 125);
    } else {
        pause(250);
    }
});

// ============================================================================
// SCENE, SCENERY & SPRITES SETUP
// ============================================================================

setupScrollableWorld();

const horizonImg = image.create(320, 32);
const peaks = [24, 72, 128, 200, 260, 302];
for (let px of peaks) {
    for (let row = 0; row < 24; row++) {
        const hw = row;
        const col = row < 6 ? 1 : (row < 10 ? 9 : 11);
        horizonImg.fillRect(px - hw, 8 + row, hw * 2 + 1, 1, col);
    }
}
horizonImg.fillRect(102, 24, 20, 8, 13);
horizonImg.fillRect(100, 22, 24, 2, 2);
const horizonSprite = sprites.create(horizonImg, SpriteKind.Food);
horizonSprite.setFlag(SpriteFlag.Ghost, true);
horizonSprite.setPosition(160, 592);

const pitImg = image.create(56, 10);
pitImg.fill(13);
pitImg.drawRect(0, 0, 56, 10, 1);
const pitSprite = sprites.create(pitImg, SpriteKind.Food);
pitSprite.setFlag(SpriteFlag.Ghost, true);
pitSprite.setPosition(TARGET_X, GROUND_Y + 3);

const targetSprite = sprites.create(IMG_TARGET, SpriteKind.Food);
targetSprite.setFlag(SpriteFlag.Ghost, true);
targetSprite.setPosition(TARGET_X, GROUND_Y + 2);

const windsockSprite = sprites.create(IMG_WINDSOCK_RIGHT, SpriteKind.Food);
windsockSprite.setFlag(SpriteFlag.Ghost, true);
windsockSprite.setPosition(TARGET_X + 30, GROUND_Y - 4);

const diver = sprites.create(IMG_DIVER_ARCH, SpriteKind.Player);
diver.setFlag(SpriteFlag.Ghost, true);
diver.setPosition(TARGET_X, EXIT_Y);
scene.cameraFollowSprite(diver);

const targetIndicator = sprites.create(IMG_POINTER_RIGHT, SpriteKind.Food);
targetIndicator.setFlag(SpriteFlag.Ghost, true);
targetIndicator.setPosition(TARGET_X, EXIT_Y + 12);

const clouds: Sprite[] = [];
for (let i = 0; i < 10; i++) {
    const c = sprites.create(IMG_CLOUD, SpriteKind.Projectile);
    c.setFlag(SpriteFlag.Ghost, true);
    c.setPosition(randint(16, WORLD_W - 16), randint(60, 540));
    clouds.push(c);
}

// ============================================================================
// DATA CONSENT & START BRIEFING
// ============================================================================

game.splash("SKYDIVING SIMULATOR", "A: Deploy/Cutaway | UP: Flare");

game.showLongText(
    "DATA CONSENT:\n" +
    "Collect anonymous jump stats (pull altitude, cutaway speed & accuracy)?",
    DialogLayout.Center
);
dataConsentGranted = game.ask("ALLOW DATA COLLECTION?", "A = Yes | B = No");

if (!dataConsentGranted) {
    flightLog = [];
}

drillMode = game.ask("MALFUNCTION DRILL?", "A = Drill | B = Normal");

windKts = randint(-7, 7);
if (Math.abs(windKts) < 2) {
    windKts = 4;
}
windsockSprite.setImage(windKts >= 0 ? IMG_WINDSOCK_RIGHT : IMG_WINDSOCK_LEFT);
diver.x = TARGET_X - windKts * 8;

phase = "FREEFALL";
music.jumpUp.play();
recordEvent("Start | Wind:" + windKts + "kts");

// ============================================================================
// CONTROLS (A BUTTON = DEPLOY / CUTAWAY)
// ============================================================================

controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (phase === "FREEFALL") {
        pullAltitude = Math.round(altitudeFt);
        recordEvent("Pull:" + pullAltitude + "ft");

        if (drillMode) {
            phase = "MALFUNCTION";
            malfStartMs = game.runtime();
            diver.setImage(IMG_MALFUNCTION);
            music.wawawawaa.play();
            diver.sayText("MALFUNCTION! [A]", 1200, false);
        } else {
            phase = "CANOPY";
            diver.setImage(IMG_CANOPY_MAIN);
            diver.sayText("", 1, false);
            music.baDing.play();
        }
    } else if (phase === "MALFUNCTION") {
        cutawaySec = Math.round((game.runtime() - malfStartMs) / 10) / 100;
        recordEvent("Cutaway:" + cutawaySec + "s");
        phase = "CANOPY";
        diver.setImage(IMG_CANOPY_RESERVE);
        music.powerUp.play();
        diver.sayText("RESERVE (" + cutawaySec + "s)", 1000, false);
    }
});

// ============================================================================
// HARDWARE-OPTIMIZED PHYSICS LOOP
// ============================================================================

let prevMs = game.runtime();

game.onUpdate(function () {
    const nowMs = game.runtime();
    const dt = Math.min(0.1, Math.max(0.016, (nowMs - prevMs) / 1000));
    prevMs = nowMs;

    if (phase === "BRIEFING" || phase === "DEBRIEF") {
        return;
    }

    let steer = 0;
    if (controller.left.isPressed()) steer = -1;
    if (controller.right.isPressed()) steer = 1;

    if (phase === "FREEFALL") {
        descentFps = 340;
        diver.x += (steer * 75 + windKts * 4) * dt;

        if (altitudeFt <= 4500 && altitudeFt >= 3500) {
            if (lastPromptCode !== 1) {
                lastPromptCode = 1;
                diver.sayText("PULL [A]!", 900, false);
            }
        }

        if (altitudeFt <= 1000) {
            pullAltitude = 1000;
            recordEvent("AAD:1000ft");
            phase = "CANOPY";
            diver.setImage(IMG_CANOPY_RESERVE);
            music.powerUp.play();
            diver.sayText("AAD FIRED!", 900, false);
        }
    } else if (phase === "MALFUNCTION") {
        descentFps = 190;
        diver.x += windKts * 4.5 * dt;
    } else if (phase === "CANOPY") {
        const wasFlaring = flaring;
        flaring = controller.up.isPressed() && altitudeFt <= 400;

        if (!drillMode && flaring !== wasFlaring) {
            diver.setImage(flaring ? IMG_CANOPY_FLARE : IMG_CANOPY_MAIN);
            if (flaring) {
                music.pewPew.play();
            }
        }

        if (flaring) {
            descentFps = Math.max(8, descentFps - 280 * dt);
            diver.x += (steer * 25 + windKts * 1.8) * dt;
        } else {
            descentFps = 135;
            diver.x += (steer * 65 + windKts * 4) * dt;
        }

        if (altitudeFt <= 320 && !flaring && lastPromptCode !== 2) {
            lastPromptCode = 2;
            diver.sayText("FLARE [UP]!", 900, false);
        }
    }

    if (diver.x < 16) diver.x = 16;
    if (diver.x > WORLD_W - 16) diver.x = WORLD_W - 16;

    altitudeFt = Math.max(0, altitudeFt - descentFps * dt);
    diver.y = GROUND_Y - (altitudeFt / 1000) * PX_PER_1000FT;

    const dxToTarget = TARGET_X - diver.x;
    if (altitudeFt > 150) {
        targetIndicator.setFlag(SpriteFlag.Invisible, false);
        targetIndicator.x = diver.x;
        targetIndicator.y = diver.y + (phase === "FREEFALL" ? 11 : 14);
        if (Math.abs(dxToTarget) <= 14) {
            targetIndicator.setImage(IMG_POINTER_DOWN);
        } else {
            targetIndicator.setImage(dxToTarget < 0 ? IMG_POINTER_LEFT : IMG_POINTER_RIGHT);
        }
    } else {
        targetIndicator.setFlag(SpriteFlag.Invisible, true);
    }

    const cloudStep = windKts * 2 * dt;
    for (let i = 0; i < clouds.length; i++) {
        const c = clouds[i];
        c.x += cloudStep;
        if (c.x > WORLD_W + 10) c.x = -10;
        else if (c.x < -10) c.x = WORLD_W + 10;
    }

    const displayAlt = Math.round(altitudeFt / 50) * 50;
    if (displayAlt !== lastScoreShown) {
        lastScoreShown = displayAlt;
        info.setScore(displayAlt);
    }

    if (altitudeFt <= 0) {
        evaluateJump();
    }
});

// ============================================================================
// DEBRIEF & 10/10 SCORE EVALUATION
// ============================================================================

function evaluateJump(): void {
    phase = "DEBRIEF";
    targetIndicator.setFlag(SpriteFlag.Invisible, true);

    const distFromTarget = Math.abs(Math.round(diver.x - targetSprite.x));

    let scoreOutOf10 = 0;

    // 1. Pull Altitude (up to 3 pts)
    const pullOk = pullAltitude >= 3500 && pullAltitude <= 4500;
    if (pullOk) {
        scoreOutOf10 += 3;
    } else if (pullAltitude >= 2500 && pullAltitude <= 5500) {
        scoreOutOf10 += 1;
    }

    // 2. Landing Accuracy (up to 4 pts)
    const accuracyOk = distFromTarget <= 16;
    if (distFromTarget <= 8) {
        scoreOutOf10 += 4;
    } else if (distFromTarget <= 16) {
        scoreOutOf10 += 3;
    } else if (distFromTarget <= 30) {
        scoreOutOf10 += 1;
    }

    // 3. Touchdown Flare Rate (up to 3 pts)
    const flareOk = descentFps <= 25;
    if (descentFps <= 15) {
        scoreOutOf10 += 3;
    } else if (descentFps <= 25) {
        scoreOutOf10 += 2;
    } else if (descentFps <= 45) {
        scoreOutOf10 += 1;
    }

    // 4. Emergency Cutaway Penalty (if slow > 3.0s)
    if (cutawaySec >= 0 && cutawaySec > 3.0) {
        scoreOutOf10 = Math.max(0, scoreOutOf10 - 2);
    }

    const isPass = scoreOutOf10 >= 7;
    const ratingText = "RATING: " + scoreOutOf10 + "/10";

    if (isPass) {
        music.magicWand.play();
    } else {
        music.zapped.play();
    }

    let report =
        ratingText + "\n" +
        "Pull: " + pullAltitude + "ft (" + (pullOk ? "OK" : "FAIL") + ")\n" +
        "Target: " + distFromTarget + "px (" + (accuracyOk ? "OK" : "MISS") + ")\n" +
        "Flare: " + Math.round(descentFps) + "fps (" + (flareOk ? "SOFT" : "HARD") + ")";

    if (cutawaySec >= 0) {
        report += " | EP:" + cutawaySec + "s";
    }

    if (dataConsentGranted) {
        recordEvent("Score:" + scoreOutOf10 + "/10");
        report += "\nSaved (" + flightLog.length + " logs)";
    } else {
        flightLog = [];
        report += "\nPrivacy Mode";
    }

    game.showLongText(report, DialogLayout.Center);
    game.setGameOverMessage(isPass, ratingText);
    game.over(isPass, isPass ? effects.confetti : effects.dissolve);
}