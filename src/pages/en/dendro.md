---
title: Dendro
description: Detailed explanation of the Dendro element in Genshin Impact.
---
title: Dendro
description: Detailed explanation of the Dendro element in Genshin Impact.
layout: ../../layouts/MainLayout.astro
---

# Dendro

## 5-Second Summary
**Dendro** (Nature) is the element of **Elemental Mastery**. It enables complex, multi-stage reactions like **Hyperbloom** and **Burgeon** that deal massive damage with low investment.

## 1-Minute Explanation
    *   Elemental Mastery +50.
    *   After triggering Burning, Quicken, or Bloom: EM +30 for 6s.
    *   After triggering Aggravate, Spread, Hyperbloom, or Burgeon: EM +20 for 6s.

### Reaction Flow
<div class="mermaid">
graph TD
Dendro[Dendro] -->|Hydro| Bloom[Bloom]
Bloom -->|Electro| Hyperbloom[Hyperbloom]
Bloom -->|Pyro| Burgeon[Burgeon]
Dendro -->|Electro| Quicken[Quicken]
Quicken -->|Dendro| Spread[Spread]
Quicken -->|Electro| Aggravate[Aggravate]
Dendro -->|Pyro| Burning[Burning]
style Dendro fill:#A5C848,stroke:#333,stroke-width:2px
style Bloom fill:#3C9,stroke:#333,stroke-width:2px
style Hyperbloom fill:#C6F,stroke:#333,stroke-width:2px
style Burgeon fill:#F93,stroke:#333,stroke-width:2px
style Quicken fill:#A5C848,stroke:#333,stroke-width:2px,stroke-dasharray: 5 5
</div>

### Key Characters
*   **Nahida:** The Dendro Archon. Essential for almost every Dendro team due to her incredible off-field application and EM buff.
*   **Alhaitham:** Top-tier Spread DPS.
*   **Baizhu/Yaoyao:** Healers who apply Dendro.
*   **Emilie:** Specialist in Burning reactions.