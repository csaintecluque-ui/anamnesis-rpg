import Phaser from 'phaser';
import { aliveCount, ambianceOf, cssToNumber, emitInterval, nightFactor, type AmbianceMotif, type AmbianceTexture } from '../engine/ambiance';

/**
 * The ambient particles of an open-air place (src/data/ambiances.json): spores, soot, clouds, spray, sand, frost.
 * One light emitter per motif, in the world, around the view: the grains drift past the hero as they walk.
 */

const KEY = (name: AmbianceTexture): string => `amb-${name}`;

/** Draws a particle shape once, in white (the motif's colours are applied as a tint). */
function ensureTexture(scene: Phaser.Scene, name: AmbianceTexture): string {
  const key = KEY(name);
  if (scene.textures.exists(key)) return key;
  const g = scene.make.graphics({ x: 0, y: 0 }, false);
  g.fillStyle(0xffffff, 1);
  let width = 8;
  let height = 8;
  switch (name) {
    case 'lueur': {
      // A soft glow: rings of growing opacity toward a bright heart.
      width = height = 16;
      for (const [radius, alpha] of [[7.5, 0.1], [5.8, 0.18], [4.2, 0.35], [2.6, 0.7], [1.4, 1]] as const) g.fillStyle(0xffffff, alpha).fillCircle(8, 8, radius);
      break;
    }
    case 'flocon': {
      width = height = 6;
      g.fillCircle(3, 3, 2.2);
      break;
    }
    case 'volute': {
      // A wisp of cloud: three flattened ellipses, one over the other.
      width = 64;
      height = 20;
      g.fillStyle(0xffffff, 0.1).fillEllipse(32, 10, 60, 16);
      g.fillStyle(0xffffff, 0.12).fillEllipse(32, 10, 44, 12);
      g.fillStyle(0xffffff, 0.14).fillEllipse(28, 10, 26, 8);
      break;
    }
    case 'trait': {
      // A streak of wind: faint at the tail, bright at the head.
      width = 14;
      height = 2;
      g.fillStyle(0xffffff, 0.3).fillRect(0, 0, 5, 2);
      g.fillStyle(0xffffff, 0.7).fillRect(5, 0, 5, 2);
      g.fillStyle(0xffffff, 1).fillRect(10, 0, 4, 2);
      break;
    }
    case 'goutte': {
      width = height = 6;
      g.fillCircle(3, 3, 2.4);
      break;
    }
    case 'grain': {
      width = height = 4;
      g.fillCircle(2, 2, 1.5);
      break;
    }
    case 'etoile': {
      // A four-pointed glint.
      width = height = 12;
      g.fillPoints(
        [
          new Phaser.Geom.Point(6, 0),
          new Phaser.Geom.Point(7.2, 4.8),
          new Phaser.Geom.Point(12, 6),
          new Phaser.Geom.Point(7.2, 7.2),
          new Phaser.Geom.Point(6, 12),
          new Phaser.Geom.Point(4.8, 7.2),
          new Phaser.Geom.Point(0, 6),
          new Phaser.Geom.Point(4.8, 4.8),
        ],
        true,
      );
      break;
    }
  }
  g.generateTexture(key, width, height);
  g.destroy();
  return key;
}

interface Layer {
  motif: AmbianceMotif;
  emitter: Phaser.GameObjects.Particles.ParticleEmitter;
  /** The view area the emission rate was last set for. */
  area: number;
}

export class AmbianceLayer {
  private readonly layers: Layer[] = [];
  /** Where the particles are born: the view, a little enlarged (it follows the camera). */
  private readonly zone = new Phaser.Geom.Rectangle(0, 0, 1, 1);
  private readonly source = {
    getRandomPoint: (point: Phaser.Types.Math.Vector2Like): void => {
      point.x = this.zone.x + Math.random() * this.zone.width;
      point.y = this.zone.y + Math.random() * this.zone.height;
    },
  };

  /**
   * @param veilDepth depth of the veil of the moment: a motif lies just over it (to keep shining at night) or just under.
   * @param moment the moment of the day the map was built at.
   * @param touch a touch screen: the effects are halved.
   */
  constructor(
    scene: Phaser.Scene,
    locationId: string,
    veilDepth: number,
    moment: string,
    private readonly touch: boolean,
  ) {
    for (const { motif } of ambianceOf(locationId)) {
      const night = nightFactor(motif, moment);
      const emitter = scene.add.particles(0, 0, ensureTexture(scene, motif.texture), {
        frequency: 1000,
        quantity: 1,
        lifespan: { min: motif.lifespan[0], max: motif.lifespan[1] },
        speedX: { min: motif.speedX[0], max: motif.speedX[1] },
        speedY: { min: motif.speedY[0], max: motif.speedY[1] },
        gravityY: motif.gravityY ?? 0,
        scale: { values: motif.scale, interpolation: 'linear' },
        alpha: { values: motif.alpha.map((a) => Math.min(1, a * night)), interpolation: 'linear' },
        tint: motif.tint.map(cssToNumber),
        blendMode: motif.additive ? 'ADD' : 'NORMAL',
        emitZone: { type: 'random', source: this.source },
      });
      emitter.setDepth(motif.above ? veilDepth + 1 : veilDepth - 1);
      this.layers.push({ motif, emitter, area: 0 });
    }
  }

  get empty(): boolean {
    return this.layers.length === 0;
  }

  /** Keeps the birth zone around the view, and the density steady when the zoom changes. Call it from the scene's update. */
  follow(camera: Phaser.Cameras.Scene2D.Camera): void {
    const width = camera.displayWidth * 1.15;
    const height = camera.displayHeight * 1.15;
    this.zone.setTo(camera.midPoint.x - width / 2, camera.midPoint.y - height / 2, width, height);
    const area = width * height;
    for (const layer of this.layers) {
      if (layer.area !== 0 && Math.abs(area - layer.area) / layer.area < 0.08) continue;
      layer.area = area;
      layer.emitter.setFrequency(emitInterval(layer.motif, area, this.touch), 1);
      layer.emitter.maxAliveParticles = aliveCount(layer.motif, area, this.touch) * 2;
    }
  }

  /** Fills the view at once, so the place does not start empty. */
  warmUp(camera: Phaser.Cameras.Scene2D.Camera): void {
    this.follow(camera);
    for (const { motif, emitter } of this.layers) emitter.fastForward((motif.lifespan[0] + motif.lifespan[1]) / 2);
  }

  destroy(): void {
    for (const { emitter } of this.layers) emitter.destroy();
    this.layers.length = 0;
  }
}
