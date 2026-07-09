#!/usr/bin/env node
import { chromium } from 'playwright'
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'

const targetUrl = process.argv[2] || 'https://baro.bet'
const outDir = process.argv[3] || '.migration/raw'
const waitMsArg = process.argv.find((arg) => arg.startsWith('--wait='))
const waitMs = waitMsArg ? Number(waitMsArg.split('=')[1]) : 7000

if (!/^https?:\/\//i.test(targetUrl)) {
  console.error(`Invalid URL: ${targetUrl}`)
  process.exit(1)
}

await mkdir(outDir, { recursive: true })

const capturedCss = new Map()
const capturedDocuments = []
const capturedRequests = []

const launchOptions = {
  headless: true,
  args: ['--disable-dev-shm-usage', '--no-sandbox']
}

if (process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE) {
  launchOptions.executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE
}

let browser
try {
  browser = await chromium.launch(launchOptions)
} catch (error) {
  console.error('Unable to launch Chromium with Playwright.')
  console.error('Run: npx playwright install chromium')
  console.error('Or set PLAYWRIGHT_CHROMIUM_EXECUTABLE=/path/to/chromium')
  console.error(error.message)
  process.exit(1)
}

const page = await browser.newPage({
  viewport: { width: 1440, height: 1200 },
  deviceScaleFactor: 1
})

page.on('request', (request) => {
  capturedRequests.push({ method: request.method(), url: request.url(), resourceType: request.resourceType() })
})

page.on('response', async (response) => {
  const url = response.url()
  const headers = response.headers()
  const contentType = headers['content-type'] || ''

  try {
    if (contentType.includes('text/css') || /\.css(?:\?|$)/i.test(url)) {
      capturedCss.set(url, await response.text())
    }

    if (contentType.includes('text/html') && capturedDocuments.length < 5) {
      capturedDocuments.push({ url, status: response.status(), body: await response.text() })
    }
  } catch {
    // Some responses cannot be read twice or are blocked. Skip safely.
  }
})

try {
  await page.goto(targetUrl, { waitUntil: 'domcontentloaded', timeout: 60000 })
  await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {})
  await page.waitForTimeout(waitMs)

  const snapshot = await page.evaluate(async () => {
    const stylesheetLinks = Array.from(document.querySelectorAll('link[rel~="stylesheet"]')).map((link) => ({
      href: link.href,
      media: link.media || '',
      disabled: link.disabled || false
    }))

    const scriptTags = Array.from(document.scripts).map((script) => ({
      src: script.src || null,
      type: script.type || 'text/javascript',
      async: script.async,
      defer: script.defer
    }))

    const styleTags = Array.from(document.querySelectorAll('style')).map((style, index) => ({
      index,
      id: style.id || null,
      media: style.media || '',
      text: style.textContent || ''
    }))

    const cssRules = []
    for (const sheet of Array.from(document.styleSheets)) {
      const href = sheet.href || 'inline-style-sheet'
      try {
        const rules = Array.from(sheet.cssRules || []).map((rule) => rule.cssText).join('\n')
        if (rules.trim()) cssRules.push({ href, source: 'cssRules', css: rules })
      } catch (error) {
        if (sheet.href) {
          try {
            const res = await fetch(sheet.href, { credentials: 'omit' })
            if (res.ok) {
              const css = await res.text()
              cssRules.push({ href: sheet.href, source: 'fetch-fallback', css })
            } else {
              cssRules.push({ href: sheet.href, source: 'blocked', error: `${res.status} ${res.statusText}` })
            }
          } catch (fetchError) {
            cssRules.push({ href: sheet.href, source: 'blocked', error: fetchError.message })
          }
        }
      }
    }

    const meta = Array.from(document.querySelectorAll('meta')).map((tag) => ({
      name: tag.getAttribute('name'),
      property: tag.getAttribute('property'),
      content: tag.getAttribute('content')
    }))

    return {
      title: document.title,
      url: location.href,
      capturedAt: new Date().toISOString(),
      readyState: document.readyState,
      html: document.documentElement.outerHTML,
      bodyText: document.body?.innerText || '',
      stylesheetLinks,
      styleTags,
      cssRules,
      scriptTags,
      meta
    }
  })

  const cssChunks = []
  cssChunks.push('/* Runtime CSS collected from document.styleSheets and network responses. */')

  for (const item of snapshot.cssRules) {
    if (item.css) {
      cssChunks.push(`\n/* source: ${item.href} (${item.source}) */\n${item.css}`)
    } else if (item.error) {
      cssChunks.push(`\n/* blocked stylesheet: ${item.href} (${item.error}) */`)
    }
  }

  for (const [url, css] of capturedCss.entries()) {
    cssChunks.push(`\n/* network css: ${url} */\n${css}`)
  }

  for (const style of snapshot.styleTags) {
    if (style.text.trim()) {
      cssChunks.push(`\n/* inline style tag #${style.index}${style.id ? ` id=${style.id}` : ''} */\n${style.text}`)
    }
  }

  await writeFile(path.join(outDir, 'runtime-dom.html'), snapshot.html, 'utf8')
  await writeFile(path.join(outDir, 'runtime-css.raw.css'), cssChunks.join('\n'), 'utf8')
  await writeFile(path.join(outDir, 'body-text.txt'), snapshot.bodyText, 'utf8')
  await writeFile(path.join(outDir, 'snapshot.json'), JSON.stringify({
    title: snapshot.title,
    url: snapshot.url,
    capturedAt: snapshot.capturedAt,
    readyState: snapshot.readyState,
    stylesheetLinks: snapshot.stylesheetLinks,
    styleTagCount: snapshot.styleTags.length,
    cssRuleSources: snapshot.cssRules.map(({ href, source, error }) => ({ href, source, error })),
    scriptTags: snapshot.scriptTags,
    meta: snapshot.meta,
    requestCount: capturedRequests.length,
    requests: capturedRequests
  }, null, 2), 'utf8')

  if (capturedDocuments.length) {
    await writeFile(path.join(outDir, 'initial-documents.json'), JSON.stringify(capturedDocuments.map((doc) => ({
      url: doc.url,
      status: doc.status,
      length: doc.body.length,
      preview: doc.body.slice(0, 5000)
    })), null, 2), 'utf8')
  }

  await page.screenshot({ path: path.join(outDir, 'screenshot.png'), fullPage: true }).catch(() => {})

  console.log(`Extracted runtime DOM and CSS from ${targetUrl}`)
  console.log(`Output: ${outDir}`)
  console.log('Next: npm run clean-css')
} finally {
  await browser?.close()
}
