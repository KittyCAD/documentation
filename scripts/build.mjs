import { createProcessor } from '@mdx-js/mdx'
import { execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readFileSync, readdirSync, readlinkSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { dirname, join, sep } from 'node:path'
import remarkFrontmatter from 'remark-frontmatter'

const parser = createProcessor({ remarkPlugins: [remarkFrontmatter] })

// Only edit native JSX attributes. Keep examples, custom elements, and the
// original formatting intact, including offsets in multiline tags.
function normalizeClasses(source) {
  if (!/\bclass\s*=/.test(source)) return source
  const offsets = []
  function visit(node) {
    if (node.attributes && /^[a-z][a-z0-9]*$/.test(node.name)) {
      for (const attr of node.attributes) {
        if (attr.name === 'class') offsets.push(attr.position.start.offset)
      }
    }
    node.children?.forEach(visit)
  }
  visit(parser.parse(source))
  for (const offset of offsets.reverse()) {
    source = source.slice(0, offset) + 'className' + source.slice(offset + 'class'.length)
  }
  return source
}

// The website re-compiles body.raw, so normalize before Contentlayer generates
// both raw and compiled MDX. Never write back to the upstream mirrors.
function stageContent(directory, staging) {
  for (const entry of readdirSync(join('content', directory), { withFileTypes: true })) {
    const file = join(directory, entry.name)
    if (entry.isSymbolicLink()) {
      // Preserve relative aliases such as developer-tools/cli -> ../cli.
      mkdirSync(join(staging, directory), { recursive: true })
      symlinkSync(readlinkSync(join('content', file)), join(staging, file))
    } else if (entry.isDirectory()) {
      stageContent(file, staging)
    } else if (entry.isFile() && /\.mdx?$/i.test(file)) {
      const source = readFileSync(join('content', file), 'utf8')
      const destination = join(staging, file)
      mkdirSync(dirname(destination), { recursive: true })
      const isDoc = file.startsWith(join('pages', 'docs') + sep)
      writeFileSync(destination, isDoc ? normalizeClasses(source) : source)
    }
  }
}

const staging = mkdtempSync('.contentlayer-input-')
try {
  stageContent('', staging)
  execFileSync('contentlayer2', ['build'], {
    env: { ...process.env, DOCS_BUILD_INPUT: staging },
    stdio: 'inherit',
  })
} finally {
  rmSync(staging, { recursive: true, force: true })
}
