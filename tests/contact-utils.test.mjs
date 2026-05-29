import assert from "node:assert/strict";
import { paginateContacts, sortContacts } from "../src/contact-utils.js";

const fixtures = [
  { name: "Beta", email: "beta@example.com", company: "B Co", lastUpdated: "2026-05-01T00:00:00Z" },
  { name: "Alpha", email: "alpha@example.com", company: "A Co", lastUpdated: "2026-05-03T00:00:00Z" },
  { name: "Gamma", email: "gamma@example.com", company: "C Co", lastUpdated: "2026-05-02T00:00:00Z" }
];

assert.deepEqual(
  sortContacts(fixtures, "name", "asc").map((contact) => contact.name),
  ["Alpha", "Beta", "Gamma"],
  "sorts contact names ascending"
);

assert.deepEqual(
  sortContacts(fixtures, "lastUpdated", "desc").map((contact) => contact.name),
  ["Alpha", "Gamma", "Beta"],
  "sorts last updated dates descending"
);

assert.deepEqual(
  paginateContacts(fixtures, 2, 2),
  {
    rows: [fixtures[2]],
    page: 2,
    pageSize: 2,
    totalPages: 2,
    totalRows: 3,
    rangeStart: 3,
    rangeEnd: 3
  },
  "paginates contacts and reports row range"
);

assert.equal(paginateContacts(fixtures, 99, 2).page, 2, "clamps page to the last page");
assert.equal(paginateContacts([], 1, 5).rangeStart, 0, "empty pagination has zero range start");

console.log("contact utilities: ok");
