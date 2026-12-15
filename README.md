# Playwright bug reproductions

Minimal reproductions for Playwright bug reports. Run `npm install` and `npx playwright install chromium` at the root, then follow the steps in the linked issue from inside each folder.

- `01-exact-alias`: A wildcard tsconfig path can override an exact import alias
- `02-active-button`: toMatchAriaSnapshot accepts [active] on an unfocused button
- `03-module-extensions`: Test discovery skips tsconfig paths for .mts and .cts imports
- `04-pending-property`: toHaveJSProperty stops retrying when a parent property is null
- `05-project-filter`: Clicking a project name with an apostrophe hides its own tests
- `06-link-destination`: A generated ARIA snapshot accepts a changed link destination
- `07-empty-name`: ARIA snapshots match a named button against an explicit empty name
- `08-json-field`: toHaveJSProperty throws when a JSON object has a valueOf field
- `09-junit-xml`: JUnit output containing U+FFFF cannot be parsed after a passing test
