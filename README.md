# Vitest skips stories from `node_modules` that are listed in `stories`

Storybook 11.1.2, React + Vite, `@storybook/addon-vitest` with Vitest 5.0.5.

`.storybook/main.js` lists the stories of the app and the stories of an installed package:

```js
stories: ['../src/**/*.stories.jsx', '../node_modules/@my/ds/**/*.stories.js'],
```

- `App/Own` is a story of the app. It passes.
- `DS/Button` comes from the package `@my/ds`. Its test fails on purpose, so it is easy to see if Vitest runs it.

The change from [#37368](https://github.com/storybookjs/storybook/pull/37368) is merged but not released yet, so this repository adds it to 11.1.2 as a pnpm patch.

## Steps

1. `pnpm install`
2. `pnpm exec playwright install chromium`
3. `pnpm test`: only `App/Own` runs, and the exit code is 0.
4. Remove `patchedDependencies` from `pnpm-workspace.yaml`, then run `pnpm install` and `pnpm test` again: `DS/Button` runs and fails, and the exit code is 1.

In both cases `pnpm build-storybook` lists `DS/Button` in the sidebar.
