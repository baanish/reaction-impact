---
title: Vaporize
description: Detailed explanation of the Vaporize reaction in Genshin Impact.
layout: ../../layouts/MainLayout.astro
---

# Vaporize

## 5-Second Summary
**Vaporize** is an amplifying reaction triggered by **Hydro** + **Pyro**. It multiplies the damage of the triggering attack.
*   **Hydro on Pyro (Forward):** **2.0x** DMG.
*   **Pyro on Hydro (Reverse):** **1.5x** DMG.

## 1-Minute Explanation
The king of damage for Pyro DPS characters.
*   **Reverse Vaporize (1.5x):** The standard for Hu Tao, Xiangling, Yoimiya, Diluc, Arlecchino. You apply Hydro (Xingqiu/Yelan) and then hit with Pyro. It's consistent and easy to maintain.
*   **Forward Vaporize (2.0x):** Harder to sustain because Hydro consumes Pyro aura very quickly. Usually seen in "nuke" setups (e.g., Mona Burst).

## Max Detail
### Mechanics
*   **Amplifying Reaction:** Multiplies final damage. Can Crit.
*   **Formula:** `Base DMG * Multiplier * (1 + 2.78 * EM / (EM + 1400) + Reaction Bonus)`
    *   *Multiplier:* 2.0 for Forward, 1.5 for Reverse.
*   **Gauge Consumption:**
    *   **Hydro Trigger:** Consumes 2x Pyro gauge.
    *   **Pyro Trigger:** Consumes 0.5x Hydro gauge.
    *   This makes Hydro the "stronger" element in this pair. A weak Hydro application can sustain multiple Pyro hits.

### Strategy
*   **The "National" Core:** Xiangling + Bennett + Xingqiu is the most famous Vaporize engine in the game.
*   **Hu Tao:** Relies entirely on Reverse Vaporize. Without it, her damage drops significantly.
