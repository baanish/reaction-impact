---
title: Frozen
description: Detailed explanation of the Frozen reaction in Genshin Impact.
layout: ../../layouts/MainLayout.astro
---

# Frozen

## 5-Second Summary
**Frozen** is a crowd-control reaction triggered by **Hydro** + **Cryo**. It **immobilizes** enemies, preventing them from moving or attacking. It deals **no damage** itself but enables the **Shatter** reaction.

## 1-Minute Explanation
Combining Hydro and Cryo freezes the target. The duration depends on the amount of element applied (gauge theory).
*   **Effect:** Hard crowd control (CC). Enemies cannot act.
*   **Shatter:** Hitting a frozen enemy with a **Heavy Attack** (Claymore, Plunge, Geo, Explosion) breaks the ice, ending the freeze and dealing **Physical DMG**.
*   **Blizzard Strayer:** This artifact set provides massive Crit Rate bonuses against Frozen enemies, making "Freeze Teams" (e.g., Ayaka, Ganyu) extremely powerful for critical damage consistency.

## Max Detail
### Mechanics
*   **Gauge Interaction:** The "Frozen" aura is a unique state that acts somewhat like a Cryo aura. You can react with it (e.g., Melt, Superconduct).
*   **Duration Formula:** `Duration = 2 * min(Hydro Gauge, Cryo Gauge)`.
    *   *Diminishing Returns:* Repeatedly freezing the same target in a short window slightly reduces the duration each time.
*   **Shatter DMG:**
    *   Shatter is a Transformative Reaction.
    *   **Formula:** `Level Multiplier * 1.5 * (1 + 16 * EM / (EM + 2000))`
    *   Ignores enemy defense but is affected by Physical Resistance.

### Strategy
*   **Perma-Freeze:** Teams aim to keep enemies permanently frozen to bypass shield mechanics and ensure safety.
*   **Bosses:** Most bosses are immune to Frozen, which is the main weakness of Freeze teams.
*   **Shatter vs. Freeze:** Usually, you want to *avoid* Shattering in Freeze teams to maintain the Blizzard Strayer bonus. Shatter builds (e.g., Eula, Freminet) are niche but viable.
