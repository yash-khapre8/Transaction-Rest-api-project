process.env.NODE_OPTIONS = "--experimental-vm-modules";

export default {
  testEnvironment: "node",
  transform: {},
  setupFiles: ["./jest.setup.js"]
};
