#!/usr/bin/env ts-node

/**
 * Umbrella Breakup Excuse Generator
 * Generates the funniest one-sentence excuse for why an umbrella broke in the rain.
 */

const adjectives = [
  "existentially exhausted",
  "dramatic",
  "melodramatic",
  "deeply emotional",
  "spiritually fragile",
  "chronically pessimistic",
  "moody",
  "socially anxious",
  "dazed"
];

const subjects = [
  "My umbrella",
  "This collapsible nylon emotional support device",
  "My poor canopy of lies",
  "That pathetic dome of fabric",
  "My overpriced rain shield"
];

const events = [
  "decided that staying dry was a capitalist construct and inverted itself with theatrical flair.",
  "saw a menacing pigeon overhead and surrendered its structural integrity out of sheer panic.",
  "chose to undergo a sudden mid-life crisis upon contact with the first aristocratic raindrop.",
  "remembered it had outstanding library books and spontaneously disassembled to avoid responsibility.",
  "perceived the sheer humidity of the atmosphere as a personal insult and turned inside out in protest."
];

function getRandomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateExcuse() {
  const subj = getRandomItem(subjects);
  const adj = getRandomItem(adjectives);
  const ev = getRandomItem(events);
  return `${subj}, feeling ${adj}, ${ev}`;
}

if (require.main === module) {
  console.log(generateExcuse());
}

module.exports = { generateExcuse };

