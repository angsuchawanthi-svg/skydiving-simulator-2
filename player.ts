// ============================================================================
// SKYDIVING TRAINING SIMULATOR — MAKECODE ARCADE (COMPLETE WITH MUSIC)
// ============================================================================

// 1. Freefall Skydiver (Belly-to-Earth Arch, Visor Helmet, Rig & Alt-Meter)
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

// 2. Ram-Air Main Canopy (7-Cell Shaded Blue/Cyan Wing, Suspension Lines & Jumper)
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

// 3. Flared Main Canopy (Brakes Pulled Down, Flared Wing & Legs Extended for Landing)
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

// 4. High-Visibility Orange/Yellow Reserve Canopy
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

// 5. Malfunction Sprite (Collapsed Red Chute + Twisted Lines)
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

// 6. Dropzone Target Pad (Peas Gravel Pit + White Circle + Red Cross)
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

// 7. Orange/White Windsock Sprite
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

// 8. Shaded Cumulus Cloud Sprite
const IMG_CLOUD = img`
    . . . . . . . 1 1 1 1 1 . . . . . . . .
    . . . . . 1 1 1 1 1 1 1 1 1 . . . . . .
    . . . 1 1 1 1 1 1 1 1 1 1 1 1 1 . . . .
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 . .
    1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1
    9 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 9
    . 9 9 9 9 9 9 9 9 9 9 9 9 9 9 9 9 9 9 .
`;

// 9. High-Altitude Wispy Cirrus Cloud
const IMG_CIRRUS = img`
    . . . . 1 1 1 1 1 1 1 . . . . .
    . 1 1 1 9 9 1 1 1 9 9 1 1 1 . .
    1 9 9 . . . . . . . . . 9 9 1 .
`;

// 10. Direction Compass Arrows (Placed Directly Under the Character)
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
// WORLD DIMENSIONS & TILEMAP CAMERA BOUNDS (480 x 1040 PX)
// ============================================================================

const WORLD_W = 480;
const GROUND_Y = 1000;
const EXIT_Y = 40;
const PX_PER_1000FT = (GROUND_Y - EXIT_Y) / 10; // 96 px per 1,000 ft
const TARGET_X = 240;

