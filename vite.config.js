export { viteConfig as default }

/** @type {import("vite").UserConfigFn} */
const viteConfig = async () => {
  const tokens = await readdir(path.resolve(import.meta.dirname, 'src/tokens/'))
  const utilities = await readdir(
    path.resolve(import.meta.dirname, 'src/utilities/'),
  )

  return {
    plugins: [
      stylex.vite({
        aliases: {
          '#/*': path.resolve(import.meta.dirname, './src/*'),
        },
        useCSSLayers: true,
      }),
      //
    ],

    resolve: {
      alias: {
        '#/*': path.resolve(import.meta.dirname, './src/*'),
      },
    },

    build: {
      outDir: 'test-build/',
      minify: false,
      lib: {
        formats: ['es'],
        entry: Object.fromEntries(
          [
            // ['index', './src/index.ts'],

            ...utilities
              .filter(
                (name) =>
                  name.endsWith('.ts') &&
                  !name.endsWith('.spec.ts') &&
                  !name.endsWith('.spec-d.ts'),
              )
              .map((name) => [
                `utilities/${name.replaceAll('.ts', '')}`,
                `./src/utilities/${name}`,
              ]),

            ...tokens
              .filter(
                (name) =>
                  name.endsWith('.ts') &&
                  !name.endsWith('.spec.ts') &&
                  !name.endsWith('.spec-d.ts'),
              )
              .map((name) => [
                `tokens/${name.replaceAll('.ts', '')}`,
                `./src/tokens/${name}`,
              ]),
          ].map(([key, value]) => [
            key,
            path.resolve(
              import.meta.dirname,
              // @ts-expect-error
              value,
            ),
          ]),
        ),
      },
    },
  }
}

import path from 'node:path'
import { readdir } from 'node:fs/promises'
import stylex from '@stylexjs/unplugin'
//
