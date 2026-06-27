(window.CHARACTERS = window.CHARACTERS || {})["Momo"] = {
  "id": "Momo",
  "name": "Momo",
  "background": "Resources/Backgrounds/BG_Hero_Squirrel.webp",
  "portrait": "Resources/Portraits/Momo.webp",
  "trees": [
    {
      "name": "Incarnate Ink",
      "subtitle": "Enhance Transformation Ability"
    },
    {
      "name": "Ink Painting",
      "subtitle": "Enhance Ink Ability"
    },
    {
      "name": "Dyeing Weapon",
      "subtitle": "Enhance Weapon Ability"
    }
  ],
  "ascensions": [
    {
      "name": "Surge Ink",
      "tier": "-",
      "tooltip": {
        "r1": "+200% Base DMG for all Ink DMG.",
        "r2": "+400% Base DMG for all Ink DMG.",
        "r3": "+600% Base DMG for all Ink DMG. Hitting an enemy will mark them (1s CD), up to 1 mark at a time. Marked targets take an additional 100% Ink DMG, and transfer the mark to the nearest enemy when defeated.",
        "desc": "Raw Ink damage multiplier; rank 3 marks enemies to take extra Ink damage — core damage pick for Ink builds."
      },
      "icon": "Resources/Ascensions/Momo/Surge_Ink.webp"
    },
    {
      "name": "Residual Traces",
      "tier": "-",
      "tooltip": {
        "r1": "Enemies hit by Ink Splash gain 1 stack, up to 2 stacks. Stacks last for 6s. Each stack deals 300 Ink DMG per second.",
        "r2": "Enemies hit by Ink Splash gain 1 stack, up to 3 stacks. Stacks last for 6s. Each stack deals 450 Ink DMG per second. Upon enemy defeat, remaining stacks transfer to a nearby enemy.",
        "r3": "Enemies hit by Ink Splash gain 1 stack, up to 4 stacks. Stacks last for 10s. Each stack deals 600 Ink DMG per second. Upon enemy defeat, remaining stacks transfer to a nearby enemy and duration resets to 10s.",
        "desc": "Ink Splash leaves stacks that deal sustained Ink damage per second; stacks transfer to a nearby enemy on kill."
      },
      "icon": "Resources/Ascensions/Momo/Residual_Traces.webp"
    },
    {
      "name": "Colorful Black",
      "tier": "-",
      "tooltip": {
        "r1": "+25% DMG dealt for 12s after picking up an Ink Orb, up to 3 stacks. During Ink Form, -10% Total DMG taken.",
        "r2": "+40% DMG dealt for 12s after picking up an Ink Orb, up to 3 stacks. During Ink Form, -20% Total DMG taken.",
        "r3": "+40% DMG dealt for 20s after picking up an Ink Orb, up to 4 stacks. During Ink Form, -30% Total DMG taken.",
        "desc": "Picking up Ink Orbs stacks a timed damage bonus; being in Ink Form also reduces all damage taken."
      },
      "icon": "Resources/Ascensions/Momo/Colorful_Black.webp"
    },
    {
      "name": "Domain Expansion",
      "tier": "-",
      "tooltip": {
        "r1": "When without Ink Spirit status, +2m AoE for Ink Domain's outer radius. When under Ink Spirit status, +1m AoE for Ink Domain and Ink Splash. Gain 1 stack every 8 Ink DMG hits, up to 400 stacks. +0.2% Total Ink DMG per stack.",
        "r2": "When without Ink Spirit status, +4m AoE for Ink Domain's outer radius. When under Ink Spirit status, +2m AoE for Ink Domain and Ink Splash. Gain 1 stack every 6 Ink DMG hits, up to 500 stacks. +0.25% Total Ink DMG per stack.",
        "r3": "When without Ink Spirit status, +6m AoE for Ink Domain's outer radius. When under Ink Spirit status, +3m AoE for Ink Domain and Ink Splash. Gain 1 stack every 4 Ink DMG hits, up to 500 stacks. +0.3% Total Ink DMG per stack.",
        "desc": "Expands Ink Domain and Ink Splash AoE; hitting enemies with Ink builds stacks that increase total Ink damage."
      },
      "icon": "Resources/Ascensions/Momo/Domain_Expansion.webp"
    },
    {
      "name": "Continuous Design",
      "tier": "-",
      "tooltip": {
        "r1": "+4s duration for Ink Form. +1 initial Ink Orbs, and the first 1 orb collected has double the effect.",
        "r2": "+8s duration for Ink Form. +2 initial Ink Orbs, and the first 2 orbs collected have double the effect.",
        "r3": "+12s duration for Ink Form. +3 initial Ink Orbs, and the first 2 orbs collected have double the effect. A special Ink Orb will appear on the field. Collecting it will attract all Ink Orbs.",
        "desc": "Extends Ink Form duration and gives more starting Ink Orbs with a doubled effect on the first collected."
      },
      "icon": "Resources/Ascensions/Momo/Continuous_Design.webp"
    },
    {
      "name": "Ink and Blank, Yin and Yang",
      "tier": "-",
      "tooltip": {
        "base": "Ink Domain can be considered as Blank Domain. Enemies in Blank Domain take +50% Total DMG from Momo. +30% Momo's DMG for each enemy in Blank Domain.",
        "desc": "Ink Domain counts as Blank Domain, combining both sources of amplification for all enemies in range."
      },
      "icon": "Resources/Ascensions/Momo/Ink_and_Blank_Yin_and_Yang.webp"
    },
    {
      "name": "Sharp Penmanship",
      "tier": "-",
      "tooltip": {
        "r1": "+200% Base DMG for Drawing Come True.",
        "r2": "+400% Base DMG for Drawing Come True. Extend 30m pushing distance, but extended distance will not generate Blank Domain.",
        "r3": "+600% Base DMG for Drawing Come True. Extend 30m pushing distance, but extended distance will not generate Blank Domain. +75% Total DMG when hitting targets in Ink Domain.",
        "desc": "Raw Drawing Come True damage multiplier; rank 3 adds a bonus against enemies inside Ink Domain."
      },
      "icon": "Resources/Ascensions/Momo/Sharp_Penmanship.webp"
    },
    {
      "name": "Ink Flow",
      "tier": "-",
      "tooltip": {
        "r1": "Slightly increases DMG of Drawing Come True (up to 500%), based on the area of Blank Domain generated by Drawing Come True.",
        "r2": "Moderately increases DMG of Drawing Come True (up to 750%), based on the area of Blank Domain generated by Drawing Come True.",
        "r3": "Greatly increases DMG of Drawing Come True (up to 1000%), based on the area of Blank Domain generated by Drawing Come True and any other methods.",
        "desc": "Drawing Come True damage scales with the total area of Blank Domain — large domains hit dramatically harder."
      },
      "icon": "Resources/Ascensions/Momo/Ink_Flow.webp"
    },
    {
      "name": "Ink Curtain",
      "tier": "-",
      "tooltip": {
        "r1": "+15% Ink Scroll size. Gain 2 Ink Points after casting Drawing Come True.",
        "r2": "+30% Ink Scroll size. Gain 3 Ink Points after casting Drawing Come True.",
        "r3": "+45% Ink Scroll size. Gain 4 Ink Points after casting Drawing Come True. If Ink Scroll blocks enemy projectiles, +80% Total DMG for next Drawing Come True use.",
        "desc": "Larger Ink Scroll and Ink Points after casting Drawing Come True; blocking projectiles powers up the next cast."
      },
      "icon": "Resources/Ascensions/Momo/Ink_Curtain.webp"
    },
    {
      "name": "Ink Regeneration",
      "tier": "-",
      "tooltip": {
        "r1": "+4 Drawing Come True capacity. When Blank Domain disappears, accumulate stacks based on its size, restoring 1 Drawing Come True use upon reaching 100 stacks.",
        "r2": "+8 Drawing Come True capacity. When Blank Domain disappears, accumulate stacks based on its size, restoring 1 Drawing Come True use upon reaching 80 stacks.",
        "r3": "+12 Drawing Come True capacity. When Blank Domain disappears, accumulate stacks based on its size, restoring 1 Drawing Come True use upon reaching 60 stacks.",
        "desc": "More Drawing Come True charges that refill based on Blank Domain area on disappearance — active play sustains uses."
      },
      "icon": "Resources/Ascensions/Momo/Ink_Regeneration.webp"
    },
    {
      "name": "Pause and Turn",
      "tier": "-",
      "tooltip": {
        "r1": "-30% DMG Dealt and -20% action speed for enemies in Blank Domain. Effects persist for 0s after enemies leave Blank Domain.",
        "r2": "-40% DMG Dealt and -30% action speed for enemies in Blank Domain. Effects persist for 2s after enemies leave Blank Domain.",
        "r3": "-50% DMG Dealt and -40% action speed for enemies in Blank Domain. Effects persist for 4s after enemies leave Blank Domain.",
        "desc": "Enemies in Blank Domain deal less damage and move slower; the debuff persists briefly after they leave."
      },
      "icon": "Resources/Ascensions/Momo/Pause_and_Turn.webp"
    },
    {
      "name": "Quick Sketch",
      "tier": "-",
      "tooltip": {
        "base": "Movement Speed bonus provided by Blank Domain increases to 60%. +1% DMG dealt for every 1.5% Movement Speed bonus.",
        "desc": "Higher movement speed bonus in Blank Domain that converts directly into damage — staying mobile increases power."
      },
      "icon": "Resources/Ascensions/Momo/Quick_Sketch.webp"
    },
    {
      "name": "Shade Drawing",
      "tier": "-",
      "tooltip": {
        "r1": "+80% Ink Shade effect. +60% Weapon Skill DMG while Ink Shade is active.",
        "r2": "+120% Ink Shade effect. +100% Weapon Skill DMG while Ink Shade is active.",
        "r3": "+160% Ink Shade effect. +150% Weapon Skill DMG while Ink Shade is active. Required Ink Points for Ink Shade becomes 10 points, and Ink Shade persists for 5s when Ink Points are below 10.",
        "desc": "Ink Shade deals more per activation and boosts Weapon Skill damage while active — sustained damage enhancer."
      },
      "icon": "Resources/Ascensions/Momo/Shade_Drawing.webp"
    },
    {
      "name": "Geometry Art",
      "tier": "-",
      "tooltip": {
        "r1": "+60% Weapon DMG when enemies are within 8 meters. +30% Lucky Shot Chance when enemies are beyond 8 meters. Both effects apply and gain a 0% chance to deal DMG twice when staying in Blank Domain.",
        "r2": "+90% Weapon DMG when enemies are within 8 meters. +45% Lucky Shot Chance when enemies are beyond 8 meters. Both effects apply and gain a 20% chance to deal DMG twice when staying in Blank Domain.",
        "r3": "+120% Weapon DMG when enemies are within 8 meters. +60% Lucky Shot Chance when enemies are beyond 8 meters. Both effects apply and gain a 30% chance to deal DMG twice when staying in Blank Domain or maintaining Ink Shade.",
        "desc": "Close-range weapon damage and long-range lucky shot chance; Blank Domain presence adds a double-hit chance."
      },
      "icon": "Resources/Ascensions/Momo/Geometry_Art.webp"
    },
    {
      "name": "Grinding Ink",
      "tier": "-",
      "tooltip": {
        "r1": "+40% DMG for 6s after using a weapon skill. Gain 1 stack every 10s (up to 3 stacks). When weapon skill resource is below 33%, consume 2 stacks to fully restore weapon skill resource. +0% Lucky Shot Chance if stacks are over 2.",
        "r2": "+80% DMG for 6s after using a weapon skill. Gain 1 stack every 9s (up to 4 stacks). When weapon skill resource is below 33%, consume 2 stacks to fully restore weapon skill resource. +40% Lucky Shot Chance if stacks are over 2.",
        "r3": "+120% DMG for 6s after using a weapon skill. Gain 1 stack every 8s, or consuming 300% weapon skill resources (up to 4 stacks). When weapon skill resource is below 33%, consume 2 stacks to fully restore weapon skill resource. +60% Lucky Shot Chance if stacks are over 2.",
        "desc": "Weapon skill use grants a timed damage boost and builds stacks that can refill weapon skill resources."
      },
      "icon": "Resources/Ascensions/Momo/Grinding_Ink.webp"
    },
    {
      "name": "Leaving Blank",
      "tier": "-",
      "tooltip": {
        "r1": "Gain 1 stack every 5s standing in Blank Domain, up to 4 stacks. During combat and not in Blank Domain, consume 1 stack every 3s to still be considered in it. +0% DMG when stacks are over 2.",
        "r2": "Gain 1 stack every 4s standing in Blank Domain, up to 4 stacks. During combat and not in Blank Domain, consume 1 stack every 4s to still be considered in it. +80% DMG when stacks are over 2.",
        "r3": "Gain 1 stack every 3s standing in Blank Domain, up to 5 stacks. During combat and not in Blank Domain, consume 1 stack every 5s to still be considered in it. +120% DMG when stacks are over 2.",
        "desc": "Being in Blank Domain builds stacks that let you stay 'inside it' briefly after stepping out — flexible uptime."
      },
      "icon": "Resources/Ascensions/Momo/Leaving_Blank.webp"
    },
    {
      "name": "Breathing Rhythm",
      "tier": "-",
      "tooltip": {
        "base": "+50% Ink Point gain. During Ink Form and 5s afterwards, the areas Momo passed will generate Blank Domain which lasts for 3s.",
        "desc": "Ink Point gain increases and moving through Ink Form leaves a trail of Blank Domain behind Momo."
      },
      "icon": "Resources/Ascensions/Momo/Breathing_Rhythm.webp"
    },
    {
      "name": "Hold Brush",
      "tier": "-",
      "tooltip": {
        "r1": "+40 Max Shield when staying in Blank Domain. +50% Shield recovery speed from Blank Domain, which lasts 3s after leaving Blank Domain.",
        "r2": "+80 Max Shield when staying in Blank Domain. +100% Shield recovery speed from Blank Domain, which lasts 3s after leaving Blank Domain.",
        "r3": "+120 Max Shield when staying in Blank Domain. +200% Shield recovery speed from Blank Domain, which lasts 5s after leaving Blank Domain.",
        "desc": "Being in Blank Domain boosts max shield and dramatically accelerates shield recovery speed."
      },
      "icon": "Resources/Ascensions/Momo/Hold_Brush.webp"
    }
  ]
};
