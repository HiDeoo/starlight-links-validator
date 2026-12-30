import { expect, test } from 'vitest'

import { renderJsonReport } from '../src/reporters/json'

import { createTestReporterInput } from './utils'

test('renders JSON report', () => {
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

  expect(renderJsonReport(report)).toMatchInlineSnapshot(`
    {
      "errorCount": 4,
      "errorFileCount": 2,
      "errors": [
        {
          "docsPath": "index.md",
          "documentationUrl": "https://example.com/errors/invalid-link/",
          "link": "/missing/",
          "message": "invalid link",
          "position": {
            "column": 1,
            "line": 1,
          },
        },
        {
          "docsPath": "test.md",
          "documentationUrl": "https://example.com/errors/invalid-link/",
          "link": "/docs/test-a",
          "message": "invalid link",
          "position": {
            "column": 1,
            "line": 1,
          },
        },
        {
          "docsPath": "test.md",
          "documentationUrl": "https://example.com/errors/invalid-link/",
          "link": "/docs/test-a",
          "message": "invalid link",
          "position": {
            "column": 15,
            "line": 1,
          },
        },
        {
          "docsPath": "test.md",
          "documentationUrl": "https://example.com/errors/invalid-link/",
          "link": "/docs/test-b",
          "message": "invalid link",
          "position": {
            "column": 1,
            "line": 2,
          },
        },
      ],
    }
  `)
})
