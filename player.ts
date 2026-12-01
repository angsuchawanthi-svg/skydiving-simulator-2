// ============================================================================
// AMBIENT ENVIRONMENT DECLARATIONS (DOM-ONLY)
// ============================================================================

declare class Error {
    constructor(message?: string);
}

interface KeyboardEvent {
    readonly code: string;
    preventDefault(): void;
}

interface CanvasGradient {
    addColorStop(offset: number, color: string): void;
}

interface CanvasRenderingContext2D {
    fillStyle: string | CanvasGradient;
    strokeStyle: string | CanvasGradient;
    lineWidth: number;
    font: string;
    textAlign: 'left' | 'right' | 'center' | 'start' | 'end';
    clearRect(x: number, y: number, w: number, h: number): void;
    fillRect(x: number, y: number, w: number, h: number): void;
    createLinearGradient(x0: number, y0: number, x1: number, y1: number): CanvasGradient;
    beginPath(): void;
    closePath(): void;
    moveTo(x: number, y: number): void;
    lineTo(x: number, y: number): void;
    arc(x: number, y: number, radius: number, startAngle: number, endAngle: number): void;
    ellipse(
        x: number,
        y: number,
        radiusX: number,
        radiusY: number,
        rotation: number,
        startAngle: number,
        endAngle: number
    ): void;
    fill(): void;
    stroke(): void;
    save(): void;
    restore(): void;
    translate(x: number, y: number): void;
    scale(x: number, y: number): void;
    rotate(angle: number): void;
    setLineDash(segments: number[]): void;
    fillText(text: string, x: number, y: number): void;
}

interface HTMLElement {
    style: { display: string };
    innerHTML: string;
    addEventListener(type: string, listener: (ev: any) => void): void;
}

declare class HTMLCanvasElement implements HTMLElement {
    width: number;
    height: number;
    style: { display: string };
    innerHTML: string;
    getContext(contextId: '2d'): CanvasRenderingContext2D | null;
    addEventListener(type: string, listener: (ev: any) => void): void;
}

declare const document: {
    readonly readyState: string;
    getElementById(id: string): HTMLElement | null;
};

declare const window: {
    readonly innerWidth: number;
    readonly innerHeight: number;
    addEventListener(type: string, listener: (ev: any) => void): void;
    requestAnimationFrame(callback: (time: number) => void): number;
};

// ============================================================================
// DATA MODELS & ENUMS
// ============================================================================

type JumpStage = 'BRIEFING' | 'FREEFALL' | 'EMERGENCY' | 'CANOPY_FLIGHT' | 'DEBRIEF';
type MalfunctionKind = 'NONE' | 'LINE_TWISTS' | 'HORSESHOE';

interface WindProfile {
    upperKnots: number;
    groundKnots: number;
}

interface JumperTelemetry {
    xMeters: number;
    altitudeFeet: number;
    vxMetersPerSec: number;
    vyFeetPerSec: number;
    bankAngleRad: number;
    isFlaring: boolean;
    mainDeployed: boolean;
    reserveDeployed: boolean;
    malfunction: MalfunctionKind;
    malfunctionTimestamp: number | null;
    cutawaySeconds: number | null;
    deploymentAltitude: number | null;
}

interface JumpEvaluation {
    deploymentPassed: boolean;
    emergencyPassed: boolean;
    landingPassed: boolean;
    flarePassed: boolean;
    targetErrorMeters: number;
    touchdownRateFps: number;
}

interface CloudSprite {
    x: number;
    altFt: number;
    size: number;
    driftFactor: number;
}

function roundTwoDecimals(value: number): number {
    return Math.round(value * 100) / 100;
}

function formatTwoDecimals(value: number): string {
    const scaled = Math.round(value * 100);
    const whole = Math.floor(scaled / 100);
    const frac = scaled % 100;
    return `${whole}.${frac < 10 ? '0' : ''}${frac}`;
}

// ============================================================================
// CORE SIMULATOR ENGINE
// ============================================================================

