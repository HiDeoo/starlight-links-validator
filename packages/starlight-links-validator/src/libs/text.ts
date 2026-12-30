const lineBreakRegex = /\r?\n/g
const backtickRegex = /`+/g

export function pluralize(count: number, singular: string) {
  return count === 1 ? singular : `${singular}s`
}

export function makeMarkdownCodeBlock(content: string, language?: string): string {
  const consecutiveBackticks = content.match(backtickRegex)

  // We need to use at least three backticks and one more than the longest sequence of backticks in the content.
  const delimiter = '`'.repeat(Math.max(...(consecutiveBackticks?.map((backticks) => backticks.length) ?? [0]), 2) + 1)

  return `${delimiter}${language ?? ''}\n${content}\n${delimiter}`
}

export function escapeTableCell(content: string): string {
  return content.replaceAll('|', String.raw`\|`)
}

export function makeInlineCode(code: string): string {
  const normalizedCode = code.replaceAll(lineBreakRegex, ' ')
  const consecutiveBackticks = normalizedCode.match(backtickRegex)

  // We need to use one more backtick than the longest sequence of backticks in the code.
  const delimiter = '`'.repeat(Math.max(...(consecutiveBackticks?.map((backticks) => backticks.length) ?? [0])) + 1)

  let escapedCode = normalizedCode
  if (escapedCode.startsWith('`')) escapedCode = ` ${escapedCode}`
  if (escapedCode.endsWith('`')) escapedCode += ` `

  return `${delimiter}${escapedCode}${delimiter}`
}
