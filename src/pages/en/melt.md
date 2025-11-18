---
title: Melt
description: Detailed explanation of the Melt reaction in Genshin Impact.
layout: ../../layouts/MainLayout.astro
---

# Melt

## 5-Second Summary
**Melt** is an amplifying reaction triggered by **Pyro** + **Cryo**. It multiplies the damage of the triggering attack.
*   **Pyro on Cryo (Forward):** **2.0x** DMG.
*   **Cryo on Pyro (Reverse):** **1.5x** DMG.

## 1-Minute Explanation
Melt is straightforward: it makes your big hits bigger. Because it multiplies damage, it can Crit.
*   **Forward Melt (2.0x):** Harder to sustain because Pyro consumes Cryo aura very fast. Used for "nuke" showcases.
*   **Reverse Melt (1.5x):** Easier to sustain because Cryo consumes less Pyro aura. This allows for consistent reactions (e.g., Ganyu, Rosaria).
*   **Key Stat:** **Elemental Mastery (EM)** and **Crit** are both vital.

## Max Detail
### Mechanics
*   **Amplifying Reaction:** The multiplier applies *after* normal damage calculations but *before* defense/resistance.
*   **Formula:** `Base DMG * Multiplier * (1 + 2.78 * EM / (EM + 1400) + Reaction Bonus)`
    *   *Multiplier:* 2.0 for Forward, 1.5 for Reverse.
    *   *Reaction Bonus:* From sets like Crimson Witch of Flames (4pc).
*   **Gauge Consumption:**
    *   **Pyro Trigger:** Consumes 2x Cryo gauge.
    *   **Cryo Trigger:** Consumes 0.5x Pyro gauge.
    *   This is why Reverse Melt is "cheaper" to maintain; one application of Pyro can support multiple Cryo Melts.

### Strategy
*   **Reverse Melt Teams:** Typically involve a strong off-field Pyro applier (Xiangling, Bennett, Jean+Bennett Sunfire) allowing a Cryo carry to melt every hit.
*   **Forward Melt:** Rare in sustained combat due to the difficulty of keeping enough Cryo on the enemy against strong Pyro attacks.