class ParachuteTrainingEngine {
    private readonly canvas: HTMLCanvasElement;
    private readonly ctx: CanvasRenderingContext2D;
    private prevFrameMs: number = 0;

    private readonly EXIT_ALTITUDE = 10000;
    private readonly PULL_WINDOW_TOP = 4500;
    private readonly PULL_WINDOW_BOTTOM = 3500;
    private readonly DECISION_ALTITUDE = 2500;
    private readonly AAD_FIRE_ALTITUDE = 1000;
    private readonly FLARE_WINDOW_FEET = 70;
    private readonly EP_TARGET_SECONDS = 3.0;
    private readonly TARGET_ZONE_RADIUS = 15;
    private readonly METER_SCALE = 1.45;

    private stage: JumpStage = 'BRIEFING';
    private drillMode: boolean = false;
    private pressedKeys: { [code: string]: boolean } = {};
    private clouds: CloudSprite[] = [];
    private wind: WindProfile = { upperKnots: -10, groundKnots: 8 };
    private jumper: JumperTelemetry = this.resetTelemetry();

    constructor(canvasElementId: string) {
        const found = document.getElementById(canvasElementId);
        if (!(found instanceof HTMLCanvasElement)) {
            throw new Error(`Missing <canvas id="${canvasElementId}"> element.`);
        }
        this.canvas = found;

        const context2d = this.canvas.getContext('2d');
        if (!context2d) {
            throw new Error('2D Canvas context is unavailable.');
        }
        this.ctx = context2d;

        this.generateClouds();
        this.registerListeners();
        this.syncViewport();

        window.requestAnimationFrame((now: number) => this.tick(now));
    }

    private resetTelemetry(): JumperTelemetry {
        return {
            xMeters: -180,
            altitudeFeet: this.EXIT_ALTITUDE,
            vxMetersPerSec: 0,
            vyFeetPerSec: 176,
            bankAngleRad: 0,
            isFlaring: false,
            mainDeployed: false,
            reserveDeployed: false,
            malfunction: 'NONE',
            malfunctionTimestamp: null,
            cutawaySeconds: null,
            deploymentAltitude: null,
        };
    }

    private generateClouds(): void {
        this.clouds = [];
        for (let i = 0; i < 12; i++) {
            this.clouds.push({
                x: (Math.random() - 0.5) * 1500,
                altFt: 1500 + Math.random() * 7200,
                size: 0.65 + Math.random() * 0.85,
                driftFactor: 0.25 + Math.random() * 0.35,
            });
        }
    }

    private registerListeners(): void {
        window.addEventListener('resize', () => this.syncViewport());

        window.addEventListener('keydown', (evt: KeyboardEvent) => {
            this.pressedKeys[evt.code] = true;

            if (evt.code === 'Space') {
                evt.preventDefault();
                if (this.stage === 'FREEFALL') {
                    this.pullMainRipcord();
                }
            } else if (evt.code === 'KeyE') {
                if (this.stage === 'EMERGENCY') {
                    this.performCutaway();
                }
            }
        });

        window.addEventListener('keyup', (evt: KeyboardEvent) => {
            this.pressedKeys[evt.code] = false;
        });
    }

