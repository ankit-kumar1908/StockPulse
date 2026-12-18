module.exports = {
  apps: [
    {
      name: "stockpulse",
      script: "npm",
      args: "run dev",
      env: {
        NODE_ENV: "development",
      },
    },
  ],
};
