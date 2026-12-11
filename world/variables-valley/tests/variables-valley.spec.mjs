import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

let browser;
const pageUrl = pathToFileURL(path.resolve("world/variables-valley/index.html")).href;

before(async () => {
  browser = await chromium.launch({ headless: true });
});

after(async () => {
  await browser?.close();
});

async function openPage(viewport = { width: 1280, height: 900 }) {
  const context = await browser.newContext({ viewport });
  const page = await context.newPage();
  await page.goto(pageUrl);
  return { context, page };
}

async function answerChoice(page, index) {
  await page.locator('[data-choice="' + index + '"]').click();
  await page.locator("#submitButton").click();
  assert.match(await page.locator("#taskFeedback").innerText(), /Correct!/);
  await page.locator("#submitButton").click();
}

async function answerText(page, value) {
  await page.locator("#taskAnswer").fill(value);
  await page.locator("#submitButton").click();
  assert.match(await page.locator("#taskFeedback").innerText(), /Correct!/);
  await page.locator("#submitButton").click();
}

test("quests unlock in order; the six Sentinel tasks progress and resume correctly", async () => {
  const { context, page } = await openPage();
  try {
    assert.match(await page.locator("#regionProgress").innerText(), /0 \/ 4/);
    await page.locator('#questList [data-start-quest="names"]').click();
    await answerChoice(page, 1);
    await answerChoice(page, 1);
    await answerText(page, '"valley"');
    assert.equal(await page.locator("#taskBackdrop").isHidden(), true);
    assert.equal(await page.locator('#questList [data-start-quest="operators"]').isEnabled(), true);

    await page.locator('#questList [data-start-quest="operators"]').click();
    await answerChoice(page, 1);
    await answerChoice(page, 2);
    await answerText(page, "+");
    assert.equal(await page.locator('#questList [data-start-quest="types"]').isEnabled(), true);

    await page.locator('#questList [data-start-quest="types"]').click();
    await answerChoice(page, 1);
    await answerChoice(page, 2);
    await page.locator("#taskAnswer").fill("true");
    await page.locator("#submitButton").click();
    assert.match(await page.locator("#taskFeedback").innerText(), /Not quite/);
    await page.locator("#taskAnswer").fill("True");
    await page.locator("#submitButton").click();
    assert.match(await page.locator("#taskFeedback").innerText(), /Correct!/);
    await page.locator("#submitButton").click();
    assert.equal(await page.locator("#bossButton").isEnabled(), true);

    await page.locator("#bossButton").click();
    assert.match(await page.locator("#taskEyebrow").innerText(), /STAGE 1/);
    assert.match(await page.locator("#taskTitle").innerText(), /Choose the assignment/);
    await answerChoice(page, 1);
    assert.match(await page.locator("#taskTitle").innerText(), /Set the starting value/);
    await answerText(page, "9");
    assert.match(await page.locator("#taskEyebrow").innerText(), /STAGE 2/);
    assert.match(await page.locator("#taskTitle").innerText(), /Predict the final value/);

    await page.keyboard.press("Escape");
    assert.equal(await page.locator("#taskBackdrop").isHidden(), true);
    await page.locator("#bossButton").click();
    assert.match(await page.locator("#taskEyebrow").innerText(), /STAGE 2/);
    assert.match(await page.locator("#taskTitle").innerText(), /Predict the final value/);

    await answerText(page, "9");
    assert.match(await page.locator("#taskTitle").innerText(), /Choose the operator/);
    await answerChoice(page, 2);
    assert.match(await page.locator("#taskEyebrow").innerText(), /STAGE 3/);
    assert.match(await page.locator("#taskTitle").innerText(), /Classify the values/);
    await answerChoice(page, 1);
    assert.match(await page.locator("#taskTitle").innerText(), /Restore the label/);
    await answerText(page, '"Core"');

    assert.equal(await page.locator("#taskBackdrop").isHidden(), true);
    assert.match(await page.locator("#bossButton").innerText(), /Guardian overcome/);
    assert.equal(await page.locator("#bossButton").isDisabled(), true);

    await page.locator("#resetDemo").click();
    assert.match(await page.locator("#regionProgress").innerText(), /0 \/ 4/);
    assert.equal(await page.locator("#bossButton").isDisabled(), true);
    assert.equal(await page.locator('#questList [data-start-quest="names"]').isEnabled(), true);
  } finally {
    await context.close();
  }
});

test("incorrect answers, hints, retries, and Escape behave correctly", async () => {
  const { context, page } = await openPage();
  try {
    await page.locator('#questList [data-start-quest="names"]').click();
    await page.locator('[data-choice="0"]').click();
    await page.locator("#submitButton").click();
    assert.match(await page.locator("#taskFeedback").innerText(), /Not quite/);

    await page.locator("#hintButton").click();
    assert.match(await page.locator("#hintLine").innerText(), /Pip's hint/);

    await page.locator('[data-choice="1"]').click();
    await page.locator("#submitButton").click();
    assert.match(await page.locator("#taskFeedback").innerText(), /Correct!/);

    await page.keyboard.press("Escape");
    assert.equal(await page.locator("#taskBackdrop").isHidden(), true);
    assert.match(await page.locator("#regionProgress").innerText(), /0 \/ 4/);
  } finally {
    await context.close();
  }
});

test("arrival and NPC interactions work and the layout fits a narrow viewport", async () => {
  const { context, page } = await openPage({ width: 360, height: 800 });
  try {
    await page.locator('[data-talk="arrival"]').click();
    assert.match(await page.locator("#dialogueText").innerText(), /Arrival Meadow/);
    await page.locator('[data-npc="mira"]').click();
    assert.match(await page.locator("#dialogueText").innerText(), /variable/i);

    const overflow = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: window.innerWidth
    }));
    assert.ok(
      overflow.documentWidth <= overflow.viewportWidth,
      "Horizontal overflow: document " + overflow.documentWidth + "px, viewport " + overflow.viewportWidth + "px"
    );

    await mkdir("test-results", { recursive: true });
    await page.screenshot({ path: "test-results/variables-valley-mobile.png", fullPage: true });
  } finally {
    await context.close();
  }
});
