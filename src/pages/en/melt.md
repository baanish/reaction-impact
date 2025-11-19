---
title: Melt
description: intro about the Melt reaction
layout: ../../layouts/MainLayout.astro
---
import Calculator from '../../components/Calculator/Calculator.astro';

![Elemental Reaction Chart](/elemental-reaction-chart.jpg)

<Calculator />

## Triggering Elements
### Cryo + Pyro
Applying Pyro to a Cryo-affected target, or Cryo to a Pyro-affected target, will trigger a Melt reaction.

## 5 Second Explanation
Hitting a Cryo-affected enemy with Pyro does double damage. Hitting a Pyro-affected enemy with Cryo does 1.5x damage.

## 1 Minute Explanation
Melt is a damage-amplifying reaction that happens when you combine Cryo and Pyro. Unlike transformative reactions, Melt doesn't have its own base damage. Instead, it multiplies the damage of the attack that triggers it. If you hit an enemy that has Cryo on them with a Pyro attack, the damage is multiplied by 2. If you do it the other way around (hit a Pyro-affected enemy with a Cryo attack), the damage is multiplied by 1.5. This makes Melt one of the best reactions for doing a lot of damage in a single hit.

## Max Detail Explanation
The damage formula for Melt is:

`Original Damage * Multiplier * (1 + Elemental Mastery Bonus + Other Bonuses)`

The "Multiplier" is either 2x (for Pyro on Cryo) or 1.5x (for Cryo on Pyro). The "Elemental Mastery Bonus" is a percentage increase that you get from the character's Elemental Mastery stat. "Other Bonuses" can include things like the Crimson Witch of Flames artifact set bonus.

Because of the higher multiplier, it's usually better to trigger Melt with a Pyro attack on a Cryo-affected enemy. This is often called "reverse Melt" in the community, because the "forward" direction is Cryo on Pyro. The terms can be a bit confusing, but the important thing to remember is that Pyro on Cryo does more damage.
