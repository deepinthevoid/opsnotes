import { test, expect } from "@playwright/test";

test("home shows latest notes grid", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Ops Notes" })).toBeVisible();

  const cards = page.locator(".latest .post-list li");
  const count = await cards.count();
  expect(count).toBeGreaterThan(0);
  expect(count).toBeLessThanOrEqual(6);
});

test("blog index renders a grid of posts", async ({ page }) => {
  await page.goto("/blog/");
  await expect(page.getByRole("heading", { name: "Blog", level: 1 })).toBeVisible();
  await expect(page.locator(".post-list")).toBeVisible();
  await expect(page.locator(".post-list li").first()).toBeVisible();
});

test("post page renders from blog list", async ({ page }) => {
  await page.goto("/blog/");
  const firstPost = page.locator(".post-list h2 a").first();
  const title = await firstPost.textContent();
  await firstPost.click();
  await expect(page.locator("article.post > h1")).toHaveText(title ?? "");
});

test("tags index and tag page render", async ({ page }) => {
  await page.goto("/tags/");
  await expect(page.getByRole("heading", { name: "Tags" })).toBeVisible();

  const firstTag = page.locator(".tag-list a").first();
  await firstTag.click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Tag:");
});

test("rss feed is available", async ({ request }) => {
  const response = await request.get("/rss.xml");
  expect(response.ok()).toBeTruthy();
  const body = await response.text();
  expect(body).toContain("<rss");
});
