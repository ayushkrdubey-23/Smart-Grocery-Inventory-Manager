import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/**/*.test.js"],
    hookTimeout: 60000,
    testTimeout: 30000,
  },
  optimizeDeps: {
    include: ["jsonwebtoken", "bcryptjs", "mongoose"],
  },
});
