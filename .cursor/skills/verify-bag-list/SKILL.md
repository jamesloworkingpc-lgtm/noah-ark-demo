---
name: verify-bag-list
description: Re-check the go-bag list from src/data/bag.js — water quantity, climate extras, infant, elder, pet, and diet lines — by running buildBagList on every input in the skill's bound. Use when a change touches buildBagList, regionsFor, REGIONS, or the quantities and conditional rows on the go-bag page.
---

# Verify the go-bag list

`buildBagList` in `src/data/bag.js` decides what a household is told to pack for 72 hours. A wrong line means someone prepares the wrong water, the wrong climate kit, or omits infant, elder, pet, or diet items. The repo has no checker that runs on JavaScript, so this skill runs the real function on every input inside a fixed bound. It does not model the function in another language.

## Property

For every input in the bound below, the list names 9 litres of drinking water per person for three days, counts anyone under 1 person as 1 person, adds climate items for that place only, adds infant, elder, and pet items only when that flag is set, adds the matching diet lines and no other diet lines, keeps item ids unique, and resolves an unknown place to Hong Kong. The listed places are Hong Kong, Macao, Japan, another tropical or subtropical place, another temperate place, and a highland or cold place. Taiwan is not a listed place.

Harm: a household packs too little water, packs sun kit for a cold place, or never sees formula, prescriptions, or the diet they selected.

## When a change needs this check

Run it when the diff touches `src/data/bag.js`, especially `buildBagList`, `regionsFor`, or `REGIONS`. Also run it when `src/pages/Bag.jsx` changes how it calls `buildBagList` or which options it offers. The check covers the function. It does not open the page, does not cover checkbox persistence in `noah-ark-bag`, and does not cover the page's own rewrite of an unknown stored place to `hk` before the call. Visitor-facing proof of `/bag` is `verify-noah-ark`.

Coverage, last confirmed when `src/data/bag.js` matched commit `e7564e1f52254491bef6e29ad5ee909af93ab523`:

- `REGIONS`, `regionsFor`, and `buildBagList` in `src/data/bag.js`.

If `src/data/bag.js` differs from that commit, this result does not describe the current file until you read the function, rerun the check, and only then replace the commit hash above with the commit you confirmed.

## Run

From the repo root, with Node 20 or newer (this check was written on Node v26.8.1; it uses only Node built-ins):

```
node .cursor/skills/verify-bag-list/check.mjs
```

Exit 0 prints `pass` and the number of cases. Exit 1 prints one counterexample per failed property: the property name, what was wrong, and the input (`regionId`, `people`, `infant`, `elder`, `pet`, `diet`, `locale`). A failing line is a finding about the current `buildBagList`. Do not edit the property or the input set to make it pass. Change product code only when the user asks.

The bound is the Cartesian product of:

- `regionId`: `hk`, `mo`, `jp`, `other-tropical`, `other-temperate`, `other-cold`, `taiwan`, `tw`, `''`, `null`
- `people`: `-1`, `0`, `0.5`, `1`, `2`, `3`, `8`, `12`, `'3'`, `''`, `null`, `NaN`
- `infant`, `elder`, `pet`: `false`, `true`
- `diet`: `none`, `halal`, `veg`, `other`, `''`, `null`, `vegan`
- `locale`: `zh-Hant`, `en`, `zh-Hans`

`Infinity` and people values outside that list are not in the bound. The page's people control only offers 1 through 8; values such as `12` and `0.5` belong to the function, not to that control.

## How to read a failure

- `water-litres` or `food-days`: the quantity string does not match 3 litres per person per day for 3 days, or 3 person-days of food, after counting a non-positive or non-numeric household as 1.
- `climate-items`: the place's climate added a line from another climate, or omitted its own extra lines (`extra-water` and `sun` for tropical, `layers` for temperate, `warm` and `sleep` for cold).
- `infant-group`, `elder-group`, `pet-group`: those rows appeared without the flag, or the flag did not add `formula` / `nappies` / `carrier`, `rx` / `aids` / `medcard`, or `pet-food` / `pet-lead` / `pet-record`.
- `diet-group`: halal, vegetarian, or other-diet rows did not match `diet`, or an unknown diet added one of them.
- `region-fallback` or `region-list`: an unknown id did not become `hk`, or the public region ids changed, including a Taiwan id.
- `unique-ids`: two rows share an id, so a checkbox would toggle more than one row.
- `base-items`: one of the always-present rows is missing.

A failure after an intentional product change is a modeling gap only when the new behavior is what the user asked for and the sentence in **Property** is now the wrong promise. Update the sentence, the checker, and the sync commit in the same change. A failure on code the user did not mean to change is a bug; report the counterexample in the words above.

## What a pass does not cover

The pass is every combination inside the bound, not every number, not the React page, and not printing. English versus Traditional Chinese is decided only by `locale === 'en'`. Any other locale, including `zh-Hans`, takes the Traditional Chinese strings. That is the function's current behavior.
