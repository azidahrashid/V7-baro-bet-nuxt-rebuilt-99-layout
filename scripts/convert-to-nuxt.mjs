#!/usr/bin/env node
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import path from 'node:path'

const input = process.argv[2] || '.migration/raw/runtime-dom.html'
const replaceIndex = process.argv.includes('--replace-index')
const output = replaceIndex ? 'app/pages/index.vue' : 'app/pages/runtime-preview.vue'

function extractBody(html) {
  const match = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i)
  return match ? match[1] : html
}

function sanitizeHtml(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, '')
    .replace(/\sdata-v-[a-f0-9]+(=("[^"]*"|'[^']*'|[^\s>]+))?/gi, '')
    .replace(/\son[a-z]+=("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/href=("|')javascript:[\s\S]*?\1/gi, 'href="#"')
    .replace(/src=("|')data:[\s\S]*?\1/gi, 'src=""')
    .trim()
}

function wrapVueTemplate(body) {
  return `<template>\n  <div class="runtime-migration-preview">\n${body.split('\n').map((line) => `    ${line}`).join('\n')}\n  </div>\n</template>\n\n<script setup lang="ts">\ndefinePageMeta({\n  layout: false\n})\n</script>\n`
}

try {
  const html = await readFile(input, 'utf8')
  const body = sanitizeHtml(extractBody(html))
  await mkdir(path.dirname(output), { recursive: true })
  await writeFile(output, wrapVueTemplate(body), 'utf8')
  console.log(`Nuxt page generated at ${output}`)
  if (!replaceIndex) {
    console.log('Review /runtime-preview first. To replace homepage: node scripts/convert-to-nuxt.mjs .migration/raw/runtime-dom.html --replace-index')
  }
} catch (error) {
  console.error(`Unable to convert runtime DOM from ${input}`)
  console.error(error.message)
  process.exit(1)
}
