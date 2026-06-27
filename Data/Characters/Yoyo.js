(window.CHARACTERS = window.CHARACTERS || {})["Yoyo"] = {
  "id": "Yoyo",
  "name": "Yoyo",
  "background": "Resources/Backgrounds/BG_Hero_Doe.webp",
  "portrait": "Resources/Portraits/Yoyo.webp",
  "trees": [
    {
      "name": "Hex Bloodline",
      "subtitle": "Enhance Parasite"
    },
    {
      "name": "Forest Decree",
      "subtitle": "Enhance Leaf Spirit"
    },
    {
      "name": "Soul Core",
      "subtitle": "Enhance Weapon Skill"
    }
  ],
  "ascensions": [
    {
      "name": "Parasite Mastery",
      "tier": "-",
      "tooltip": {
        "r1": "Increase +150% [Parasite] DMG.",
        "r2": "Increase +300% [Parasite] DMG.",
        "r3": "Increase +450%; 50% per stack [Parasite] DMG.",
        "desc": "Raw Parasite damage multiplier; at rank 3, each individual stack contributes its own damage bonus."
      },
      "icon": "Resources/Ascensions/Yoyo/Parasite_Mastery.webp"
    },
    {
      "name": "Allies Summon",
      "tier": "-",
      "tooltip": {
        "r1": "When [Seed] spawns, +30% chance to generate 1 [Leaf Spirit] nearby. This [Leaf Spirit] has +50% attack speed, no attack range limit, applies 1 stacks of [Parasite], and vanishes after 3 attacks.",
        "r2": "When [Seed] spawns, +45% chance to generate 1 [Leaf Spirit] nearby. This [Leaf Spirit] has +50% attack speed, no attack range limit, applies 1 stacks of [Parasite], and vanishes after 4 attacks.",
        "r3": "When [Seed] spawns, +60% chance to generate 1 [Leaf Spirit] nearby. This [Leaf Spirit] has +50% attack speed, no attack range limit, applies 2 stacks of [Parasite], and vanishes after 3 attacks.",
        "desc": "Seeds have a chance to spawn a Leaf Spirit with high attack speed that applies Parasite stacks and then vanishes."
      },
      "icon": "Resources/Ascensions/Yoyo/Allies_Summon.webp"
    },
    {
      "name": "Rapid Decay",
      "tier": "-",
      "tooltip": {
        "r1": "[Parasite] trigger interval reduced by 0.8s, 30% chance to not consume stacks on trigger.",
        "r2": "[Parasite] trigger interval reduced by 0.6s, 50% chance to not consume stacks on trigger.",
        "r3": "[Parasite] trigger interval reduced by 0.4s, 70% chance to not consume stacks on trigger.",
        "desc": "Parasite triggers more often and has a growing chance to not consume stacks — faster cycling without running dry."
      },
      "icon": "Resources/Ascensions/Yoyo/Rapid_Decay.webp"
    },
    {
      "name": "Nature Reincarnation",
      "tier": "-",
      "tooltip": {
        "r1": "When Parasite triggers, 25% chance to attach 1 Seed to the enemy, increasing Parasite DMG taken by 20% (Max 3 stacks).",
        "r2": "When Parasite triggers, 35% chance to attach 1 Seed to the enemy, increasing Parasite DMG taken by 25% (Max 4 stacks).",
        "r3": "When Parasite triggers, 45% chance to attach 1 Seed to the enemy, increasing Parasite DMG taken by 30% (Max 5 stacks). At max stacks, Roots enemy for 1s (per enemy, 4s cooldown).",
        "desc": "Parasite triggering can attach Seeds that amplify Parasite damage taken; at rank 3, max stacks root the enemy."
      },
      "icon": "Resources/Ascensions/Yoyo/Nature_Reincarnation.webp"
    },
    {
      "name": "Forest Boon",
      "tier": "-",
      "tooltip": {
        "r1": "Secondary skill capacity increased by +4. [Leaf Spirit]'s attacks have a 20% chance to drop Secondary Skill supply.",
        "r2": "Secondary skill capacity increased by +8. [Leaf Spirit]'s attacks have a 30% chance to drop Secondary Skill supply.",
        "r3": "Secondary skill capacity increased by +12. [Leaf Spirit]'s attacks have a 40% chance to drop Secondary Skill supply.",
        "desc": "More Secondary Skill charges, and Leaf Spirit attacks have a chance to drop Secondary Skill supplies."
      },
      "icon": "Resources/Ascensions/Yoyo/Forest_Boon.webp"
    },
    {
      "name": "Spore Spread",
      "tier": "-",
      "tooltip": {
        "base": "When an enemy with at least 5 stacks of [Parasite] is defeated, its stacks spread to one enemy within 10m. If max stacks are reached, any excess stacks spread to the next enemy (CD 2s.). When an enemy's [Parasite] reaches max stacks, it can be absorbed by [Verdant Orb].",
        "desc": "Parasite stacks spread to nearby enemies on kill and can be absorbed by Verdant Orb at max stacks."
      },
      "icon": "Resources/Ascensions/Yoyo/Spore_Spread.webp"
    },
    {
      "name": "Spirit Enhancement",
      "tier": "-",
      "tooltip": {
        "r1": "Increase [Leaf Spirit] DMG by +120.",
        "r2": "Increase [Leaf Spirit] DMG by +240.",
        "r3": "Increase [Leaf Spirit] DMG by +360, triggers an extra attack on Corrosive (Max 1 trigger per 1s).",
        "desc": "Flat Leaf Spirit damage increase; at rank 3, Corrosive effects additionally trigger extra Leaf Spirit attacks."
      },
      "icon": "Resources/Ascensions/Yoyo/Spirit_Enhancement.webp"
    },
    {
      "name": "Vernal Emergence",
      "tier": "-",
      "tooltip": {
        "r1": "Periodically summon 1 [Leaf Spirit] (30% HP) every 5s. Each hit reduces [Spirit Summon] CD by -0.1s.",
        "r2": "Periodically summon 1 [Leaf Spirit] (40% HP) every 4s. Each hit reduces [Spirit Summon] CD by -0.2s.",
        "r3": "Periodically summon 1 [Leaf Spirit] (50% HP) every 3s. Each hit reduces [Spirit Summon] CD by -0.3s.",
        "desc": "Periodically auto-summons Leaf Spirits based on max HP; each Leaf Spirit hit reduces Spirit Summon cooldown."
      },
      "icon": "Resources/Ascensions/Yoyo/Vernal_Emergence.webp"
    },
    {
      "name": "Vitality Surge",
      "tier": "-",
      "tooltip": {
        "r1": "[Leaf Spirit]'s first attack deals 100% final DMG. Each [Leaf Spirit] hit increases enemies' [Leaf Spirit] final DMG Taken by 3% (up to 60%).",
        "r2": "[Leaf Spirit]'s first attack deals 250% final DMG. Each [Leaf Spirit] hit increases enemies' [Leaf Spirit] final DMG Taken by 4% (up to 100%).",
        "r3": "[Leaf Spirit]'s first attack deals 400% final DMG. Each [Leaf Spirit] hit increases enemies' [Leaf Spirit] final DMG Taken by 5% (up to 150%).",
        "desc": "Leaf Spirit's first hit deals bonus final damage, and repeated hits ramp up how much Leaf Spirit damage enemies take."
      },
      "icon": "Resources/Ascensions/Yoyo/Vitality_Surge.webp"
    },
    {
      "name": "Lush Foliage",
      "tier": "-",
      "tooltip": {
        "r1": "[Leaf Spirit] max HP increased by +20 and attack range increased by +5m.",
        "r2": "[Leaf Spirit] max HP increased by +30 and attack range increased by +10m.",
        "r3": "[Leaf Spirit] max HP increased by +40 and attack range increased by Unlimited. After casting [Spirit Summon], if no enemies are in the area, all [Leaf Spirit] summoned gain +50% attack speed, +1 attack Projectiles, and each attack costs 10 HP.",
        "desc": "Leaf Spirit HP and range increase; at rank 3, unlimited range and powerful attack bonuses when no nearby enemies exist."
      },
      "icon": "Resources/Ascensions/Yoyo/Lush_Foliage.webp"
    },
    {
      "name": "Guardian Spirit",
      "tier": "-",
      "tooltip": {
        "r1": "Per [Leaf Spirit] summoned: Recover 10 shield and Increase Max shield by +10 for 2s.",
        "r2": "Per [Leaf Spirit] summoned: Recover 15 shield and Increase Max shield by +15 for 3s. [Leaf Spirit] taunts enemies within 10m on spawn.",
        "r3": "Per [Leaf Spirit] summoned: Recover 20 shield and Increase Max shield by +20 for 3s. [Leaf Spirit] taunts all enemies within 10m. On fatal damage, consume 1 [Leaf Spirit] to negate the damage and fully restore Total HP (CD 120s).",
        "desc": "Each Leaf Spirit summoned restores shield and boosts max shield; higher ranks add taunts and a one-time deathsave."
      },
      "icon": "Resources/Ascensions/Yoyo/Guardian_Spirit.webp"
    },
    {
      "name": "Forest Domain",
      "tier": "-",
      "tooltip": {
        "base": "Enemies in domain: +100% chance to be affected by Elemental Effect; +20% final DMG taken.",
        "desc": "Domain boosts elemental effect chance and increases damage taken by all enemies inside — blanket area amplifier."
      },
      "icon": "Resources/Ascensions/Yoyo/Forest_Domain.webp"
    },
    {
      "name": "Deep Corrosion",
      "tier": "-",
      "tooltip": {
        "r1": "+40 Corrosion DMG.",
        "r2": "+80 Corrosion DMG.",
        "r3": "+120 Corrosion DMG. At Lv.3, Decay effect's Slow effect, +30%.",
        "desc": "Increases base Corrosion damage; at rank 3, the Decay slow effect also becomes stronger."
      },
      "icon": "Resources/Ascensions/Yoyo/Deep_Corrosion.webp"
    },
    {
      "name": "New Dawn",
      "tier": "-",
      "tooltip": {
        "r1": "After 3 casts of Weapon Skill, refund 100% Weapon Skill resources next Weapon Skill cast.",
        "r2": "After 2 casts of Weapon Skill, refund 100% Weapon Skill resources next Weapon Skill cast.",
        "r3": "After 3 casts of Weapon Skill, refund 100% Weapon Skill resources next 2 Weapon Skills cast.",
        "desc": "Every few Weapon Skill casts, the next cast (or two at rank 3) costs no resources — built-in resource cycling."
      },
      "icon": "Resources/Ascensions/Yoyo/New_Dawn.webp"
    },
    {
      "name": "Energy Recall",
      "tier": "-",
      "tooltip": {
        "r1": "Per 1 Weapon Skill resources used, next Weapon Skill's Lucky Shot Chance increases by +2% and has 1% to deal 1 extra hit.",
        "r2": "Per 1 Weapon Skill resources used, next Weapon Skill's Lucky Shot Chance increases by +4% and has 2% to deal 1 extra hit.",
        "r3": "Per 1 Weapon Skill resources used, next Weapon Skill's Lucky Shot Chance increases by +8% and has 3% to deal 1 extra hit.",
        "desc": "Weapon Skill resource usage accumulates Lucky Shot Chance and a chance for bonus hits on the next cast."
      },
      "icon": "Resources/Ascensions/Yoyo/Energy_Recall.webp"
    },
    {
      "name": "Thornfield",
      "tier": "-",
      "tooltip": {
        "r1": "Increases DMG from both Yoyo and [Leaf Spirit] by +0.4% per 1% slow on enemy.",
        "r2": "Increases DMG from both Yoyo and [Leaf Spirit] by +0.8% per 1% slow on enemy.",
        "r3": "Increases DMG from both Yoyo and [Leaf Spirit] by +1.2% per 1% slow on enemy. At Lv.3, Weapon Skill inflicts 30% slow on hit, lasts for 5s.",
        "desc": "Both Yoyo and Leaf Spirit deal more damage per percent of slow on an enemy; rank 3 also applies a slow on Weapon Skill hits."
      },
      "icon": "Resources/Ascensions/Yoyo/Thornfield.webp"
    },
    {
      "name": "Natural Shield",
      "tier": "-",
      "tooltip": {
        "r1": "Activate a nature field barrier that blocks projectiles and absorb up to 250 damage for Yoyo inside.",
        "r2": "Activate a nature field barrier that blocks projectiles and absorb up to 500 damage for Yoyo inside.",
        "r3": "Activate a nature field barrier that blocks projectiles and absorb up to 750 damage for Yoyo inside.",
        "desc": "Summons a projectile-blocking barrier around Yoyo that absorbs a fixed amount of incoming damage."
      },
      "icon": "Resources/Ascensions/Yoyo/Natural_Shield.webp"
    },
    {
      "name": "Mana Convert",
      "tier": "-",
      "tooltip": {
        "base": "+50% Skill DMG Bonus on Staff Weapons, +50% Weapon Skill DMG Bonus on Staff Weapons.",
        "desc": "Flat Skill and Weapon Skill damage bonus exclusively for Staff-type weapons — mandatory for staff builds."
      },
      "icon": "Resources/Ascensions/Yoyo/Mana_Convert.webp"
    }
  ]
};
