import test from "node:test";
import assert from "node:assert/strict";
import { getProjectInfo } from "../src/index.js";

test("project bootstrap returns valid metadata", () => {
  const info = getProjectInfo();
  assert.ok(info.name.length > 0);
  assert.equal(info.status, "bootstrapped");
});
