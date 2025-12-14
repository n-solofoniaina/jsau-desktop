import { readJson } from "@12110636/jsau-npmpackage";

async function demo() {
  try {
    await readJson("/tmp/test.json");
  } catch (e) {
    console.log(e);
  }
}

demo();

