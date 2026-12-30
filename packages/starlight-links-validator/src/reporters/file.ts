import { mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

import type { Reporter, ValidationReport } from '../reporters'

export function createFileReporter({ fileName, name, option, render }: FileReporterOptions): Reporter {
  return {
    name,
    report(report, { astroConfig: { root }, logger, options }) {
      const reportDirUrl = new URL('.starlight-links-validator/', root)
      const reportFileUrl = new URL(fileName, reportDirUrl)

      rmSync(reportFileUrl, { force: true })

      if (!options.reporters[option] || !report.hasErrors) return

      mkdirSync(reportDirUrl, { recursive: true })
      writeFileSync(reportFileUrl, render(report), 'utf8')

      logger.info(`Links validation report written to ${fileURLToPath(reportFileUrl)}`)
    },
  }
}

interface FileReporterOptions {
  fileName: string
  name: string
  option: 'json' | 'markdown'
  render: (report: ValidationReport) => string
}
