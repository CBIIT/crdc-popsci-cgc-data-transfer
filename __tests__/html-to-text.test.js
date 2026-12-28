const { execFileSync } = require("node:child_process");

test("html-to-text works with the patched domutils dependency", () => {
  const output = execFileSync(process.execPath, [
    "-e",
    `
      const { convert } = require("html-to-text");
      process.stdout.write(convert(
        '<h1>Title</h1><p>Hello <strong>world</strong> &amp; all.</p><ul><li>One</li><li>Two</li></ul>'
      ));
    `,
  ], { encoding: "utf8" });

  expect(output).toBe("TITLE\n\nHello world & all.\n\n * One\n * Two");
});
