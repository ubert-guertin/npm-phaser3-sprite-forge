import { VALID_COMMANDS, TITLE, HELP_DETAILS } from "./constants";
import { type Command } from "./types";
import sharp from "sharp";

export async function sliceTile(
  inputPath: string,
  outputPath: string,
  x: number,
  y: number,
  w: number,
  h: number,
  ignoreEmptyTile: boolean,
) {
  try {
    const tileBuffer = await sharp(inputPath)
      .extract({ left: x, top: y, width: w, height: h })
      .toBuffer();

    const empty = await isTileEmpty(tileBuffer);

    if (empty && ignoreEmptyTile) {
      return;
    }

    await sharp(tileBuffer).toFile(outputPath);
  } catch (err) {
    console.error(`Error while cutting at (${x},${y}):`, err);
  }
}

async function isTileEmpty(tileBuffer: Buffer): Promise<boolean> {
  const { channels } = await sharp(tileBuffer).stats();

  const alpha = channels[3];

  if (!alpha) {
    return false;
  }

  return alpha.max === 0;
}

export function isValidCommand(cmd: string): cmd is Command {
  return VALID_COMMANDS.includes(cmd as Command);
}

export function showTitle() {
  console.log(TITLE);
}

export function showCommandError(msg: string) {
  console.error(`Unknow command: ${msg}`);
}

export function showHelp() {
  console.log(HELP_DETAILS);
}
