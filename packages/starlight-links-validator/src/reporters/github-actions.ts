import { appendFileSync } from 'node:fs'

import { makeMarkdownCodeBlock } from '../libs/text'
import type { Reporter, ValidationReport } from '../reporters'

import { renderMarkdownErrorTable, renderMarkdownReport } from './markdown'

export const gitHubActionsReporter: Reporter = {
  name: 'GitHub Actions',
  report(report, { options }) {
    if (!options.reporters.githubActions) return

    const outputPath = process.env['GITHUB_OUTPUT']

    if (outputPath) {
      appendFileSync(outputPath, `link_validation_failed=${report.hasErrors}\n`, 'utf8')
    }

    // Only write the step summary if there are errors.
    if (!report.hasErrors) return

    const summaryPath = process.env['GITHUB_STEP_SUMMARY']
    if (!summaryPath) return

    appendFileSync(summaryPath, renderGitHubActionsReport(report), 'utf8')
  },
}

function renderGitHubActionsReport(report: ValidationReport): string {
  return `
${renderMarkdownReport(report)}
<details>
<summary>Report Markdown source</summary>

${makeMarkdownCodeBlock(renderMarkdownErrorTable(report), 'md')}
</details>
`
}
