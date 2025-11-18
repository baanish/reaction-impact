---
title: Superconduct
description: Detailed explanation of the Superconduct reaction in Genshin Impact.
layout: ../../layouts/MainLayout.astro
---

# Superconduct

## 5-Second Summary
**Superconduct** is a transformative reaction triggered by **Electro** + **Cryo**. It deals minor AoE Cryo DMG and **reduces Physical Resistance** of enemies by **40%** for 12 seconds.

## 1-Minute Explanation
Superconduct is the core reaction for **Physical DPS** characters (e.g., Eula, Razor, Freminet).
*   **Effect:** -40% Physical RES on affected enemies. This makes white-number damage hit much harder.
*   **Damage:** The reaction damage itself is very low and usually negligible.
*   **AoE:** It deals Cryo damage in a small area.
*   **Duration:** The resistance shred lasts for 12 seconds, which is quite generous, allowing for flexible rotations.

## Max Detail
### Mechanics
*   **Transformative Reaction:** Scales with Level and EM. Cannot Crit.
*   **Formula:** `Level Multiplier * 0.5 * (1 + 16 * EM / (EM + 2000))`
    *   *Note:* It has the lowest base damage multiplier (0.5) of all transformative reactions.
*   **Resistance Shred:**
    *   Reduces Physical RES by 40%.
    *   If an enemy's resistance drops below 0%, the excess reduction is halved.
    *   *Example:* An enemy with 10% Phys RES will go to -15% Phys RES (10 - 40 = -30; -30 / 2 = -15).

### Strategy
*   **Physical Teams:** Mandatory. You almost always want an Electro character with a Cryo carry, or vice versa.
*   **Electro-Charged Teams:** Sometimes used incidentally in "Taser" teams if a Cryo unit is added (e.g., Rosaria), but rarely the focus.
