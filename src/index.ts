#!/usr/bin/env node
import { COMMANDS } from "./constants";
import { parseArgs } from "util";
import { isValidCommand, showTitle, showCommandError, showHelp } from "./utils";
import { extract } from "./core/extract";
import { compose } from "./core/compose";

async function run() {
  try {
    const { values, positionals } = parseArgs({
      args: Bun.argv,
      options: {
        help: { type: "boolean" },

        width: { type: "string", short: "w" },
        height: { type: "string", short: "h" },
        prefix: { type: "string", short: "p" },
        output: { type: "string", short: "o" },
        columns: { type: "string", short: "c" },

        ignoreEmpty: { type: "boolean" },
      },
      strict: true,
      allowPositionals: true,
    });

    if (values.help) {
      showHelp();
      return;
    }

    const action = positionals[2];

    if (!action) {
      showTitle();
      return;
    }

    if (!isValidCommand(action)) {
      showCommandError(action);
      process.exit(1);
    }

    switch (action) {
      case COMMANDS.EXTRACT:
        await handleExtractCommand(positionals[3], values);
        break;

      case COMMANDS.COMPOSE:
        await handleComposeCommand(positionals[3], values);
        break;

      case COMMANDS.ATLAS_SHEET:
        await handleAtlasSheetCommand(positionals[3], values);
        break;

      case COMMANDS.ATLAS_TILES:
        await handleAtlasTilesCommand(positionals[3], values);
        break;
    }
  } catch (error: any) {
    console.error(`\n[Error]: ${error.message}`);
    process.exit(1);
  }
}

async function handleAtlasTilesCommand(
  inputDir: string | undefined,
  values: any,
) {
  if (!inputDir) {
    throw new Error("Spécifiez un dossier source.");
  }
}

async function handleComposeCommand(inputDir: string | undefined, values: any) {
  if (!inputDir) {
    throw new Error("Spécifiez un dossier source.");
  }

  const cols = parseInt(values.columns ?? "");

  if (isNaN(cols)) {
    throw new Error("Cols must be valid number (ex: -c 3)");
  }

  const outputFile = values.output ?? "output.png";

  console.log(`\nStarting composition...`);
  console.log(`      Input  : ${inputDir}`);
  console.log(`      Cols   : ${cols}`);
  console.log(`      Output : '${outputFile}'`);

  await compose({
    columns: cols,
    inputDir: inputDir,
    outputFile: outputFile,
  });

  console.log(`\nFinish. See the result at '${outputFile}' file.`);
}

async function handleAtlasSheetCommand() {}

async function handleExtractCommand(
  inputFile: string | undefined,
  values: any,
) {
  if (!inputFile) {
    throw new Error("Missing input file. Usage: extract <file.png>");
  }

  const width = parseInt(values.width ?? "");
  const height = parseInt(values.height ?? "");

  if (isNaN(width) || isNaN(height)) {
    throw new Error(
      "Width and height must be valid numbers (ex: -w 32 -h 32).",
    );
  }

  const outputDir = values.output ?? "./output";
  const prefix = values.prefix ?? "tile";

  console.log(`\nStarting extraction...`);
  console.log(`      Input  : ${inputFile}`);
  console.log(`      Tile   : ${width}x${height}px`);
  console.log(`      Prefix : '${prefix}'`);

  await extract({
    width,
    height,
    prefix: values.prefix ?? "tile",
    inputFile,
    outputDir,
    ignoreEmptyTile: values.ignoreEmpty,
  });

  console.log(`\nFinish. See the result at '${outputDir}' directory.`);
}

run();
