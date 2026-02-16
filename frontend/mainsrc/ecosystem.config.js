module.exports = {
  apps: [{
    name: "SwagGold",
    script: "./server.js",
    log: './logs/combined.outerr.log',
    error_file: "./logs/error.log",
    watch: true,
    ignore_watch: ["logs/*", "public/*"],
    env: {
      NODE_ENV: "local",
      PORT: 3002
    },
    env_devel: {
      NODE_ENV: "devel",
      PORT: 6573
    }
  }]
}
