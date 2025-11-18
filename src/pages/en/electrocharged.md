---
title: Electro-Charged
description: Detailed explanation of the Electro-Charged reaction in Genshin Impact.
layout: ../../layouts/MainLayout.astro
---

# Electro-Charged

## 5-Second Summary
**Electro-Charged** is a transformative reaction triggered by **Electro** + **Hydro**. It deals **Electro DMG over time** and can **arc** to nearby wet enemies. Both elements remain on the target ("coexist").

## 1-Minute Explanation
Often called "Taser," this reaction is unique because both Hydro and Electro auras stay on the enemy.
*   **DoT:** Deals damage once per second.
*   **Crowd Control:** Can briefly stagger small enemies.
*   **Coexistence:** Since both elements persist, you can trigger a third reaction (like Overload or Vaporize) on top of it, reacting with both!
*   **Scaling:** Scales with Level and EM.

## Max Detail
### Mechanics
*   **Transformative Reaction:** Scales with Level and EM. Cannot Crit.
*   **Formula:** `Level Multiplier * 1.2 * (1 + 16 * EM / (EM + 2000))`
*   **Gauge Interaction:**
    *   When triggered, both gauges decay slowly.
    *   Each damage tick consumes a small amount of both gauges.
    *   If one gauge runs out, the reaction stops.
*   **Ownership:** Determining *who* triggered the reaction can be chaotic in fast-attacking teams, making it hard to optimize EM for a single character.

### Strategy
*   **Taser Teams:** (e.g., Sucrose, Xingqiu, Fischl, Beidou). These teams rely on high attack speed and constant reaction procs.
*   **Soup/Overvape:** Teams like "Raiden National" utilize the coexisting aura to trigger both Vaporize (Pyro+Hydro) and Overload (Pyro+Electro) simultaneously.
