export { tsdownConfig as default }

/** */

/** @type {import('tsdown').UserConfig[]} */
const tsdownConfig = [
  {
    entry: {
      index: './src/index.ts',
      'tokens/*': [
        './src/tokens/*.ts',
        '!./src/tokens/*.spec.ts',
        '!./src/tokens/*.spec-d.ts',
      ],
      'utilities/*': [
        './src/utilities/*.ts',
        '!./src/utilities/*.spec.ts',
        '!./src/utilities/*.spec-d.ts',
      ],
    },

    dts: {
      tsconfig: 'tsconfig.build.json',
    },

    deps: {
      onlyBundle: [],
    },

    fixedExtension: false,
  },

  {
    entry: {
      env: './src/env.ts',
    },

    dts: {
      tsconfig: 'tsconfig.build.json',
    },

    deps: {
      onlyBundle: [],
    },

    fixedExtension: false,
    minify: true,

    copy: [
      {
        from: 'src/index.css',
        to: 'dist/',
      },
    ],
  },
]

//
