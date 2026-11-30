module.exports = {
  testEnvironment: "jsdom",
  setupFilesAfterEnv: ["<rootDir>/src/setupTests.js"],
  moduleNameMapper: { "\\.(css|svg|png|jpg)$": "<rootDir>/src/styleMock.js" },
};