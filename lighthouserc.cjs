module.exports = {
  ci: {
    collect: {
      url: ["http://127.0.0.1:3000/"],

      startServerCommand:
        "npm run build && npm run start -- --hostname 127.0.0.1",

      startServerReadyPattern: "Ready",

      numberOfRuns: 3,
      settings: {
        preset: "desktop",
      },
    },

    upload: {
      target: "filesystem",
      outputDir: "./lighthouse-reports",
    },

    assert: {
      assertions: {
        "categories:performance": ["error", { minScore: 0.9 }],

        "categories:accessibility": ["error", { minScore: 0.9 }],

        "categories:best-practices": ["error", { minScore: 0.9 }],

        "categories:seo": ["error", { minScore: 0.9 }],
      },
    },
  },
};
