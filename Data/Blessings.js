var BLESSINGS = {
  general: [
    {name:"A Good Man",img:"Resources/Blessings/A_Good_Man.webp",cost:30,desc:"Reviving or being revived grants you +2%/s HP recovery, +5% Movement Speed and +30% Weapon and Skill DMG (Up to 10 stacks). Reset at every starting stage."},
    {name:"Jackpot",img:"Resources/Blessings/Jackpot.webp",cost:30,desc:"Get 2,000 Copper immediately. +50% all copper gained."},
    {name:"Endless Assault",img:"Resources/Blessings/Endless_Assault.webp",cost:30,desc:"Gain a secondary skill use every 3s. Secondary Skill Capacity gets doubled."},
    {name:"Ultimate Firearm",img:"Resources/Blessings/Ultimate_Firearm.webp",cost:60,desc:"There's a 75% chance to drop an enhanced weapon with at least 1 Exclusive Inscription."},
    {name:"Skill Freak",img:"Resources/Blessings/Skill_Freak.webp",cost:60,desc:"There is a 75%/25% chance for a Secondary Skill to deal 200%/300% DMG."},
    {name:"Field Proficiency",img:"Resources/Blessings/Field_Proficiency.webp",cost:60,desc:"Gain +10% Lucky Shot Chance and -6% Dash/Primary Skill cooldown, for every elite/boss killed or assisted on killing in the entire run, up to 10 stacks."},
    {name:"Supreme Craftsman",img:"Resources/Blessings/Supreme_Craftsman.webp",cost:60,desc:"You can reroll all inscriptions of a weapon at the craftsman. Craftsman can reroll each weapon up to 3 times. Reroll costs no copper."},
    {name:"Copycat",img:"Resources/Blessings/Copycat.webp",cost:60,desc:"Upon killing or assisting in killing an enhanced monster, you obtain their enhanced effects, which lasts for some time. Different enhanced effects will be applied at the same time while the same effect will be stacked (up to 3 stacks) and refreshed."},
    {name:"Craftsman's Inheritor",img:"Resources/Blessings/Craftsman_s_Inheritor.webp",cost:60,desc:"Cost no copper when upgrade/reforge/etch/reroll at the craftsman. -10% Weapon and Skill DMG for each extra non-cursed scroll when having more than 20 non-cursed scrolls."},
    {name:"Eye of Providence",img:"Resources/Blessings/Eye_of_Providence.webp",cost:90,desc:"Vaults and Peculiar Chests are visible on the minimap, and you will be able to acquire one extra Peculiar Chest every act."},
    {name:"Steady Profit",img:"Resources/Blessings/Steady_Profit.webp",cost:90,desc:"You can purchase 2 Enhanced Occult Scrolls from Phantom Peddler. Merch in Phantom Peddler can be refreshed once."},
    {name:"Painkiller",img:"Resources/Blessings/Painkiller.webp",cost:90,desc:"When inflicting an elemental effect to the enemy, there is a 100% chance to inflict all elemental effects (CD: 2s). Convert all negative Elemental Effects applied to the hero to bonus with opposite effects."},
    {name:"Overconsumption",img:"Resources/Blessings/Overconsumption.webp",cost:90,desc:"+300% Weapon and Skill DMG, -50% Cooldown, +50% Movement Speed, +50 Max HP and Max Shield/Armor. For every Legend/Rare/Normal Occult Scroll you have, -3%/2%/1% total bonus mentioned above."},
    {name:"Occult Booster",img:"Resources/Blessings/Occult_Booster.webp",cost:90,desc:"There is a 20% chance for any scroll to become their enhanced version when offered by a chest/dropped rewards."},
    {name:"Fake Death",img:"Resources/Blessings/Fake_Death.webp",cost:120,desc:"Upon taking lethal DMG, you will not be downed immediately, but enter the \"Fake Death\". Killing an enemy will end the \"Fake Death\" and be invincible for 3s (CD 45s)."},
    {name:"Ultimate Gambler",img:"Resources/Blessings/Ultimate_Gambler.webp",cost:120,desc:"You can refresh all available ascensions once per Goblet."},
    {name:"Counterviolence",img:"Resources/Blessings/Counterviolence.webp",cost:120,desc:"+1x CritX. Weapon damage has a 50% chance to become a Crit Hit."},
    {name:"Skilled Trick",img:"Resources/Blessings/Skilled_Trick.webp",cost:120,desc:"Everytime you use the Weapon Skill, +20% Lucky Shot Chance for 10s (up to 10 stacks)."},
    {name:"Armed Caster",img:"Resources/Blessings/Armed_Caster.webp",cost:120,desc:"+50% Skill damage for every 1x CritX of the held weapon."},
    {name:"Royal Guard",img:"Resources/Blessings/Royal_Guard.webp",cost:150,desc:"Guarantees elite monster at the end of a pre-BOSS stage."},
    {name:"Battle Scarred",img:"Resources/Blessings/Battle_Scarred.webp",cost:150,desc:"+5% HP/s. +1% DMG Resistance for every 2% HP you have."},
    {name:"First Strike",img:"Resources/Blessings/First_Strike.webp",cost:150,desc:"+5% Weapon DMG for every remaining ammo in the magazine."},
    {name:"Scrolls Master",img:"Resources/Blessings/Scrolls_Master.webp",cost:150,desc:"After choosing this blessing, Immediately obtain 3 random and enhanced scrolls which can be combined as spiritual link."}
  ],
  crown_prince: [
    {name:"Splinter Orb",img:"Resources/Blessings/Splinter_Orb.webp",cost:60,desc:"When casting Energy Orb, an additional energy orb will be launched respectively to the left and right of the main one at the same time. -1s Energy Orb cooldown for every enemy hit by an Energy Orb."},
    {name:"Smogbound Zone",img:"Resources/Blessings/Smogbound_Zone.webp",cost:120,desc:"+40% Smoke Grenade effective range, +5s duration; +20% DMG Resistance when you or your teammate is in the area of a smoke grenade. +50% Elemental DMG taken and +100% elemental effect chance of enemies when they are in the area of smoke grenade."},
    {name:"Elemental Maestro",img:"Resources/Blessings/Elemental_Maestro.webp",cost:150,desc:"Elemental DMG won't get affected by the defense type. +60% DMG to enemies in 2 types of elemental effect. +90% DMG to enemies in 3 types of elemental effect."},
    {name:"Elemental Orb",img:"Resources/Blessings/Elemental_Orb.webp",cost:150,desc:"Dealing Weapon DMG will create an Elemental Orb (CD: 3s). The type of elemental orb changes when reloading. -0.1s CD for Elemental Orb and +5% Elemental DMG for 10s when defeating a normal enemy affected by an Elemental Effect, or inflicting an Elemental Effect on an Elite/Boss monster. (up to 25 stacks)."}
  ],
  ao_bai: [
    {name:"Weapon Genius",img:"Resources/Blessings/Weapon_Genius.webp",cost:150,desc:"-50% Dual-Wield cooldown. +75% Lucky Shot Chance, and Weapon 1 & 2 share their highest weapon level while Dual-Wielding."},
    {name:"Atomic Bomb",img:"Resources/Blessings/Atomic_Bomb.webp",cost:120,desc:"When using a secondary skill, there is a 40% chance to toss all remaining grenades without consuming uses. +50% Explosive Grenade DMG for 1s, every time any grenade deals DMG (up to 1000%)."},
    {name:"Combat Elite",img:"Resources/Blessings/Combat_Elite.webp",cost:150,desc:"No longer suffer Movement Speed reduction from Special Ammo weapons. +25% Explosion DMG when Dual-Wielding for every meter of Explosion AoE. -0.5s duration of Dual-Wield for every Explosion DMG dealt. When not Dual-Wielding, -3 CDs of Dual-Wield every reload or use of Explosive Grenade."},
    {name:"Life Power",img:"Resources/Blessings/Life_Power.webp",cost:150,desc:"+2%/-2% Weapon DMG for every 1 HP restored/lost. The bonus is affected by Max HP, and will not below 0%."}
  ],
  qing_yan: [
    {name:"All or Nothing",img:"Resources/Blessings/All_or_Nothing.webp",cost:150,desc:"Consume all of Armor when hitting an enemy with Leap. +4% Leap DMG for each point of consumed Armor. -1s remaining Cooldown of Leap for every 10 points of consumed Armor."},
    {name:"Bladed Cleave",img:"Resources/Blessings/Bladed_Cleave.webp",cost:120,desc:"Cleave instantly kills normal/elite monsters with 25% HP or less, and bosses with 15% HP or less. +30% Cleave DMG for every remaining charge of Cleave."},
    {name:"Oppressor",img:"Resources/Blessings/Oppressor.webp",cost:150,desc:"Restoring or losing HP within the last 10 seconds increases Max Armor by the same amount of HP change (the max bonus is determined by your Max HP). Restoring or losing Armor within the last 10 seconds increases Weapon DMG and Skill DMG by the same percentage of Armor change (the max bonus is determined by your Max Armor)."},
    {name:"Double Tap",img:"Resources/Blessings/Double_Tap.webp",cost:150,desc:"Upon hitting an enemy with a weapon, deal DMG based on the weapon's Base DMG and Projectile count, including all bonuses applied to the triggering hit. (CD: 0.3s)"}
  ],
  lei_luo: [
    {name:"Thunder & Glory",img:"Resources/Blessings/Thunder_Glory.webp",cost:120,desc:"-50% Fatal Current Cooldown. For each enemy hit by a thunderbolt, +40% base DMG to the next thunderbolt for 10s. (Up to 30 stacks)"},
    {name:"High-Powered Arc",img:"Resources/Blessings/High_Powered_Arc.webp",cost:90,desc:"+3 bounces for Chain Lightning, +100% bouncing range. +150% Chain Lightning Base DMG for each increase to the maximum bounces of Chain Lightning."},
    {name:"Lightning Messenger",img:"Resources/Blessings/Lightning_Messenger.webp",cost:150,desc:"After dealing a crit hit, inflict Shock effect on the inflicted enemy and all enemies within 3m; When Lei Luo attacks an enemy affected by Shock effect, increases Weapon and Skill DMG by 200%."},
    {name:"Gradual Improvement",img:"Resources/Blessings/Gradual_Improvement.webp",cost:150,desc:"Gain 1 stack of Gradual Improvement for Crit Hit, while reduce 1 stack for Non-Crit Hit. Each stack adds up 0.3x CritX (up to 30 stacks)."}
  ],
  tao: [
    {name:"Sword Mastery",img:"Resources/Blessings/Sword_Mastery.webp",cost:90,desc:"+50% RoF while using Swords Out, +1 extra stack of Blade Heart (up to 3) for next Swords Out. You can gain stacks Blade Heart even when Swords Out is on cooldown."},
    {name:"Blossom Enthusiast",img:"Resources/Blessings/Blossom_Enthusiast.webp",cost:150,desc:"Hitting an unmarked enemy will mark them with Fatal Bloom. -6 hits required to trigger Fatal Bloom additional DMG."},
    {name:"Thorny Bloom",img:"Resources/Blessings/Thorny_Bloom.webp",cost:120,desc:"+160 base DMG of Fatal Bloom for each use of it for 30s (up to 10 stacks). When the mark disappears, Fatal Bloom will strike the enemy twice again, and the DMG of these two strikes will be increased: multiply by the number of times the enemy was hit by the sword during the mark duration."},
    {name:"Ice Blade",img:"Resources/Blessings/Ice_Blade.webp",cost:150,desc:"Flying Swords deal an additional 10% of an enemy's current HP as True DMG. (For elites/bosses, up to (5000 * the number of players in your squad) True DMG at most per hit)."}
  ],
  qian_sui: [
    {name:"Tsunami Punch",img:"Resources/Blessings/Tsunami_Punch.webp",cost:150,desc:"+2 uses for Tidal Aspis. +300% Aspis Slam DMG."},
    {name:"Power of the Ocean",img:"Resources/Blessings/Power_of_the_Ocean.webp",cost:150,desc:"When Fist Sensation reaches 15/40/80 stacks, gain Power of the Ocean status for 3s. During status duration, Fist Sensation stacks don't decrease, and each punch extends the duration by 1s, up to 3s."},
    {name:"Libra Warrior",img:"Resources/Blessings/Libra_Warrior.webp",cost:150,desc:"Fist Sensation grants extra weapon DMG which is equivalent to 125% of the bonuses to Striking Punch."},
    {name:"Overwhelming Abyss",img:"Resources/Blessings/Overwhelming_Abyss.webp",cost:150,desc:"Reduce Dash cooldown by 50%. Upon using Fierce Charge, consume 15% current Fist Sensation (each stack of Fist Sensation will consume an extra 0.5%), each Fist Sensation stack gives 80% DMG bonus."}
  ],
  xing_zhe: [
    {name:"Dimensional Strike",img:"Resources/Blessings/Dimensional_Strike.webp",cost:150,desc:"+2 Soul Strike uses. +30% Weapon DMG for every [Cudgel] hit performed, up to 10 stacks. Reset when taking DMG from an enemy."},
    {name:"Essence Drainer",img:"Resources/Blessings/Essence_Drainer.webp",cost:150,desc:"-30% Essence Chain cast time. For every Weapon Level of the current weapon, +40% Essence Chain DMG."},
    {name:"Primordial Unity",img:"Resources/Blessings/Primordial_Unity.webp",cost:150,desc:"Qi capacity doubled. +5% Lucky Shot Chance per weapon level. At max Qi: Shot costs 1/6 Qi stacks, and this shot's Lucky Shot bonus from this Spiritual Blessing is multiplied by N (N equals extra stacks consumed)."},
    {name:"Want Them All",img:"Resources/Blessings/Want_Them_All.webp",cost:150,desc:"Soul Strike can obtain both bonus effects of weapon in hand and backpack."}
  ],
  li: [
    {name:"Raging Inferno",img:"Resources/Blessings/Raging_Inferno.webp",cost:150,desc:"+45% Base DMG of Spiritual Flame for hitting one enemy with Spiritual Flame which consumed over 30 energy (up to 10 stacks, lasts for 90s). Recover 1 energy for every 2m moved."},
    {name:"Cataclysm",img:"Resources/Blessings/Cataclysm.webp",cost:150,desc:"+1% DMG of Blazing Meteor for every 1 energy stored. When casting Blazing Meteor at a target, cast Blazing Meteor on all enemies within 8m (CD 4s). (Every remaining Blazing Meteor use will reduce the cooldown by 0.1s, up to 3s)"},
    {name:"Flame Dance",img:"Resources/Blessings/Flame_Dance.webp",cost:150,desc:"+30% DMG and +5% enemy DMG taken when inflicting the Burning Effect on the enemy. (up to 10 stacks)"},
    {name:"Energy Draining",img:"Resources/Blessings/Energy_Draining.webp",cost:150,desc:"After casting Spiritual Flame, enter Energy Draining state: Consume 10% of energy capacity per second, +20% Movement Speed, +20% RoF, +300% Weapon DMG. Gain 1 stack for every 30 energy consumed. +50% bonus effect each stack, up to 2 stacks (+1 max stacks per 60 energy capacity). It ends when re-casting Spiritual Flame or energy runs out."}
  ],
  zi_xiao: [
    {name:"Star Compass",img:"Resources/Blessings/Star_Compass.webp",cost:150,desc:"+200% total DMG and +1 use of Falling Star. Affected by Occult Scrolls in the backpack, there is a chance to upgrade Astrohouse quality of Falling Star by 1 level. Falling Star with Legendary Astrohouse will obtain extra effect: when Falling Star deals continuous DMG to a single enemy for 0.75s, it will deal 2400 DMG to enemies within 3.5m."},
    {name:"Explosive Hand",img:"Resources/Blessings/Explosive_Hand.webp",cost:150,desc:"When a card hits an enemy, trigger a 5m Explosion, dealing card DMG once to enemies in range. Obtain the same Astroaspects as the previous slot through Astroforecast. Clear Astrohouse and gain Skill DMG for 7s if slots are full. There is a chance to gain a bonus without clearing Astrohouse. Normal Astrohouse: +80% total DMG. Rare Astrohouse: +160% total DMG. Legendary Astrohouse: +320% total DMG."},
    {name:"Functional Deck",img:"Resources/Blessings/Functional_Deck.webp",cost:150,desc:"+50% Weapon DMG for 5s when consuming Astroaspects, up to 300%. Every 6 Astroaspects consumed allows drawing a card with different effects for 10s. Each card effect stacks up to 3. Normal: +40% Lucky Shot Chance; Rare: +30% RoF; Legendary: +40% Movement Speed, 40% chance for +1 Projectile; Wild: All card effects."},
    {name:"Variable Scrolls",img:"Resources/Blessings/Variable_Scrolls.webp",cost:150,desc:"Every occult scroll can be reset one more time. Obtain 1 extra time to reset scrolls when acquiring 1 ascension. There is a 50% chance to upgrade scrolls to enhanced scrolls when resetting."}
  ],
  nona: [
    {name:"Pair of Us",img:"Resources/Blessings/Pair_of_Us.webp",cost:150,desc:"Iron Wing will not be knocked down as long as Nona is standing. +1% DMG for each 1 point of HP capacity Iron Wing has."},
    {name:"Fire Coverage",img:"Resources/Blessings/Fire_Coverage.webp",cost:150,desc:"+40% Missile DMG for 5s for each missile launched by Nona and Iron Wing that deals DMG (up to 20 stacks). Use Redeployment to gain 4 stacks immediately."},
    {name:"Same Boat",img:"Resources/Blessings/Same_Boat.webp",cost:150,desc:"30% of the DMG taken by Nona is shared to Iron Wing. For 5s after Iron Wing deals DMG to an enemy, +3x Weapon CritX and +150% Weapon DMG for Nona when attacking the same enemy. For 5s after Nona deals damage to an enemy, Iron Wing - Strike Mode/Fire Mode will recover 10%/5% HP when attacking the same enemy."},
    {name:"Mecha Crash",img:"Resources/Blessings/Mecha_Crash.webp",cost:150,desc:"+50% Total DMG of Mecha Drop. The DMG of the next 3 pistol shots after using Mecha Drop will be stored and dealt in the next Mecha Drop. -0.5s cooldown of it for every enemy hit by the pistol."}
  ],
  lyn: [
    {name:"Ultimate Execution",img:"Resources/Blessings/Ultimate_Execution.webp",cost:150,desc:"+50% total DMG of Frost Burial. When the target is unbalanced or HP is below Lethal Line, deal Frost Burial DMG to 1 additional enemy."},
    {name:"Cold Afterwind",img:"Resources/Blessings/Cold_Afterwind.webp",cost:150,desc:"Frozen Grenade explosion has a 100% chance to randomly shatter 1 Weak Spot in the area and cause an extra explosion. Each extra explosion halves the trigger chance, DMG and explosion range."},
    {name:"Full of Flaws",img:"Resources/Blessings/Full_of_Flaws.webp",cost:150,desc:"+1 Enemy's Weak Spot capacity, -50% Weak Spot generation interval, -60% Unbalanced chance. Hitting a Weak Spot causes other Weak Spots to take 50% DMG."},
    {name:"Shiver in Bone",img:"Resources/Blessings/Shiver_in_Bone.webp",cost:150,desc:"13% chance to Unbalance enemies when dealing DMG to them. +50% total DMG to Unbalanced enemies."}
  ],
  momo: [
    {name:"Rebirth from Brush",img:"Resources/Blessings/Rebirth_from_Brush.webp",cost:150,desc:"+200% Final Ink DMG. Using Ink Splash will cost more Ink Points, up to 30 points. +40% final DMG for each extra Ink Point cost. Automatically gain 1 stack per second, picking up Ink Orb will gain 1 stack, up to 24 stacks. If costs 24 stacks to use Ink Form, Momo will gain 15 Ink Points and generate a batch of Ink Orbs on the field."},
    {name:"Overflowing Ink",img:"Resources/Blessings/Overflowing_Ink.webp",cost:150,desc:"+2% Base DMG of Drawing Come True for each point of the Shield cap. When Ink Points exceed 20, costs 20 Ink Points to automatically release a Drawing Come True to the nearest enemy, this skill will increase final DMG by 300%, +100% Ink Point gain for the next 12s."},
    {name:"Inkwash Fusion",img:"Resources/Blessings/Inkwash_Fusion.webp",cost:150,desc:"+30 Ink Point cap. +1% Total Weapon DMG for each Ink Point (Ink Spirit reduces gain by 75%). In Blank Domain, gain 2 Ink Points and 3 weapon skill resources per second. After damaging enemies, gain 20 Ink Points (triggers once, reset after leaving battle)."},
    {name:"Soul Sublimation",img:"Resources/Blessings/Soul_Sublimation.webp",cost:150,desc:"When dealing DMG in Ink Domain, +900% final DMG and gain 2 Ink Points, triggers once per enemy every 3s. This spiritual blessing effect will be increased by 25% for every 30% Movement Speed bonus."}
  ],
  cang_jue: [
    {name:"Vigour Immolation",img:"Resources/Blessings/Vigour_Immolation.webp",cost:150,desc:"Can cast [Enhanced Cloudbind Seal] when Vigour ≥60; consumes all Vigour, +0.5% final Weapon DMG per Vigour spent for 12s. Bonus increases by 200% when hitting [Shadowbind] enemies from [Enhanced Cloudbind Seal]. If [Shadowbind] ends early, recover 5 Vigour per second remaining."},
    {name:"Shadow Merge",img:"Resources/Blessings/Shadow_Merge.webp",cost:150,desc:"Each time [Shadowbind] is applied, Final Skill DMG +6% for 8s (up to 120%). Every 4s, randomly applies [Shadowbind] to 3 unaffected enemies. If fewer than 3 enemies are available, restore 8 Vigour per missing target."},
    {name:"Unrivaled Swiftness",img:"Resources/Blessings/Unrivaled_Swiftness.webp",cost:150,desc:"During [Rage Morph]: +3 Vigour/s. Gain 1 stack (max 6) per 60 Vigour spent or per 10 Combo gained. At 6 stacks, Primary Skill consumes all stacks, fully restores HP, and enters [Unrivaled] for 20s. When [Unrivaled] ends, cast [Swift Shadow Style] dealing +50% final DMG per stack consumed."},
    {name:"Vigour Surge",img:"Resources/Blessings/Vigour_Surge.webp",cost:150,desc:"+60 Max Vigour. Passively gain Vigour equal to 3% of max Vigour per second. Entering or exiting [Fist Stance] grants an additional 2% max Vigour per second for 20s."}
  ],
  yoyo: [
    {name:"Forest Infusion",img:"Resources/Blessings/Forest_Infusion.webp",cost:150,desc:"Within [Spirit Summon] area, [Leaf Spirit] gains +50% attack speed and guaranteed Elemental Effect on hit. After summoning 250 total [Leaf Spirit], [Spirit Summon] fuses 3 [Leaf Spirit] in range into 1 [Forest Spirit] with 250% Attack Power, AoE normal attacks, and a melee skill dealing Attack Power*200% DMG."},
    {name:"Leaf Essence",img:"Resources/Blessings/Leaf_Essence.webp",cost:150,desc:"Auto-picks up Seeds within 12m; +5% [Parasite] final DMG per pickup for 10s (max 200%). When [Parasite] stacks on an enemy exceed the limit, instantly deal 50% [Parasite] DMG per excess stack."},
    {name:"Spiritual Domain",img:"Resources/Blessings/Spiritual_Domain.webp",cost:150,desc:"[Spirit Summon] skill range doubled. Each Weapon Skill cast grants 1 stack (2 stacks if cast inside Nature Domain); each stack gives +15% Weapon final DMG Bonus and +7.5% skill final DMG Bonus for 10s (max 10 stacks)."},
    {name:"Corrosive Wither",img:"Resources/Blessings/Corrosive_Wither.webp",cost:150,desc:"+20% Corrosion DMG for 10s per Decay Effect triggered (max 200%). Every 4 triggers: imprison the enemy for 1s and gain +50% Movement Speed for 2s. Every 9 triggers: +1% permanent final Corrosion DMG (max 80%, counts triggers before this blessing was obtained)."}
  ],
};
