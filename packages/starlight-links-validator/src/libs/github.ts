import { isAbsolute, posix, relative, sep } from 'node:path'

export function getGitHubFileUrl(filePath: string, line?: number): string | undefined {
  const repository = process.env['GITHUB_REPOSITORY']
  const sha = process.env['GITHUB_SHA']
  const workspace = process.env['GITHUB_WORKSPACE']

  if (!repository || !sha || !workspace) return

  const path = relative(workspace, filePath)
  if (path.startsWith('..') || isAbsolute(path)) return

  const normalizedPath = path.split(sep).join(posix.sep)
  const encodedPath = normalizedPath.split(posix.sep).map(encodeURIComponent).join(posix.sep)
  const url = new URL(`https://github.com/${repository}/blob/${sha}/${encodedPath}`)

  url.searchParams.set('plain', '1')
  if (line) url.hash = `L${line}`

  return url.href
}
