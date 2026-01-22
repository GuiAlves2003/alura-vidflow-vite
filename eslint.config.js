import js from "@eslint/js";

export default [
    {
        ignores: ["node_modules/**"],
    },
    {
        files: ["**/*.js"],
        languageOptions: {
            ecmaVersion: "latest",
            sourceType: "module",
            globals: {
                console: "readonly",
                window: "readonly",
                document: "readonly",
                fetch: "readonly",
            },
        },
        rules: {
            ...js.configs.recommended.rules,
            semi: ["error", "always"],
            quotes: ["error", "double"],
            indent: ["error", 4],
            "no-unused-vars": "warn",
            "no-console": "off",
        },
    },
];
