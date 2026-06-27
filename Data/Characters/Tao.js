(window.CHARACTERS = window.CHARACTERS || {})["Tao"] = {
  "id": "Tao",
  "name": "Tao",
  "background": "Resources/Backgrounds/BG_Hero_Bunny.webp",
  "portrait": "Resources/Portraits/Tao.webp",
  "trees": [
    {
      "name": "Raging Bloom",
      "subtitle": "Enhance Fatal Bloom"
    },
    {
      "name": "Mainstay Weapon",
      "subtitle": "Enhance Combat Prowess"
    },
    {
      "name": "Blade Rain",
      "subtitle": "Enhance Blade Manipulation"
    }
  ],
  "ascensions": [
    {
      "name": "Glowing Bloom",
      "tier": "-",
      "tooltip": {
        "r1": "+100% [Fatal Bloom] base DMG.",
        "r2": "+200% [Fatal Bloom] base DMG.",
        "r3": "+300% [Fatal Bloom] base DMG. -2 hits required to trigger [Fatal Bloom] additional DMG.",
        "desc": "Raw Fatal Bloom damage multiplier that also reduces how many hits are needed to trigger its secondary explosion."
      },
      "icon": "Resources/Ascensions/Tao/Glowing_Bloom.webp"
    },
    {
      "name": "Cursed Mark",
      "tier": "-",
      "tooltip": {
        "r1": "Reduce enemy's movement speed by 30% and DMG dealt by 30% when the enemy is marked by [Fatal Bloom].",
        "r2": "Reduce enemy's movement speed by 50% and DMG dealt by 45% when the enemy is marked by [Fatal Bloom].",
        "r3": "Reduce enemy's movement speed by 70% and DMG dealt by 60% when the enemy is marked by [Fatal Bloom].",
        "desc": "Marked enemies are slowed and deal less damage — strong crowd control and survivability layer."
      },
      "icon": "Resources/Ascensions/Tao/Cursed_Mark.webp"
    },
    {
      "name": "Flower Chain",
      "tier": "-",
      "tooltip": {
        "r1": "Hitting an enemy marked by [Fatal Bloom] with a weapon deals 100% Base Weapon DMG to up to 2 other enemies within 15m, with a 0% chance to hit twice, and marks them with [Fatal Bloom].",
        "r2": "Hitting an enemy marked by [Fatal Bloom] with a weapon deals 100% Base Weapon DMG to up to 3 other enemies within 15m, with a 30% chance to hit twice, and marks them with [Fatal Bloom].",
        "r3": "Hitting an enemy marked by [Fatal Bloom] with a weapon deals 100% Base Weapon DMG to up to 4 other enemies within 15m, with a 100% chance to hit twice, and marks them with [Fatal Bloom].",
        "desc": "Shooting a marked enemy bounces weapon damage to nearby enemies and marks them too — spreads Fatal Bloom rapidly."
      },
      "icon": "Resources/Ascensions/Tao/Flower_Chain.webp"
    },
    {
      "name": "No Escape",
      "tier": "-",
      "tooltip": {
        "base": "Enemies marked by [Fatal Bloom] take +20% DMG, and the flying swords summoned by [Swords Out] would home in on marked enemies.",
        "desc": "Marked enemies take increased damage from all sources, and flying swords automatically home in on them."
      },
      "icon": "Resources/Ascensions/Tao/No_Escape.webp"
    },
    {
      "name": "Mark Chaser",
      "tier": "-",
      "tooltip": {
        "r1": "Each time [Fatal Bloom] marks an unmarked enemy, increase weapon DMG and skill DMG by +10% for 8s, up to +40%.",
        "r2": "Each time [Fatal Bloom] marks an unmarked enemy, increase weapon DMG and skill DMG by +20% for 8s, up to +80%.",
        "r3": "Each time [Fatal Bloom] marks an unmarked enemy, increase weapon DMG and skill DMG by +30% for 10s, up to +150%.",
        "desc": "Each new enemy you mark gives a timed damage boost — rewards spreading marks to multiple targets quickly."
      },
      "icon": "Resources/Ascensions/Tao/Mark_Chaser.webp"
    },
    {
      "name": "Blade of Bloom",
      "tier": "-",
      "tooltip": {
        "r1": "After casting [Fatal Bloom] on an enemy, summon flying swords equal to 100% of current [Blade Heart] stacks, rounded down. Each flying sword then homes in on a random marked enemy.",
        "r2": "After casting [Fatal Bloom] on an enemy, summon flying swords equal to 200% of current [Blade Heart] stacks, rounded down. Each flying sword then homes in on a random marked enemy.",
        "r3": "After casting [Fatal Bloom] on an enemy, summon flying swords equal to 250% of maximum [Blade Heart] stacks, rounded down. Each flying sword then homes in on a random marked enemy.",
        "desc": "Casting Fatal Bloom auto-launches flying swords proportional to Blade Heart stacks — big instant burst."
      },
      "icon": "Resources/Ascensions/Tao/Blade_of_Bloom.webp"
    },
    {
      "name": "Empathy with Sword",
      "tier": "-",
      "tooltip": {
        "r1": "When dealing weapon DMG to an enemy, there's a 10% chance to summon a flying sword with an additional 0% skill DMG to hit the same enemy.",
        "r2": "When dealing weapon DMG to an enemy, there's a 10% chance to summon a flying sword with an additional +50% skill DMG to hit the same enemy.",
        "r3": "When dealing any DMG to an enemy, there's a 10% chance to summon a flying sword with an additional +100% skill DMG to hit the same enemy.",
        "desc": "Weapon shots have a random chance to auto-fire a bonus flying sword at the same target."
      },
      "icon": "Resources/Ascensions/Tao/Empathy_with_Sword.webp"
    },
    {
      "name": "Sword Enthusiast",
      "tier": "-",
      "tooltip": {
        "r1": "For every flying sword summoned, increase weapon DMG and skill DMG by +1.5% and lucky shot chance by +2% for 8s.",
        "r2": "For every flying sword summoned, increase weapon DMG and skill DMG by +2.5% and lucky shot chance by +2% for 8s.",
        "r3": "For every flying sword summoned, increase weapon DMG and skill DMG by +4% and lucky shot chance by +2% for 10s.",
        "desc": "Each summoned flying sword temporarily increases weapon and skill damage — scales with how many swords you summon."
      },
      "icon": "Resources/Ascensions/Tao/Sword_Enthusiast.webp"
    },
    {
      "name": "Warlike Blade",
      "tier": "-",
      "tooltip": {
        "r1": "For every 10 ammo consumed, for the next 3 seconds, increase RoF by +10%, accuracy by +10%, and there's a 5% chance to recover ammo consumed when firing. (Can be stacked up to 3 times)",
        "r2": "For every 10 ammo consumed, for the next 3 seconds, increase RoF by +15%, accuracy by +15%, and there's a 10% chance to recover ammo consumed when firing. (Can be stacked up to 3 times)",
        "r3": "For every 10 ammo consumed, for the next 3 seconds, increase RoF by +20%, accuracy by +20%, and there's a 15% chance to recover ammo consumed when firing. (Can be stacked up to 5 times)",
        "desc": "Sustained firing builds fire rate, accuracy, and an ammo recovery chance — rewards keeping the trigger held."
      },
      "icon": "Resources/Ascensions/Tao/Warlike_Blade.webp"
    },
    {
      "name": "Swordsman",
      "tier": "-",
      "tooltip": {
        "base": "For every stack of [Blade Heart] you own, increase weapon DMG and skill DMG by +8%.",
        "desc": "Passive weapon and skill damage bonus per Blade Heart stack — the foundation everything else scales from."
      },
      "icon": "Resources/Ascensions/Tao/Swordsman.webp"
    },
    {
      "name": "Sword Guard",
      "tier": "-",
      "tooltip": {
        "r1": "For every flying sword summoned, increase max shield by 2 for 6s, and recover 2 shield.",
        "r2": "For every flying sword summoned, increase max shield by 3 for 7s, and recover 3 shield.",
        "r3": "For every flying sword summoned, increase max shield by 4 for 8s, and recover 4 shield. When the max shield bonus exceeds 20 stacks, increase shield recharging speed by +50%.",
        "desc": "Flying swords temporarily restore and increase max shield on each summon — sustain through offense."
      },
      "icon": "Resources/Ascensions/Tao/Sword_Guard.webp"
    },
    {
      "name": "Ammo Extractor",
      "tier": "-",
      "tooltip": {
        "r1": "Killing an enemy instantly recovers 50% ammo to the magazine and increases weapon DMG for subsequent shots by +40% based on ammo recovered (including excess ammo).",
        "r2": "Killing an enemy instantly recovers 75% ammo to the magazine and increases weapon DMG for subsequent shots by +50% based on ammo recovered (including excess ammo).",
        "r3": "Killing an enemy instantly recovers 100% ammo to the magazine and increases weapon DMG for subsequent shots by +100% based on ammo recovered (including excess ammo).",
        "desc": "Kills instantly refill part of your magazine and grant bonus weapon damage based on ammo recovered."
      },
      "icon": "Resources/Ascensions/Tao/Ammo_Extractor.webp"
    },
    {
      "name": "Sword Shadow",
      "tier": "-",
      "tooltip": {
        "r1": "Each stack of [Blade Heart] summons 1 additional flying sword with [Swords Out].",
        "r2": "Each stack of [Blade Heart] summons 2 additional flying swords with [Swords Out].",
        "r3": "Each stack of [Blade Heart] summons 3 additional flying swords with [Swords Out].",
        "desc": "Swords Out summons extra flying swords per Blade Heart stack — dramatically amplifies sword output."
      },
      "icon": "Resources/Ascensions/Tao/Sword_Shadow.webp"
    },
    {
      "name": "Epic Swordcraft",
      "tier": "-",
      "tooltip": {
        "r1": "+100% Flying Sword base DMG.",
        "r2": "+200% Flying Sword base DMG.",
        "r3": "+300% Flying Sword base DMG.",
        "desc": "Raw flying sword damage multiplier — essential if flying swords are your primary damage source."
      },
      "icon": "Resources/Ascensions/Tao/Epic_Swordcraft.webp"
    },
    {
      "name": "Amplified Sword",
      "tier": "-",
      "tooltip": {
        "r1": "After hitting an enemy with a flying sword, the inflicted enemy takes +4% DMG from flying swords within 1s. (Can be stacked)",
        "r2": "After hitting an enemy with a flying sword, the inflicted enemy takes +7% DMG from flying swords within 1s. (Can be stacked)",
        "r3": "After hitting an enemy with a flying sword, the inflicted enemy takes +10% DMG from flying swords within 1.5s. (Can be stacked)",
        "desc": "Flying sword hits apply a stacking debuff making the enemy take increased sword damage."
      },
      "icon": "Resources/Ascensions/Tao/Amplified_Sword.webp"
    },
    {
      "name": "Sword Defense",
      "tier": "-",
      "tooltip": {
        "r1": "+15% DMG Resistance while casting [Swords Out].",
        "r2": "+20% DMG Resistance while casting [Swords Out].",
        "r3": "+25% DMG Resistance and HP will not drop below 1 while casting [Swords Out].",
        "desc": "Grants damage resistance while Swords Out is active — using your offensive skill also makes you tankier."
      },
      "icon": "Resources/Ascensions/Tao/Sword_Defense.webp"
    },
    {
      "name": "Furious Wave",
      "tier": "-",
      "tooltip": {
        "base": "Flying sword has a 40% chance to deal double damage, and there is an additional 20% chance to deal 3 times the damage when hitting enemies who are marked by [Fatal Bloom].",
        "desc": "Flying swords randomly deal double or triple damage, especially against enemies marked by Fatal Bloom."
      },
      "icon": "Resources/Ascensions/Tao/Furious_Wave.webp"
    },
    {
      "name": "Luminous Heart",
      "tier": "-",
      "tooltip": {
        "r1": "[Blade Heart] base stack +1, max stack +1.",
        "r2": "[Blade Heart] base stack +2, max stack +2.",
        "r3": "[Blade Heart] base stack +3, max stack +3. Ammo consumption required to gain a stack -5.",
        "desc": "Increases starting and maximum Blade Heart stacks — expands the core resource that all other skills scale from."
      },
      "icon": "Resources/Ascensions/Tao/Luminous_Heart.webp"
    }
  ]
};
