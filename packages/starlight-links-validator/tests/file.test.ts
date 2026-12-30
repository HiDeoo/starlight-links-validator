import { beforeEach, describe, expect, test, vi } from 'vitest'

import { jsonReporter } from '../src/reporters/json'
import { markdownReporter } from '../src/reporters/markdown'

import { createTestReporterInput, testRootUrl, type TestValidationReportFile } from './utils'

const expectedReportDirUrl = new URL('.starlight-links-validator/', testRootUrl)
const testFiles: TestValidationReportFile[] = [{ filePath: 'index.md', issues: [{ link: '/missing/' }] }]

const mocks = vi.hoisted(() => ({
  mkdirSync: vi.fn(),
  rmSync: vi.fn(),
  writeFileSync: vi.fn(),
}))

vi.mock('node:fs', () => ({ mkdirSync: mocks.mkdirSync, rmSync: mocks.rmSync, writeFileSync: mocks.writeFileSync }))

beforeEach(() => {
  vi.clearAllMocks()
})

describe.for([
  { content: /^\{\n/, fileName: 'errors.json', option: 'json', reporter: jsonReporter },
  { content: /^## /, fileName: 'errors.md', option: 'markdown', reporter: markdownReporter },
])('$reporter.name', ({ content, fileName, option, reporter }) => {
  const expectedReportFileUrl = new URL(fileName, expectedReportDirUrl)

  test('removes any existing report when the reporter is disabled', async () => {
    const { report, context } = createTestReporterInput(testFiles, {
      reporters: { json: true, markdown: true, [option]: false },
    })

    await reporter.report(report, context)

    expectExistingReportRemoved(expectedReportFileUrl)

    expect(mocks.mkdirSync).not.toHaveBeenCalled()

    expect(mocks.writeFileSync).not.toHaveBeenCalled()
  })

  test('removes any existing report and writes a new one to the expected path', async () => {
    const { report, context } = createTestReporterInput(testFiles, { reporters: { [option]: true } })

    await reporter.report(report, context)

    expectExistingReportRemoved(expectedReportFileUrl)

    expect(mocks.mkdirSync).toHaveBeenCalledOnce()
    expect(mocks.mkdirSync.mock.calls[0]?.[0]).toEqual(expectedReportDirUrl)
    expect(mocks.mkdirSync.mock.calls[0]?.[1]).toStrictEqual({ recursive: true })

    expect(mocks.writeFileSync).toHaveBeenCalledOnce()
    expect(mocks.writeFileSync.mock.calls[0]?.[0]).toEqual(expectedReportFileUrl)
    expect(mocks.writeFileSync.mock.calls[0]?.[1]).toMatch(content)
  })

  test('does not write a report when no validation errors are found', async () => {
    const { report, context } = createTestReporterInput([], { reporters: { [option]: true } })

    await reporter.report(report, context)

    expectExistingReportRemoved(expectedReportFileUrl)

    expect(mocks.mkdirSync).not.toHaveBeenCalled()

    expect(mocks.writeFileSync).not.toHaveBeenCalled()
  })
})

function expectExistingReportRemoved(reportFileUrl: URL) {
  expect(mocks.rmSync).toHaveBeenCalledOnce()
  expect(mocks.rmSync.mock.calls[0]?.[0]).toEqual(reportFileUrl)
  expect(mocks.rmSync.mock.calls[0]?.[1]).toStrictEqual({ force: true })
}