    private syncViewport(): void {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    public launchJump(enableMalfunctionDrill: boolean): void {
        this.drillMode = enableMalfunctionDrill;
        this.jumper = this.resetTelemetry();

        this.wind.upperKnots = Math.round(Math.random() * 24 - 12);
        const rawGroundWind = Math.round(Math.random() * 16 - 8);
        this.wind.groundKnots = Math.abs(rawGroundWind) < 3 ? 6 : rawGroundWind;

        this.jumper.xMeters = -this.wind.groundKnots * 20;
        this.stage = 'FREEFALL';
        this.toggleModals();
    }

    public pullMainRipcord(): void {
        if (this.stage !== 'FREEFALL' || this.jumper.mainDeployed) {
            return;
        }

        this.jumper.deploymentAltitude = Math.round(this.jumper.altitudeFeet);

        if (this.drillMode) {
            this.jumper.malfunction = Math.random() > 0.5 ? 'LINE_TWISTS' : 'HORSESHOE';
            this.jumper.malfunctionTimestamp = this.prevFrameMs;
            this.stage = 'EMERGENCY';
        } else {
            this.jumper.mainDeployed = true;
            this.stage = 'CANOPY_FLIGHT';
        }
    }

    public performCutaway(): void {
        if (this.stage !== 'EMERGENCY' || this.jumper.malfunctionTimestamp === null) {
            return;
        }

        const reactionSec = (this.prevFrameMs - this.jumper.malfunctionTimestamp) / 1000;
        this.jumper.cutawaySeconds = roundTwoDecimals(reactionSec);
        this.jumper.malfunction = 'NONE';
        this.jumper.mainDeployed = true;
        this.jumper.reserveDeployed = true;
        this.stage = 'CANOPY_FLIGHT';
    }

    private tick(nowMs: number): void {
        const dt = this.prevFrameMs === 0 ? 0.016 : Math.min((nowMs - this.prevFrameMs) / 1000, 0.05);
        this.prevFrameMs = nowMs;

        this.stepPhysics(dt);
        this.drawScene();

        window.requestAnimationFrame((nextMs: number) => this.tick(nextMs));
    }

    private stepPhysics(dt: number): void {
        if (this.stage === 'BRIEFING' || this.stage === 'DEBRIEF') {
            return;
        }

        const steerLeft = !!(this.pressedKeys['KeyA'] || this.pressedKeys['ArrowLeft']);
        const steerRight = !!(this.pressedKeys['KeyD'] || this.pressedKeys['ArrowRight']);
        const flareHeld = !!(this.pressedKeys['KeyF'] || this.pressedKeys['ArrowUp']);

        const currentWindKts =
            this.jumper.altitudeFeet > 4000 ? this.wind.upperKnots : this.wind.groundKnots;
        const windSpeedMs = currentWindKts * 0.514;

        if (this.stage === 'FREEFALL') {
            this.jumper.vyFeetPerSec = 176;
            const trackInput = (steerRight ? 1 : 0) - (steerLeft ? 1 : 0);
            this.jumper.vxMetersPerSec = trackInput * 26 + windSpeedMs;
            this.jumper.bankAngleRad = trackInput * 0.32;

            if (this.jumper.altitudeFeet <= this.AAD_FIRE_ALTITUDE) {
                this.jumper.deploymentAltitude = this.AAD_FIRE_ALTITUDE;
                this.jumper.mainDeployed = true;
                this.jumper.reserveDeployed = true;
                this.stage = 'CANOPY_FLIGHT';
            }
        } else if (this.stage === 'EMERGENCY') {
            this.jumper.vyFeetPerSec = this.jumper.malfunction === 'HORSESHOE' ? 115 : 68;
            this.jumper.vxMetersPerSec = windSpeedMs * 1.15;
            this.jumper.bankAngleRad = Math.sin(this.prevFrameMs / 75) * 0.45;
        } else if (this.stage === 'CANOPY_FLIGHT') {
            this.jumper.isFlaring = flareHeld && this.jumper.altitudeFeet <= 130;
            const toggleInput = (steerRight ? 1 : 0) - (steerLeft ? 1 : 0);

            if (this.jumper.isFlaring) {
                this.jumper.vyFeetPerSec = Math.max(4, this.jumper.vyFeetPerSec - 40 * dt);
                this.jumper.vxMetersPerSec = toggleInput * 6 + windSpeedMs * 0.45;
                this.jumper.bankAngleRad = -0.2;
            } else {
                this.jumper.vyFeetPerSec = 18;
                this.jumper.vxMetersPerSec = toggleInput * 16 + windSpeedMs;
                this.jumper.bankAngleRad = toggleInput * 0.24;
            }
        }

        this.jumper.xMeters += this.jumper.vxMetersPerSec * dt;
        this.jumper.altitudeFeet -= this.jumper.vyFeetPerSec * dt;

        for (let i = 0; i < this.clouds.length; i++) {
            const c = this.clouds[i];
            c.x += (4 + windSpeedMs * c.driftFactor) * dt;
            if (c.x > 850) c.x = -850;
            if (c.x < -850) c.x = 850;
        }

        if (this.jumper.altitudeFeet <= 0) {
            this.jumper.altitudeFeet = 0;
            this.completeJump();
        }
    }

    private completeJump(): void {
        this.stage = 'DEBRIEF';
        this.toggleModals();
        this.populateDebrief();
    }

    private gradePerformance(): JumpEvaluation {
        const pullAlt =
            this.jumper.deploymentAltitude !== null ? this.jumper.deploymentAltitude : 0;
        const errorMeters = Math.abs(this.jumper.xMeters);

        const deploymentPassed =
            pullAlt >= this.PULL_WINDOW_BOTTOM && pullAlt <= this.PULL_WINDOW_TOP;

        const emergencyPassed =
            this.jumper.cutawaySeconds === null
                ? true
                : this.jumper.cutawaySeconds <= this.EP_TARGET_SECONDS;

        const landingPassed = errorMeters <= this.TARGET_ZONE_RADIUS;
        const flarePassed = this.jumper.vyFeetPerSec <= 10;

        return {
            deploymentPassed,
            emergencyPassed,
            landingPassed,
            flarePassed,
            targetErrorMeters: Math.round(errorMeters),
            touchdownRateFps: Math.round(this.jumper.vyFeetPerSec),
        };
    }

    private drawScene(): void {
        const { width, height } = this.canvas;
        const ctx = this.ctx;

        ctx.clearRect(0, 0, width, height);

        const groundBaselineY = height - 90;
        const focusAlt = Math.max(450, this.jumper.altitudeFeet);
        const pxPerFoot = (height * 0.62) / 900;

        const toScreenX = (meters: number): number => width / 2 + meters * this.METER_SCALE;
        const toScreenY = (altFt: number): number =>
            groundBaselineY - (altFt - (focusAlt - 450)) * pxPerFoot;

        const highAltFactor = Math.min(1, this.jumper.altitudeFeet / this.EXIT_ALTITUDE);
        const sky = ctx.createLinearGradient(0, 0, 0, height);
        sky.addColorStop(0, highAltFactor > 0.5 ? '#0b1f3a' : '#1d4ed8');
        sky.addColorStop(1, '#bae6fd');
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, width, height);

        for (let i = 0; i < this.clouds.length; i++) {
            const c = this.clouds[i];
            const sx = toScreenX(c.x);
            const sy = toScreenY(c.altFt);
            if (sy > -80 && sy < height + 80) {
                this.drawCloud(sx, sy, c.size);
            }
        }

        const groundY = toScreenY(0);
        if (groundY < height + 40) {
            ctx.fillStyle = '#15803d';
            ctx.fillRect(0, groundY, width, height - groundY + 80);

            const targetX = toScreenX(0);
            ctx.fillStyle = '#166534';
            ctx.fillRect(targetX - 160, groundY, 320, 20);

            ctx.beginPath();
            ctx.ellipse(targetX, groundY + 10, 32, 8, 0, 0, Math.PI * 2);
            ctx.fillStyle = '#ffffff';
            ctx.fill();
            ctx.lineWidth = 3;
            ctx.strokeStyle = '#dc2626';
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(targetX - 14, groundY + 5);
            ctx.lineTo(targetX + 14, groundY + 15);
            ctx.moveTo(targetX + 14, groundY + 5);
            ctx.lineTo(targetX - 14, groundY + 15);
            ctx.stroke();

            this.drawWindsock(targetX + 80, groundY);
        }

        const jumperX = toScreenX(this.jumper.xMeters);
        const jumperY = Math.min(groundY - 16, toScreenY(this.jumper.altitudeFeet));

        if (this.stage === 'CANOPY_FLIGHT' && this.jumper.altitudeFeet > 25) {
            const secondsLeft = this.jumper.altitudeFeet / Math.max(1, this.jumper.vyFeetPerSec);
            const projectedX = toScreenX(
                this.jumper.xMeters + this.jumper.vxMetersPerSec * secondsLeft
            );

            ctx.save();
            ctx.setLineDash([5, 5]);
            ctx.beginPath();
            ctx.moveTo(jumperX, jumperY);
            ctx.lineTo(projectedX, groundY + 8);
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
            ctx.lineWidth = 2;
            ctx.stroke();
            ctx.restore();
        }

        this.drawJumper(jumperX, jumperY);
        this.drawInstruments();
    }

