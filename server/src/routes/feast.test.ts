import { describe, it } from "node:test"
import assert from "node:assert/strict"
import { parseUniversalisMass } from "./feast.js"

describe ( "parseUniversalisMass", ( ) => {
  it ( "reads a plain JSON callback", ( ) => {
    const mass = parseUniversalisMass (
      "universalisCallback({\"Mass_G\":{\"text\":\"<div>Stay awake</div>\",\"source\":\"Mark 13\"}});"
    )
    assert.equal ( mass [ "Mass_G" ]?.text, "<div>Stay awake</div>" )
    assert.equal ( mass [ "Mass_G" ]?.source, "Mark 13" )
  } )

  it ( "expands split/join reading strings before parsing", ( ) => {
    const payload = [
      "universalisCallback({\"Mass_R1\":{\"text\":",
      "\"You, O <span1Lord</span>, ar6ou7Father\"",
      ".split(7).join(\"r \").split(6).join(\"e \").split(1).join(\" style='font-style: italic'>\")",
      "},\"Mass_G\":{\"text\":\"Stay awake\"}});"
    ].join ( "" )
    const mass = parseUniversalisMass ( payload )
    assert.equal (
      mass [ "Mass_R1" ]?.text,
      "You, O <span style='font-style: italic'>Lord</span>, are our Father"
    )
    assert.equal ( mass [ "Mass_G" ]?.text, "Stay awake" )
  } )
} )
