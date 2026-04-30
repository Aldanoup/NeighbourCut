import nextVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = [
  ...nextVitals,
  {
    ignores: ["coverage/**", "playwright-report/**", "test-results/**", "node_modules/**"]
  }
];

export default eslintConfig;
