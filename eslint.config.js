//@ts-check
import { defineConfig } from "eslint/config";
import js from "@eslint/js";
import jsdoc from "eslint-plugin-jsdoc";

export default defineConfig([
  {
    ignores: ["_site/**"]
  },
  {
    files: ["**/*.js", "**/*.mjs"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        // Browser globals
        window: "readonly",
        document: "readonly",
        navigator: "readonly",
        console: "readonly"
      }
    },
    plugins: {
      jsdoc
    },
    rules: {
      ...js.configs.recommended.rules,
      ...jsdoc.configs["flat/recommended"].rules,
      "arrow-parens": ["warn", "as-needed"],
      "block-scoped-var": "warn",
      "class-methods-use-this": "warn",
      curly: ["warn", "multi"],
      "no-extra-bind": "warn",
      "no-extra-parens": "off",
      "no-lonely-if": "warn",
      "no-multiple-empty-lines": "warn",
      "no-shadow": "warn",
      "no-tabs": "warn",
      "no-template-curly-in-string": "warn",
      "no-trailing-spaces": "off",
      "no-undef": "warn",
      "no-unused-vars": "warn",
      "no-useless-computed-key": "warn",
      "no-useless-concat": "warn",
      "no-useless-return": "warn",
      "no-var": "warn",
      "operator-assignment": "warn",
      "prefer-arrow-callback": "warn",
      "prefer-template": "warn",
      semi: "warn",
      yoda: "warn",
      "jsdoc/check-alignment": "warn",
      "jsdoc/check-indentation": "warn",
      "jsdoc/check-line-alignment": "warn",
      "jsdoc/require-hyphen-before-param-description": ["warn", "always"],
      "jsdoc/tag-lines": ["warn", "never"],
      "jsdoc/ts-no-empty-object-type": "off",
      "jsdoc/require-jsdoc": "off",
      "jsdoc/require-returns": "off",
      "jsdoc/require-returns-type": "off",
      "jsdoc/require-property-description": "off",
      "jsdoc/require-param-description": "off",
      "jsdoc/require-returns-description": "off",
      "jsdoc/no-undefined-types": "off"
    }
  },
  {
    files: ["**/*.cjs"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "commonjs",
      globals: {
        // Node globals for CommonJS
        process: "readonly",
        Buffer: "readonly",
        __dirname: "readonly",
        __filename: "readonly",
        setImmediate: "readonly",
        clearImmediate: "readonly",
        require: "readonly",
        module: "readonly",
        exports: "readonly",
        console: "readonly"
      }
    },
    plugins: {
      jsdoc
    },
    rules: {
      ...js.configs.recommended.rules,
      ...jsdoc.configs["flat/recommended"].rules,
      "arrow-parens": ["warn", "as-needed"],
      "block-scoped-var": "warn",
      "class-methods-use-this": "warn",
      curly: ["warn", "multi"],
      "no-extra-bind": "warn",
      "no-extra-parens": "off",
      "no-lonely-if": "warn",
      "no-multiple-empty-lines": "warn",
      "no-shadow": "warn",
      "no-tabs": "warn",
      "no-template-curly-in-string": "warn",
      "no-trailing-spaces": "off",
      "no-undef": "warn",
      "no-unused-vars": "warn",
      "no-useless-computed-key": "warn",
      "no-useless-concat": "warn",
      "no-useless-return": "warn",
      "no-var": "warn",
      "operator-assignment": "warn",
      "prefer-arrow-callback": "warn",
      "prefer-template": "warn",
      semi: "warn",
      yoda: "warn",
      "jsdoc/check-alignment": "warn",
      "jsdoc/check-indentation": "warn",
      "jsdoc/check-line-alignment": "warn",
      "jsdoc/require-hyphen-before-param-description": ["warn", "always"],
      "jsdoc/tag-lines": ["warn", "never"],
      "jsdoc/ts-no-empty-object-type": "off",
      "jsdoc/require-jsdoc": "off",
      "jsdoc/require-returns": "off",
      "jsdoc/require-returns-type": "off",
      "jsdoc/require-property-description": "off",
      "jsdoc/require-param-description": "off",
      "jsdoc/require-returns-description": "off",
      "jsdoc/no-undefined-types": "off"
    }
  }
]);
