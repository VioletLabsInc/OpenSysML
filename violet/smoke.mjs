// Converts a model through the published client, with $OPENSYSML_BINARY naming the build to test.
import assert from "node:assert/strict";
import { connect, SourceDocument } from "@openmbee/opensysml";

const connection = await connect({ requireCapabilities: ["parse_sources", "convert_compact"] });
const model = await connection.parseSources([
  SourceDocument.inline(
    "smoke.sysml",
    "package P { private import ScalarValues::*; part def Car { attribute mass : Real = 2.5; } part car : Car; }",
  ),
]);
assert.equal(model.hasErrors, false);
const conversion = await model.convert("api-json", {
  compact: true,
  omitDerived: true,
  keepDerived: ["qualifiedName"],
});
const names = JSON.parse(conversion.content).elements.map((element) => element.qualifiedName);
assert.ok(names.includes("P::Car::mass"), names.join(", "));
await model.close();
await connection.close();
console.log("converted", names.filter(Boolean).join(", "));
process.exit(0);