    private drawCloud(x: number, y: number, scale: number): void {
        const ctx = this.ctx;
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(scale, scale);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.78)';
        ctx.beginPath();
        ctx.arc(0, 0, 26, 0, Math.PI * 2);
        ctx.arc(24, -6, 32, 0, Math.PI * 2);
        ctx.arc(54, 0, 24, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }

    private drawWindsock(x: number, groundY: number): void {
        const ctx = this.ctx;
        const direction = this.wind.groundKnots >= 0 ? 1 : -1;
        const wave = Math.sin(this.prevFrameMs / 130) * 3;

        ctx.strokeStyle = '#f1f5f9';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(x, groundY);
        ctx.lineTo(x, groundY - 36);
        ctx.stroke();

        ctx.fillStyle = '#ea580c';
        ctx.beginPath();
        ctx.moveTo(x, groundY - 36);
        ctx.lineTo(x + direction * 26, groundY - 31 + wave);
        ctx.lineTo(x + direction * 26, groundY - 24 + wave);
        ctx.lineTo(x, groundY - 26);
        ctx.closePath();
        ctx.fill();
    }

    private drawJumper(x: number, y: number): void {
        const ctx = this.ctx;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(this.jumper.bankAngleRad);

        if (this.jumper.mainDeployed) {
            ctx.strokeStyle = '#e2e8f0';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(-34, -66);
            ctx.lineTo(0, -6);
            ctx.moveTo(34, -66);
            ctx.lineTo(0, -6);
            ctx.stroke();

            ctx.fillStyle = this.jumper.reserveDeployed ? '#f97316' : '#0284c7';
            ctx.beginPath();
            ctx.ellipse(0, -70, 42, 13, 0, Math.PI, 0);
            ctx.fill();
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 2;
            ctx.stroke();
        } else if (this.stage === 'EMERGENCY') {
            ctx.strokeStyle = '#ef4444';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(0, -6);
            ctx.lineTo(-10, -46);
            ctx.lineTo(10, -54);
            ctx.stroke();

            ctx.fillStyle = '#dc2626';
            ctx.beginPath();
            ctx.arc(0, -56, 13, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.fillStyle = '#0f172a';
        if (this.jumper.mainDeployed) {
            ctx.fillRect(-5, -10, 10, 20);
            ctx.beginPath();
            ctx.arc(0, -15, 5, 0, Math.PI * 2);
            ctx.fillStyle = '#f8fafc';
            ctx.fill();
        } else {
            ctx.fillRect(-14, -4, 28, 8);
            ctx.beginPath();
            ctx.arc(16, -2, 5, 0, Math.PI * 2);
            ctx.fillStyle = '#f8fafc';
            ctx.fill();
        }

        ctx.restore();
    }

    private drawInstruments(): void {
        const ctx = this.ctx;
        const { width } = this.canvas;

        ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
        ctx.fillRect(16, 16, width - 32, 52);

        const activeWind =
            this.jumper.altitudeFeet > 4000 ? this.wind.upperKnots : this.wind.groundKnots;
        const arrow = activeWind >= 0 ? '→' : '←';

        ctx.fillStyle = '#f8fafc';
        ctx.font = 'bold 15px monospace';
        ctx.fillText(`ALT: ${Math.round(this.jumper.altitudeFeet)} ft`, 32, 47);
        ctx.fillText(`WIND: ${Math.abs(activeWind)} kts ${arrow}`, 240, 47);
        ctx.fillText(`V/S: -${Math.round(this.jumper.vyFeetPerSec)} ft/s`, 430, 47);
        ctx.fillText(`OFFSET: ${Math.round(this.jumper.xMeters)} m`, 620, 47);

        if (
            this.stage === 'FREEFALL' &&
            this.jumper.altitudeFeet <= this.PULL_WINDOW_TOP &&
            this.jumper.altitudeFeet >= this.DECISION_ALTITUDE
        ) {
            this.drawBanner('PULL WINDOW — PRESS [SPACE] TO DEPLOY', '#eab308');
        } else if (this.stage === 'EMERGENCY' && this.jumper.malfunctionTimestamp !== null) {
            const elapsed = formatTwoDecimals((this.prevFrameMs - this.jumper.malfunctionTimestamp) / 1000);
            this.drawBanner(
                `MALFUNCTION (${this.jumper.malfunction}) — PRESS [E] TO CUTAWAY (${elapsed}s)`,
                '#dc2626'
            );
        } else if (
            this.stage === 'CANOPY_FLIGHT' &&
            this.jumper.altitudeFeet <= this.FLARE_WINDOW_FEET
        ) {
            this.drawBanner('FLARE NOW — HOLD [F] OR [UP ARROW]', '#16a34a');
        }
    }

    private drawBanner(text: string, fillHex: string): void {
        const ctx = this.ctx;
        const { width } = this.canvas;
        ctx.fillStyle = fillHex;
        ctx.fillRect(width / 2 - 280, 82, 560, 40);
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 15px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(text, width / 2, 107);
        ctx.textAlign = 'left';
    }

    private toggleModals(): void {
        const briefing = document.getElementById('briefing-overlay');
        const debrief = document.getElementById('debrief-overlay');

        if (briefing) {
            briefing.style.display = this.stage === 'BRIEFING' ? 'flex' : 'none';
        }
        if (debrief) {
            debrief.style.display = this.stage === 'DEBRIEF' ? 'flex' : 'none';
        }
    }

    private populateDebrief(): void {
        const score = this.gradePerformance();
        const container = document.getElementById('debrief-summary');
        if (!container) {
            return;
        }

        const statusTag = (ok: boolean): string =>
            ok
                ? '<span style="color:#16a34a;font-weight:bold;">PASS</span>'
                : '<span style="color:#dc2626;font-weight:bold;">FAIL</span>';

        const pullLabel =
            this.jumper.deploymentAltitude !== null
                ? `${this.jumper.deploymentAltitude} ft`
                : 'AAD Backup (1,000 ft)';

        const epLabel =
            this.jumper.cutawaySeconds !== null
                ? `${this.jumper.cutawaySeconds}s (Limit ≤ 3.0s)`
                : 'N/A (Normal Deployment)';

        container.innerHTML = `
      <p><strong>Deployment Altitude:</strong> ${pullLabel} — ${statusTag(score.deploymentPassed)}</p>
      <p><strong>Cutaway Reaction:</strong> ${epLabel} — ${statusTag(score.emergencyPassed)}</p>
      <p><strong>Landing Accuracy:</strong> ${score.targetErrorMeters}m from Target (Limit ≤ 15m) — ${statusTag(score.landingPassed)}</p>
      <p><strong>Touchdown Rate:</strong> ${score.touchdownRateFps} ft/s (Limit ≤ 10 ft/s) — ${statusTag(score.flarePassed)}</p>
    `;
    }
}

// ============================================================================
// BOOTSTRAP
// ============================================================================

function attachClick(elementId: string, action: () => void): void {
    const element = document.getElementById(elementId);
    if (element) {
        element.addEventListener('click', action);
    }
}

function startApp(): void {
    const engine = new ParachuteTrainingEngine('sim-viewport');

    attachClick('btn-jump-standard', () => engine.launchJump(false));
    attachClick('btn-jump-malfunction', () => engine.launchJump(true));
    attachClick('btn-retry-standard', () => engine.launchJump(false));
    attachClick('btn-retry-malfunction', () => engine.launchJump(true));
}

if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', startApp);
} else {
    startApp();
}