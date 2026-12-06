import path from 'node:path'
import { pathToFileURL, fileURLToPath } from 'node:url'

const skillDir = path.dirname(fileURLToPath(import.meta.url))
const repo = path.resolve(skillDir, '../../..')
const moduleUrl = pathToFileURL(path.join(repo, 'src/data/bag.js')).href
const { buildBagList, REGIONS } = await import(moduleUrl)

const BASE_IDS = [
  'water', 'food', 'opener', 'torch', 'radio', 'power', 'whistle', 'aid', 'meds',
  'hygiene', 'docs', 'cash', 'knife', 'blanket', 'rain', 'map', 'emergency-card',
]
const CLIMATE = {
  tropical: { has: ['extra-water', 'sun'], lacks: ['layers', 'warm', 'sleep'] },
  subtropical: { has: ['extra-water', 'sun'], lacks: ['layers', 'warm', 'sleep'] },
  temperate: { has: ['layers'], lacks: ['extra-water', 'sun', 'warm', 'sleep'] },
  cold: { has: ['warm', 'sleep'], lacks: ['extra-water', 'sun', 'layers'] },
}
const GROUPS = {
  infant: ['formula', 'nappies', 'carrier'],
  elder: ['rx', 'aids', 'medcard'],
  pet: ['pet-food', 'pet-lead', 'pet-record'],
}
const DIET = {
  halal: ['halal-food', 'halal-kit'],
  veg: ['veg-food'],
  other: ['other-food'],
}
const LISTED_IDS = ['hk', 'mo', 'jp', 'other-tropical', 'other-temperate', 'other-cold']

function promisedPeople(people) {
  const n = Number(people)
  return Number.isFinite(n) && n >= 1 ? n : 1
}

function idsOf(items) {
  return items.map((item) => item.id)
}

function hasAll(ids, expected) {
  return expected.every((id) => ids.includes(id))
}

function hasNone(ids, banned) {
  return banned.every((id) => !ids.includes(id))
}

export function violations(opts, locale, result) {
  const found = []
  const ids = idsOf(result.items)
  const byId = new Map(result.items.map((item) => [item.id, item]))
  const people = promisedPeople(opts.people)
  const fail = (property, detail) => found.push({ property, detail })

  if (new Set(ids).size !== ids.length) {
    fail('unique-ids', `duplicate ids: ${ids.join(',')}`)
  }
  if (!hasAll(ids, BASE_IDS)) {
    fail('base-items', `missing ${BASE_IDS.filter((id) => !ids.includes(id)).join(',')}`)
  }

  const listed = REGIONS.map((region) => region.id)
  if (listed.join(',') !== LISTED_IDS.join(',') || listed.includes('tw') || listed.includes('taiwan')) {
    fail('region-list', `region ids are ${listed.join(',')}`)
  }

  const known = REGIONS.find((region) => region.id === opts.regionId)
  const expectedRegionId = known ? known.id : 'hk'
  if (result.region?.id !== expectedRegionId) {
    fail('region-fallback', `asked for ${String(opts.regionId)}, got ${result.region?.id}, expected ${expectedRegionId}`)
  }

  const climate = result.region?.climate
  const rule = CLIMATE[climate]
  if (!rule) {
    fail('climate-known', `climate ${String(climate)} has no packing rule`)
  } else {
    if (!hasAll(ids, rule.has) || !hasNone(ids, rule.lacks)) {
      fail('climate-items', `climate ${climate} has [${ids.filter((id) => [...rule.has, ...rule.lacks].includes(id)).join(',')}]`)
    }
  }

  const water = byId.get('water')
  const litres = people * 9
  const waterQty = water?.qty ?? ''
  if (locale === 'en') {
    if (!String(water?.label).includes('Drinking water') || !waterQty.includes(`About ${litres} litres`)) {
      fail('water-litres', `expected About ${litres} litres in English, got label=${water?.label} qty=${waterQty}`)
    }
  } else if (!String(water?.label).includes('飲用水') || !waterQty.includes(`約 ${litres} 公升`)) {
    fail('water-litres', `expected 約 ${litres} 公升, got label=${water?.label} qty=${waterQty}`)
  }

  const food = byId.get('food')
  const personDays = people * 3
  const foodQty = food?.qty ?? ''
  const foodOk = locale === 'en'
    ? foodQty.includes(`${personDays} person-days`)
    : foodQty.includes(`${personDays} 人日份`)
  if (!foodOk) fail('food-days', `expected ${personDays} person-days, got ${foodQty}`)

  for (const [flag, group] of Object.entries(GROUPS)) {
    const present = hasAll(ids, group)
    const absent = hasNone(ids, group)
    if (opts[flag] ? !present : !absent) {
      fail(`${flag}-group`, `${flag}=${opts[flag]} ids=${group.filter((id) => ids.includes(id)).join(',') || 'none'}`)
    }
  }

  const dietIds = Object.values(DIET).flat()
  const expectedDiet = DIET[opts.diet] ?? []
  if (!hasAll(ids, expectedDiet) || !hasNone(ids, dietIds.filter((id) => !expectedDiet.includes(id)))) {
    fail('diet-group', `diet=${String(opts.diet)} got ${dietIds.filter((id) => ids.includes(id)).join(',') || 'none'}`)
  }

  return found
}

const regionIds = [...LISTED_IDS, 'taiwan', 'tw', '', null]
const peopleValues = [-1, 0, 0.5, 1, 2, 3, 8, 12, '3', '', null, Number.NaN]
const diets = ['none', 'halal', 'veg', 'other', '', null, 'vegan']
const locales = ['zh-Hant', 'en', 'zh-Hans']

const examples = new Map()
let cases = 0
for (const regionId of regionIds) {
  for (const people of peopleValues) {
    for (const infant of [false, true]) {
      for (const elder of [false, true]) {
        for (const pet of [false, true]) {
          for (const diet of diets) {
            for (const locale of locales) {
              cases += 1
              const opts = { regionId, people, infant, elder, pet, diet }
              const result = buildBagList(opts, locale)
              for (const item of violations(opts, locale, result)) {
                if (!examples.has(item.property)) {
                  examples.set(item.property, { ...item, opts, locale })
                }
              }
            }
          }
        }
      }
    }
  }
}

if (examples.size === 0) {
  console.log(`pass: ${cases} cases, 0 violations`)
  process.exit(0)
}

console.error(`fail: ${cases} cases, ${examples.size} properties violated`)
for (const example of examples.values()) {
  const { property, detail, opts, locale } = example
  console.error(`${property}: ${detail}`)
  console.error(`  input regionId=${String(opts.regionId)} people=${String(opts.people)} infant=${opts.infant} elder=${opts.elder} pet=${opts.pet} diet=${String(opts.diet)} locale=${locale}`)
}
process.exit(1)
