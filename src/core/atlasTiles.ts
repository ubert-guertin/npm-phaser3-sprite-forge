import sharp from "sharp";
import { writeFile } from "node:fs/promises";
import type { SpriteFrame } from "../types";

interface AtlasResult {
  frames: Record<string, any>;
  compositeList: any[];
}

export async function createAtlas(
  images: SpriteFrame[],
  columns: number,
  outputName: string,
) {
  const frames: Record<string, any> = {};
  const compositeList = [];

  const spriteW = images[0]?.width;
  const spriteH = images[0]?.height;
  const rows = Math.ceil(images.length / columns);

  const canvasW = columns * spriteW;
  const canvasH = rows * spriteH;

  images.forEach((sprite, index) => {
    const col = index % columns;
    const row = Math.floor(index / columns);
    const x = col * spriteW;
    const y = row * spriteH;

    frames[sprite.name] = {
      frame: { x, y, w: spriteW, h: spriteH },
      rotated: false,
      trimmed: false,
      spriteSourceSize: { x: 0, y: 0, w: spriteW, h: spriteH },
      sourceSize: { w: spriteW, h: spriteH },
    };

    compositeList.push({
      input: sprite.buffer,
      left: x,
      top: y,
    });
  });

  await sharp({
    create: {
      width: canvasW,
      height: canvasH,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    },
  })
    .composite(compositeList)
    .png()
    .toFile(`${outputName}.png`);

  const atlasData = {
    frames,
    meta: {
      app: "Phaser3-Sprite-Forge",
      image: `${outputName}.png`,
      format: "RGBA8888",
      size: { w: canvasW, h: canvasH },
      scale: "1",
    },
  };

  await writeFile(`${outputName}.json`, JSON.stringify(atlasData, null, 2));
}
