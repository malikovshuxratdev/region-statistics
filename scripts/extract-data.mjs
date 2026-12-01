#!/usr/bin/env node
/**
 * Extracts the region dataset embedded in `texnologik_karta.html`
 * (`const D=[...]`) and writes a normalized JSON the app fetches at runtime.
 *
 * Usage: node scripts/extract-data.mjs <path-to-texnologik_karta_geo_v6.html>
 *
 * Values are copied as they are. Only two technical changes:
 *  - region name → stable map key (matches `UZ_REGIONS` in uzRegionMap.ts)
 *  - schematic polygons are dropped (the app draws real region contours)
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { basename, resolve } from 'node:path'

const source = process.argv[2]
if (!source) {
  console.error('Usage: node scripts/extract-data.mjs <texnologik_karta.html>')
  process.exit(1)
}

const html = readFileSync(source, 'utf8')
const match = html.match(/const D=(\[.*?\]);/s)
if (!match) throw new Error('Embedded dataset `const D=[...]` not found')
const raw = JSON.parse(match[1])

const REGION_KEYS = {
  qoraqalpogiston: 'karakalpakstan',
  andijon: 'andijon',
  buxoro: 'bukhara',
  jizzax: 'jizzakh',
  qashqadaryo: 'kashkadarya',
  navoiy: 'navoi',
  namangan: 'namangan',
  samarqand: 'samarkand',
  surxondaryo: 'surkhandarya',
  sirdaryo: 'syrdarya',
  'toshkent viloyati': 'tashkent-region',
  fargona: 'fergana',
  xorazm: 'khorezm',
  'toshkent shahri': 'tashkent-city',
}

/** Lowercase, drop apostrophe variants, Cyrillic look-alikes → Latin. */
const norm = (value) =>
  String(value ?? '')
    .toLowerCase()
    .replace(/[ʻʼ'‘’`]/g, '')
    .replace(/а/g, 'a')
    .replace(/е/g, 'e')
    .replace(/о/g, 'o')
    .replace(/\s+/g, ' ')
    .trim()

const regions = raw.map((region) => {
  const key = REGION_KEYS[norm(region.name)]
  if (!key) throw new Error(`Unknown region name: ${region.name}`)
  return {
    key,
    name: region.name,
    companies: region.companies,
    volume: region.volume,
    /** Innovatsion faoliyat, 2024, mlrd so'm (texnologik_karta_geo_v6.html) */
    innovation: region.innovation ?? null,
    output: region.output ?? null,
    rd: region.rd ?? null,
    sectors: splitList(region.sector),
    tech: String(region.tech ?? '').trim(),
    firms: String(region.firms ?? '').trim(),
    researchers: region.research,
    accepted: region.accepted,
    technical: region.technical,
    organizations: region.orgs.map(([name, people]) => ({
      name: String(name).trim().replace(/\s+/g, ' '),
      people,
    })),
    projects: region.projects.map((project) => ({
      title: String(project.title ?? '').trim(),
      org: String(project.org ?? '').trim().replace(/\s+/g, ' '),
      type: project.type,
      field: String(project.field ?? '').trim(),
      period: String(project.period ?? '').trim(),
      amount: project.amount ?? null,
      industry: Boolean(project.broad),
    })),
  }
})

function splitList(text, separator = ';') {
  return String(text ?? '')
    .split(separator)
    .map((item) => item.trim())
    .filter((item) => item && item !== '—')
}

const out = resolve(import.meta.dirname, '../public/data/regions.json')
writeFileSync(out, JSON.stringify({ generatedFrom: basename(source), regions }))
const projects = regions.reduce((sum, region) => sum + region.projects.length, 0)
console.log(`Wrote ${regions.length} regions, ${projects} projects → ${out}`)
