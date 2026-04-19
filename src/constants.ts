export const TITLE = String.raw`
 _____         _ _            _____                 
|   __|___ ___|_| |_ ___     |   __|___ ___ ___ ___ 
|__   | . |  _| |  _| -_|    |   __| . |  _| . | -_|
|_____|  _|_| |_|_| |___|    |__|  |___|_| |_  |___|
      |_|                                  |___|    
                 - Ubert Guertin -


Forge assets, not frustration. 
The zero-config pipeline for Phaser 3 developers.

- SLICE   | Break messy sheets into clean tiles.
- STITCH  | Combine individual frames into perfect sheets.
- FORGE   | Generate optimized Atlas & JSON for Phaser 3.

Usage: phaser3-sprite-forge --help
`;

export const HELP_DETAILS = String.raw`
  This is the guide for phaser3-sprite-forge

  compose <directory> -c <number of columns>
  extract <file> -w <width> -h <height> -p <tile prefix>
`;

export const VALID_COMMAND = ["atlas-from-sheet", "atlas-from-tiles"];

export const COMMANDS = {
  ATLAS_SHEET: "atlas-sheet",
  ATLAS_TILES: "atlas-tiles",
  COMPOSE: "compose",
  EXTRACT: "extract",
} as const;

export type Command = (typeof COMMANDS)[keyof typeof COMMANDS];
export const VALID_COMMANDS = Object.values(COMMANDS);
