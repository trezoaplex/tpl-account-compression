module.exports = {
    extends: ['turbo', '@trezoa/eslint-config-trezoa', '@trezoa/eslint-config-trezoa/jest'],
    overrides: [
        {
            files: ['tests/**.ts'],
            rules: {
                'no-empty': ['error', { allowEmptyCatch: true }],
            },
        },
    ],
    root: true,
};
