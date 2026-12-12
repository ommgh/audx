# @audio-ui/utils 0.0.4 (vendored)

`@audio-ui/react@0.0.7` depends on `@audio-ui/utils@latest`, but that package
has been removed from the npm registry, so a clean `bun install` fails with a
404. This is the published 0.0.4 build, unchanged, wired in through
`overrides` in the root `package.json`.

- Source: https://github.com/ouestlabs/audio-ui/tree/main/packages/utils
- License: MIT (see `package.json`)

Remove this folder and the override once `@audio-ui/react` is upgraded to a
version that depends on `@audio-ui/core` instead (0.2.0+).
