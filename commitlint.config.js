module.exports = {
    extends: ['@commitlint/config-conventional'],
    rules: {
        'type-enum': [2, 'always', ['feat', 'fix', 'docs', 'style', 'refactor', 'perf', 'test', 'chore', 'revert', 'build', 'ci']],
        'type-case': [0, 'always', ['lower-case', 'kebab-case', 'pascal-case', 'camel-case']],
    }
}
