import sharp from "sharp";
import { readdir } from "node:fs/promises";
import { join } from "path";
import type { ComposeOptions } from "../types";

export async function compose(options: ComposeOptions) {
  const { columns, inputDir, outputFile } = options;

  const files = await readdir(inputDir);
  const images = files.filter((f) => /\.(png|jpg|jpeg)$/i.test(f)).sort();

  if (images.length === 0) {
    throw new Error("Images not found (Is an empty directory ?)");
  }

  const firstImage = sharp(join(inputDir, files[0] as string));
  const { width, height } = await firstImage.metadata();

  if (!width || !height) {
    throw new Error("Cannot read the file dimensions.");
  }

  const rows = Math.ceil(files.length / columns);
  const canvasWidth = columns * width;
  const canvasHeight = rows * height;

  const compositeList = files.map((file, index) => {
    const col = index % columns;
    const row = Math.floor(index / columns);

    return {
      input: join(inputDir, file),
      left: col * width,
      top: row * height,
    };
  });

  await sharp({
    create: {
      width: canvasWidth,
      height: canvasHeight,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    },
  })
    .composite(compositeList)
    .png()
    .toFile(outputFile);
}
