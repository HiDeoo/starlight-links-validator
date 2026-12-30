import { getGitHubFileUrl } from '../libs/github'
import type { Position } from '../libs/position'
import { escapeTableCell, makeInlineCode, pluralize } from '../libs/text'
import type { ValidationReport } from '../reporters'

import { createFileReporter } from './file'

export const markdownReporter = createFileReporter({
  fileName: 'errors.md',
  name: 'Markdown',
  option: 'markdown',
  render: renderMarkdownReport,
})

export function renderMarkdownReport(report: ValidationReport): string {
  return `## Starlight Links Validator

❌ **Link validation failed.**

Found **${report.errorCount}** invalid ${pluralize(report.errorCount, 'link')} in **${report.files.length}** ${pluralize(report.files.length, 'file')}.

${renderMarkdownErrorTable(report)}
`
}

export function renderMarkdownErrorTable(report: ValidationReport): string {
  return [
    '| File | Link | Position | Error |',
    '| --- | --- | :---: | --- |',
    ...report.files.flatMap((file) =>
      file.issues.flatMap((issue) => {
        return issue.positions.map((position) => {
          const fileLink = makeFileLink(file.docsPath, file.filePath, position)
          const link = makeInlineCode(issue.link)
          const positionLabel = position.type === 'source' ? makeInlineCode(`${position.line}:${position.column}`) : '-'
          const error = `[${issue.message}](${issue.documentationUrl})`

          return `| ${escapeTableCell(fileLink)} | ${escapeTableCell(link)} | ${positionLabel} | ${escapeTableCell(error)} |`
        })
      }),
    ),
  ].join('\n')
}

function makeFileLink(docsPath: string, filePath: string, position: Position): string {
  const fileUrl = getGitHubFileUrl(filePath, position.type === 'source' ? position.line : undefined)
  const label = makeInlineCode(docsPath)

  return fileUrl ? `[${label}](${fileUrl})` : label
}
