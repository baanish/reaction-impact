---
title: Lunar Bloom
description: Detailed explanation of the Lunar Bloom reaction in Genshin Impact.
layout: ../../layouts/MainLayout.astro
---

# Lunar Bloom

## 5-Second Summary
**Lunar Bloom** is an evolved Dendro reaction triggered by **Hydro** + **Dendro** with a **Nod-Krai** character (e.g., Lauma). It creates **Lunar Cores** that explode faster, deal **1.7x DMG**, ignore Defense, and can **Crit**.

## 1-Minute Explanation
Lunar Bloom turns the friendly fire of regular Bloom into a weapon of mass destruction.
*   **Lunar Cores:** Larger, glowing cores that detonate in **1.2 seconds** (vs 2.0s for normal cores).
*   **Damage:** Signficantly higher base damage and completely **ignores Enemy Defense**.
*   **Crit:** With Lauma's "Nascent Gleam," these cores gain a base Crit Rate/DMG (e.g., 15%/100%).
*   **Verdant Dew:** The reaction generates stacks of "Verdant Dew" which characters like Lauma can consume to deal massive burst damage.

## Max Detail
### Mechanics
*   **Trigger:** Hydro + Dendro + Lauma (or other enabler).
*   **Lunar Core Properties:**
    *   **Explosion Radius:** 3.5m (vs 2m for normal Bloom).
    *   **Detonation Time:** 1.2s.
    *   **Moon Eclipse:** After exploding, leaves a field dealing residual Dendro DMG for 2s.
*   **Damage Formula:**
    *   `Base Bloom DMG * 1.7 * (1 + EM Bonus) * (1 + Crit DMG) * (1 - RES)`
    *   **Note:** The `(1 - DEF)` term is removed because it ignores defense.
*   **Moonsign System:**
    *   **1 Nod-Krai (Nascent Gleam):** Lunar Cores can Crit (15% CR / 100% CD baseline).
    *   **2+ Nod-Krai (Ascendant Gleam):** Direct Lunar Bloom damage (from skills) gains +10% CR / +20% CD.

### Strategy
*   **Lauma Bloom:** Lauma is the queen of this reaction. Her ability to consume Verdant Dew allows for controlled, massive nukes.
*   **Stat Priority:** EM is still king, but now **Crit Rate/DMG** are valuable stats for your trigger character, changing how you build Dendro/Hydro units in these teams.
