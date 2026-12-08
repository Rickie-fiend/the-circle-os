import { createReliefImprintRecipe } from "../../app/os/home/imprint-relief-recipe.js";
import { gzipSync } from "node:zlib";
import { encodeStrandMap } from "../../app/os/home/imprint-strand-raster.js";
import groups from "../../app/os/home/imprint-strand-layout.json" with { type: "json" };
import sharp from "sharp";

export async function generateReliefFixture() {
  const recipe = await createReliefImprintRecipe({
    inputVersion: 3, name: "Maya", birthday: "2000-02-29",
    answers: { situations: ["Studying"], pastEffort: { kind: "nothing-comes-to-mind" },
      wantedChanges: [{ choice: "I’m not sure yet" }], primaryFocus: "" },
  });
  const draft = {
    step: 13, name: "Maya", birthday: "2000-02-29", situations: ["Studying"],
    experienceAnswers: [{ category: "Nothing comes to mind yet", description: "", status: "" }],
    beforeWantedChange: 3, direction: { selected: ["I’m not sure yet"], details: {}, focus: "", wake: "07:00", bed: "23:00" },
    habit: { path: "Start a new habit", suggestion: "Read one page", cue: "Before bed",
      customAction: "", existingAction: "", customCue: "", confirmed: null },
    feeling: 4, feelingSaved: false, imprintRecipe: recipe, imprintFinished: false,
  };
  const image = await sharp({ create: { width: 2, height: 3, channels: 4, background: "#c7bdad" } }).webp().toBuffer();
  const art = { bone: "data:image/webp;base64," + image.toString("base64"), groups, width: 2, height: 3,
    coordinates: gzipSync(encodeStrandMap(Uint32Array.of(2, 3, 0, 0))).toString("base64") };
  return { draft, art };
}