function setupScrollableWorld(): void {
    const cols = 30;
    const rows = 65;
    const mapData = control.createBuffer(cols * rows);

    for (let r = 0; r < rows; r++) {
        let tileIdx = 1; // Deep stratosphere (10,000–7,000 ft)
        if (r >= 20 && r < 42) tileIdx = 2; // Mid-sky blue (7,000–3,500 ft)
        if (r >= 42 && r < 62) tileIdx = 3; // Bright lower sky (3,500–300 ft)
        if (r >= 62) tileIdx = 4;           // Lush green dropzone ground

        for (let c = 0; c < cols; c++) {
            mapData.setUint8(r * cols + c, tileIdx);
        }
    }

    const tileStratosphere = image.create(16, 16);
    tileStratosphere.fill(8);

    const tileMidSky = image.create(16, 16);
    tileMidSky.fill(6);

    const tileLowSky = image.create(16, 16);
    tileLowSky.fill(9);

    const tileGrass = image.create(16, 16);
    tileGrass.fill(7);
    tileGrass.fillRect(0, 0, 16, 2, 6);

    tiles.setTilemap(tiles.createTilemap(
        mapData,
        img`
            . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
        `,
        [tileStratosphere, tileStratosphere, tileMidSky, tileLowSky, tileGrass],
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
let descentFps = 175;
let windKts = 6;
let pullAltitude = 0;
let malfStartMs = 0;
let cutawaySec = -1;
let flaring = false;

let flightLog: string[] = [];

function recordEvent(entry: string): void {
    if (dataConsentGranted) {
        flightLog.push(entry);
    }
}

// ============================================================================
// PHASE-ADAPTIVE SYNTHWAVE SOUNDTRACK
// ============================================================================

music.setVolume(100);

forever(function () {
    if (phase === "BRIEFING") {
        // Spacious synthwave intro arpeggio
        music.setTempo(105);
        music.playMelody("A3 C4 E4 G4 A4 G4 E4 C4", 105);
    } else if (phase === "FREEFALL") {
        // Driving, high-altitude synthwave lead
        music.setTempo(160);
        music.playMelody("A4 C5 E5 A5 G5 E5 D5 E5", 160);
    } else if (phase === "MALFUNCTION") {
        // High-tension emergency pulse
        music.setTempo(185);
        music.playMelody("F5 B4 F5 B4 G5 C#5 G5 C#5", 185);
    } else if (phase === "CANOPY") {
        // Soaring, triumphant synthwave glide
        music.setTempo(115);
        music.playMelody("C5 E5 G5 B5 A5 G5 E5 G5", 115);
    } else {
        pause(200);
    }
});

// ============================================================================
// SCENE, SCENERY & SPRITES SETUP
// ============================================================================

setupScrollableWorld();

// Distant Mountain Ridge & Hangar anchored along the horizon (y = 974)
const horizonImg = image.create(480, 44);
const peaks = [30, 85, 145, 210, 290, 355, 425];
for (let px of peaks) {
    for (let row = 0; row < 34; row++) {
        const hw = Math.floor(row * 1.1);
        const col = row < 8 ? 1 : (row < 13 ? 9 : 11);
        horizonImg.fillRect(px - hw, 10 + row, hw * 2 + 1, 1, col);
    }
}
horizonImg.fillRect(160, 35, 24, 9, 13);
horizonImg.fillRect(158, 32, 28, 3, 2);
horizonImg.fillRect(168, 38, 8, 6, 15);
for (let tx of [195, 203, 285, 293]) {
    horizonImg.fillRect(tx, 40, 2, 4, 14);
    horizonImg.fillRect(tx - 3, 35, 8, 5, 7);
}
const horizonSprite = sprites.create(horizonImg, SpriteKind.Food);
horizonSprite.setPosition(240, 974);

// Dropzone Pea-Gravel Pit, Target Pad & Windsock at World Center (x = 240, y = 1000)
const pitImg = image.create(68, 12);
pitImg.fill(13);
pitImg.drawRect(0, 0, 68, 12, 1);
const pitSprite = sprites.create(pitImg, SpriteKind.Food);
pitSprite.setPosition(TARGET_X, GROUND_Y + 4);

const targetSprite = sprites.create(IMG_TARGET, SpriteKind.Food);
targetSprite.setPosition(TARGET_X, GROUND_Y + 2);

const windsockSprite = sprites.create(IMG_WINDSOCK_RIGHT, SpriteKind.Food);
windsockSprite.setPosition(TARGET_X + 36, GROUND_Y - 4);

// Player Skydiver Sprite & Camera Follow
const diver = sprites.create(IMG_DIVER_ARCH, SpriteKind.Player);
diver.setPosition(TARGET_X, EXIT_Y);
scene.cameraFollowSprite(diver);

// Direction Compass Arrow (Positioned Directly Under the Character)
const targetIndicator = sprites.create(IMG_POINTER_RIGHT, SpriteKind.Food);
targetIndicator.setPosition(TARGET_X, EXIT_Y + 14);

// Multi-Altitude Clouds Scattered Vertically Through the 10,000 ft Descent
const clouds: Sprite[] = [];
for (let i = 0; i < 24; i++) {
    const isHigh = i < 10;
    const c = sprites.create(isHigh ? IMG_CIRRUS : IMG_CLOUD, SpriteKind.Projectile);
    const cy = isHigh ? randint(80, 420) : randint(440, 900);
    c.setPosition(randint(20, WORLD_W - 20), cy);
    clouds.push(c);
}

// ============================================================================
// DATA CONSENT & START BRIEFING
// ============================================================================

game.splash("SKYDIVING SIMULATOR", "A: Deploy/Cutaway | UP: Flare");

game.showLongText(
    "DATA CONSENT NOTICE:\n" +
    "May we collect anonymous flight telemetry (pull altitude, cutaway reaction time, and landing accuracy) to save your jump stats?",
    DialogLayout.Center
);
dataConsentGranted = game.ask("ALLOW DATA COLLECTION?", "A = Yes, Collect | B = No, Opt Out");

if (!dataConsentGranted) {
    flightLog = [];
}

drillMode = game.ask("MALFUNCTION DRILL?", "Press A for Drill, B for Normal");

// Randomize wind (-8 to +8 kts), orient windsock, and place diver upwind
windKts = randint(-8, 8);
if (Math.abs(windKts) < 2) {
    windKts = 4;
}
windsockSprite.setImage(windKts >= 0 ? IMG_WINDSOCK_RIGHT : IMG_WINDSOCK_LEFT);
diver.x = TARGET_X - windKts * 12;

// Start Freefall & Play Aircraft Exit Chime
phase = "FREEFALL";
music.jumpUp.play();
recordEvent("Jump started | Wind: " + windKts + "kts | Drill: " + drillMode);

// ============================================================================
// CONTROLS (A BUTTON = DEPLOY / CUTAWAY)
// ============================================================================

controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (phase === "FREEFALL") {
        pullAltitude = Math.round(altitudeFt);
        recordEvent("Main deployed at " + pullAltitude + "ft");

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
        recordEvent("Cutaway completed in " + cutawaySec + "s");
        phase = "CANOPY";
        diver.setImage(IMG_CANOPY_RESERVE);
        music.powerUp.play();
        diver.sayText("RESERVE OPEN (" + cutawaySec + "s)", 1200, false);
    }
});

// ============================================================================
// MAIN PHYSICS & CAMERA-FOLLOW LOOP
// ============================================================================

game.onUpdate(function () {
    if (phase === "BRIEFING" || phase === "DEBRIEF") {
        return;
    }

    const dt = 0.033;

    let steer = 0;
    if (controller.left.isPressed()) steer = -1;
    if (controller.right.isPressed()) steer = 1;

    if (phase === "FREEFALL") {
        descentFps = 175;
        diver.x += (steer * 65 + windKts * 3.5) * dt;

        if (altitudeFt <= 4500 && altitudeFt >= 3500) {
            diver.sayText("PULL [A]!", 100, false);
        }

        if (altitudeFt <= 1000) {
            pullAltitude = 1000;
            recordEvent("AAD auto-fired at 1000ft");
            phase = "CANOPY";
            diver.setImage(IMG_CANOPY_RESERVE);
            music.powerUp.play();
            diver.sayText("AAD FIRED!", 1000, false);
        }
    } else if (phase === "MALFUNCTION") {
        descentFps = 95;
        diver.x += windKts * 4 * dt;
    } else if (phase === "CANOPY") {
        const wasFlaring = flaring;
        flaring = controller.up.isPressed() && altitudeFt <= 200;

        if (!drillMode && flaring !== wasFlaring) {
            diver.setImage(flaring ? IMG_CANOPY_FLARE : IMG_CANOPY_MAIN);
            if (flaring) {
                music.pewPew.play();
            }
        }

        if (flaring) {
            descentFps = Math.max(5, descentFps - 90 * dt);
            diver.x += (steer * 18 + windKts * 1.5) * dt;
        } else {
            descentFps = 18;
            diver.x += (steer * 42 + windKts * 3.5) * dt;
        }

        if (altitudeFt <= 120 && !flaring) {
            diver.sayText("FLARE [UP]!", 100, false);
        }
    }

    // Clamp horizontal movement inside the 480px wide sky corridor
    diver.x = Math.max(20, Math.min(WORLD_W - 20, diver.x));

    // Update altitude and map directly to world Y so the camera tracks descent
    altitudeFt = Math.max(0, altitudeFt - descentFps * dt);
    diver.y = GROUND_Y - (altitudeFt / 1000) * PX_PER_1000FT;

    // Position direction arrow directly under the character
    const dxToTarget = TARGET_X - diver.x;
    if (altitudeFt > 120) {
        targetIndicator.setFlag(SpriteFlag.Invisible, false);
        targetIndicator.x = diver.x;
        targetIndicator.y = diver.y + (phase === "FREEFALL" ? 12 : 15);
        if (Math.abs(dxToTarget) <= 14) {
            targetIndicator.setImage(IMG_POINTER_DOWN);
        } else {
            targetIndicator.setImage(dxToTarget < 0 ? IMG_POINTER_LEFT : IMG_POINTER_RIGHT);
        }
    } else {
        targetIndicator.setFlag(SpriteFlag.Invisible, true);
    }

    // Parallax cloud drift across the 480px sky
    for (let i = 0; i < clouds.length; i++) {
        const c = clouds[i];
        const parallax = i < 10 ? 0.8 : 1.8;
        c.x += windKts * parallax * dt;
        if (c.x > WORLD_W + 10) c.x = -10;
        if (c.x < -10) c.x = WORLD_W + 10;
    }

    info.setScore(Math.round(altitudeFt));

    if (altitudeFt <= 0) {
        evaluateJump();
    }
});

// ============================================================================
// DEBRIEF & CONDITIONAL DATA LOGGING
// ============================================================================

function evaluateJump(): void {
    phase = "DEBRIEF";
    targetIndicator.setFlag(SpriteFlag.Invisible, true);

    const distFromTarget = Math.abs(Math.round(diver.x - targetSprite.x));
    const pullOk = pullAltitude >= 3500 && pullAltitude <= 4500;
    const epOk = cutawaySec < 0 ? true : cutawaySec <= 3.0;
    const accuracyOk = distFromTarget <= 16;
    const flareOk = descentFps <= 10;

    const allPassed = pullOk && epOk && accuracyOk && flareOk;

    if (allPassed) {
        music.magicWand.play();
    } else {
        music.zapped.play();
    }

    let report =
        "Pull: " + pullAltitude + "ft (" + (pullOk ? "OK" : "FAIL") + ")\n" +
        "Target Err: " + distFromTarget + "px (" + (accuracyOk ? "OK" : "MISS") + ")\n" +
        "Landing: " + Math.round(descentFps) + "fps (" + (flareOk ? "SOFT" : "HARD") + ")";

    if (cutawaySec >= 0) {
        report += "\nCutaway: " + cutawaySec + "s (" + (epOk ? "OK" : "SLOW") + ")";
    }

    if (dataConsentGranted) {
        recordEvent("Err:" + distFromTarget + "px Rate:" + Math.round(descentFps) + "fps");
        report += "\nData Saved (" + flightLog.length + " logs)";
    } else {
        flightLog = [];
        report += "\nPrivacy Mode (No data)";
    }

    game.showLongText(report, DialogLayout.Center);
    game.over(allPassed, allPassed ? effects.confetti : effects.dissolve);
}