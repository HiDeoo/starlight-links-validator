import type { Position } from '../libs/position'
import type { ValidationReport } from '../reporters'

import { createFileReporter } from './file'

export const jsonReporter = createFileReporter({
  fileName: 'errors.json',
  name: 'JSON',
  option: 'json',
  render: (report) => JSON.stringify(renderJsonReport(report), null, 2),
})

export function renderJsonReport(report: ValidationReport): JsonReport {
  return {
    errorCount: report.errorCount,
    errorFileCount: report.files.length,
    errors: report.files.flatMap((file) =>
      file.issues.flatMap((issue) =>
        issue.positions.map((position) => ({
          docsPath: file.docsPath,
          link: issue.link,
          position: formatPosition(position),
          message: issue.message,
          documentationUrl: issue.documentationUrl,
        })),
      ),
    ),
  }
}

function formatPosition(position: Position): JsonReportError['position'] {
  return position.type === 'source' ? { line: position.line, column: position.column } : null
}

interface JsonReportError {
  docsPath: string
  link: string
  position: { line: number; column: number } | null
  message: string
  documentationUrl: string
}

interface JsonReport {
  errorCount: number
  errorFileCount: number
  errors: JsonReportError[]
}
