import { COMMANDS } from "./constants";

export type Command = (typeof COMMANDS)[keyof typeof COMMANDS];

export interface ExtractOptions {
  width: number;
  height: number;
  prefix: string;
  inputFile: string;
  outputDir: string;
  ignoreEmptyTile: boolean;
}

export interface ComposeOptions {
  columns: number;
  inputDir: string;
  outputFile: string;
}

export interface SpriteFrame {
  name: string;
  buffer: Buffer;
  width: number;
  height: number;
}
