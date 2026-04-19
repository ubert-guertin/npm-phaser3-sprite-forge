import sharp from "sharp";
import { join } from "path";
import { mkdir } from "node:fs/promises";
import { type ExtractOptions } from "../types";
import { sliceTile } from "../utils";

export async function extract(options: ExtractOptions) {
  const { width, height, prefix, inputFile, outputDir, ignoreEmptyTile } =
    options;

  await mkdir(outputDir, { recursive: true });

  const image = sharp(inputFile);
  const metadata = await image.metadata();

  if (!metadata.width || !metadata.height) {
    throw new Error("Error while reading image dimmensions.");
  }

  const cols = Math.floor(metadata.width / width);
  const rows = Math.floor(metadata.height / height);

  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const posX = x * width;
      const posY = y * height;
      const fileName = `${prefix || "tile"}_${x}_${y}.png`;
      const outputPath = join(outputDir, fileName);

      await sliceTile(
        inputFile,
        outputPath,
        posX,
        posY,
        width,
        height,
        ignoreEmptyTile,
      );
    }
  }
}
