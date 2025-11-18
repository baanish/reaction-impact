---
title: Crystalize
description: Detailed explanation of the Crystalize reaction in Genshin Impact.
layout: ../../layouts/MainLayout.astro
---

# Crystalize

## 5-Second Summary
**Crystalize** is a defensive reaction triggered by **Geo** + **Pyro/Hydro/Electro/Cryo**. It creates an **Elemental Shard** that grants a **shield** absorbing damage of the corresponding element with 250% efficiency. It deals **no damage**.

## 1-Minute Explanation
When a Geo attack hits an enemy affected by Pyro, Hydro, Electro, or Cryo, the **Crystalize** reaction occurs. This generates an Elemental Shard on the ground. Picking up this shard grants the character a shield matching the element of the shard.
*   **Shield Duration:** 15 seconds.
*   **Stacking:** You can only have one Crystalize shield at a time. Picking up a new shard replaces the old one.
*   **Strength:** The shield's absorption scales with the **Level** and **Elemental Mastery** of the Geo character who triggered the reaction.
*   **Utility:** It provides interruption resistance and damage mitigation, but is not an offensive tool.

## Max Detail
### Mechanics
*   **Trigger:** Geo application on an existing elemental aura (Pyro, Hydro, Electro, Cryo).
*   **Global Cooldown:** There is a small cooldown (approx. 1s) on generating shards from the same target to prevent infinite shielding from rapid hits.
*   **Shield Absorption:**
    *   Base Absorption depends on the Geo character's level.
    *   **Formula:** `Base Absorption * (1 + 4.44 * EM / (EM + 1400))`
    *   Shields have **250% absorption effectiveness** against their own element.
*   **Artifact Interactions:**
    *   **Archaic Petra (4-Piece):** Picking up a shard grants a 35% DMG Bonus for that element to the entire party for 10s.
    *   **Retracing Bolide (2-Piece):** Increases Shield Strength by 35% (only for the wearer).

### Strategy
Crystalize is often viewed as a "bonus" rather than a core build focus, except for specific supports like Gorou or Albedo who might utilize Archaic Petra. It ensures survivability in Geo-centric teams (e.g., Itto, Navia) without needing a dedicated healer in some scenarios.
