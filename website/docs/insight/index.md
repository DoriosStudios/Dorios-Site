---
title: Dorios’ Insight
slug: /addons/insight
description: How to use the settings book, adjust the HUD, and read block and entity information.
---

Dorios’ Insight shows information about the block or entity you are looking at. It can also show item durability and extra player stats in the HUD. The menus below describe the **1.2.5 development build**.

## Open the settings {#settings}

<img src="/img/wiki/insight/insight_book.png" alt="Dorios’ Insight settings book" width="64" height="64" />

The addon gives you the **Dorios' Insight Settings** settings book when you first join the world. Use the book, or run `/utilitycraft:insightmenu`, to open your own settings. If you need a replacement book, combine a **wooden pickaxe** and a **spider eye** anywhere in a crafting table.

| Menu | What you can change |
| --- | --- |
| **Main Settings** | Turn the target panel on or off. Set its reach to 1–32 blocks and its refresh interval to 1–40 ticks. A shorter interval updates the target sooner. |
| **HUD Elements** | Choose durability indicators for either hand and armor, extra armor and saturation displays, biome notices and the secondary actionbar. The target panel and equipment indicators have independent mobile layouts. |
| **Block Settings** | Show the preferred tool and tier, coordinates or container contents. Compatible machines can report energy, fluid, gas, operating status or overclock level. |
| **Entity Settings** | Inspect health, armor, air, effects and taming details. Enable identifiers, families, tags or properties when you need to identify a specific target. |
| **Style Settings** | Adjust the target panel’s position and text size, choose how entity stats appear and select player progress bars. |
| **HUD Profiles** | Save up to three named personal layouts. Apply a slot to restore it or choose the default profile. Reach, refresh interval and the main on/off switch are set separately. |

## Choose what appears on screen {#hud}

For mining, enable the preferred tool and tool tier under **Block Settings**, then aim at the block. In the same menu, enable the container preview to check compatible storage before opening it. For exploration, turn on biome notices in **HUD Elements** to see the biome and dimension when you enter a new area.

Under **Style Settings → Bars**, select up to three available bars. XP is always available. Mana requires Dorios’ Trinkets, Souls requires Alylica’s Dungeons, and Insanity appears in worlds that provide the `zx:insanity` score. A score of 5,000 corresponds to a half-full Insanity bar.

[Settings book recipe](https://github.com/DoriosStudios/Dorios-Insight/blob/751a500911817370d445a12a66e29eeb045d07cb/BP/recipes/insight_settings.json)
