import assert from "node:assert/strict";
import { before, describe, it, mock } from "node:test";
import { formatDate } from "./date-format";

describe("formatDate", () => {
  before(() =>
    mock.timers.enable({
      apis: ["Date"],
      now: new Date("2026-04-04T04:44:44.444Z"),
    }),
  );
  it("should format a date", () => {
    const date = new Date("2022-01-01");
    const formattedDate = formatDate(date);
    assert.equal(formattedDate, "01/01/2022");
  });
  it("should format a recent date", () => {
    const date = new Date();
    const formattedDate = formatDate(date);
    assert.equal(formattedDate, "Aujourd’hui à 06:44");
  });
  it("should format a date after midnight in Paris as today", () => {
    const date = new Date("2026-04-03T22:30:00.000Z");
    const formattedDate = formatDate(date);
    assert.equal(formattedDate, "Aujourd’hui à 00:30");
  });
  it("should format a yesterday date", () => {
    const date = new Date("2026-04-03T04:44:44.444Z");
    const formattedDate = formatDate(date);
    assert.equal(formattedDate, "Hier à 06:44");
  });
  it("should format a date of the last six days with its weekday", () => {
    const date = new Date("2026-03-29T10:00:00.000Z");
    const formattedDate = formatDate(date);
    assert.equal(formattedDate, "dimanche dernier à 12:00");
  });
  it("should format a date of seven days ago as a date", () => {
    const date = new Date("2026-03-28T10:00:00.000Z");
    const formattedDate = formatDate(date);
    assert.equal(formattedDate, "28/03/2026");
  });
});
