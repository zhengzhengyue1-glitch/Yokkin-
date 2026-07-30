import assert from "node:assert/strict";
import { access } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("renders the Yokkin portfolio", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /Yokkin/);
  assert.match(html, /YOKKIN/);
  assert.match(html, /精选项目/);
  assert.match(html, /长城电音节/);
  assert.match(html, /Capabilities/);
  assert.match(html, /精选项目滑动预览/);
  assert.match(
    html,
    /Due to project delivery and copyright restrictions, only proposal concept visuals are shown here\./,
  );
  assert.match(html, /specular-button/);
  assert.match(html, /split-parent/);
  assert.match(html, /dj-static-title/);
  assert.match(html, /dj-video-title/);
  assert.doesNotMatch(html, /text-pressure-title|shuffle-parent/);
  assert.match(html, /hero-video\.mp4/);
  assert.match(html, /contact-video\.mp4/);
  assert.match(html, /Hybrid DJ Set/);
  assert.match(html, /打铁工厂Vol\.11 \| 4 deck Hybird Techno \| 环山公路/);
  assert.match(html, /BV1WpwLz6EDx/);
  assert.match(html, /\/projects\/tomorrowland\.webp/);
  assert.match(html, /xiaohongshu\.com\/user\/profile\/5dc686e50000000001005249/);
  const projectOrder = [
    "Tomorrowland Los Angeles",
    "Cercle Festival, France",
    "长城电音节",
    "永不独行音乐节",
    "《声生不息》广州站",
  ].map((name) => html.indexOf(name));
  assert.ok(projectOrder.every((position) => position >= 0));
  assert.deepEqual(projectOrder, [...projectOrder].sort((a, b) => a - b));
  assert.doesNotMatch(
    html,
    /codex-preview|react-loading-skeleton|\/_vinext\/image|EDC 珠海站|View Works|global-gradual-blur|contact-orbit|Core Fields|class=["'][^"']*\b(?:project-arrow|project-arrows|project-counter|project-number|project-year|hero-index|section-index|timeline)\b[^"']*["']/i,
  );
});

test("ships the required local media", async () => {
  const media = [
    "../public/hero-video.mp4",
    "../public/contact-video.mp4",
    "../public/favicon.png",
    "../public/projects/tomorrowland.webp",
    "../public/projects/interactive-media.webp",
    "../public/projects/never-alone.webp",
    "../public/projects/daolang.webp",
    "../public/projects/cercle.webp",
  ];

  await Promise.all(media.map((path) => access(new URL(path, import.meta.url))));
});
