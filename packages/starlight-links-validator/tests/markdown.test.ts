import { expect, test, vi } from 'vitest'

import { renderMarkdownReport } from '../src/reporters/markdown'

import { createTestReporterInput } from './utils'

test('renders Markdown report', () => {
  vi.stubEnv('GITHUB_REPOSITORY', '')

  const { report } = createTestReporterInput([
    { filePath: 'index.md', issues: [{ link: '/missing/' }] },
    {
      filePath: 'test.md',
      issues: [
        {
          link: '/docs/test-a',
          positions: [
            { column: 1, line: 1 },
            { column: 15, line: 1 },
          ],
        },
        { link: '/docs/test-b' },
      ],
    },
  ])

  expect(renderMarkdownReport(report)).toMatchInlineSnapshot(`
    "## Starlight Links Validator

    ❌ **Link validation failed.**

    Found **4** invalid links in **2** files.

    | File | Link | Position | Error |
    | --- | --- | :---: | --- |
    | \`index.md\` | \`/missing/\` | \`1:1\` | [invalid link](https://example.com/errors/invalid-link/) |
    | \`test.md\` | \`/docs/test-a\` | \`1:1\` | [invalid link](https://example.com/errors/invalid-link/) |
    | \`test.md\` | \`/docs/test-a\` | \`1:15\` | [invalid link](https://example.com/errors/invalid-link/) |
    | \`test.md\` | \`/docs/test-b\` | \`2:1\` | [invalid link](https://example.com/errors/invalid-link/) |
    "
  `)
})
