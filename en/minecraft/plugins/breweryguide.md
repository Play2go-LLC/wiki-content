---
authors:
  - c1oudychan
---

# Brewery: Guide

## How do you brew drinks? {#how}

Brewing has only three stages: fermentation, distillation and aging. Not every drink needs all three; the recipe says which ones it needs. Here is each of them in detail:

## Fermentation {#fermentation}

To ferment a drink you need a cauldron filled with water with an open fire under it (light it on netherrack so it does not go out) or a campfire.

Cauldrons can stand right next to each other, as long as each has a fire or campfire under it.

Once the cauldron is ready, take the ingredients listed in the recipe in your hand and right-click the cauldron.

Each recipe also states the fermentation time.

To keep track of it, right-click the cauldron with a regular clock: a chat message shows how much time (in minutes) has passed since the last ingredient was added.

The time is shown only from the third minute; during the first two you get the message "The cauldron has just started boiling".

When the time stated in the recipe has passed, take an empty bottle and right-click the cauldron to pour its contents into the bottle.

A full cauldron gives 3 bottles of the drink at a time.

## Distillation {#distillation}

Some drinks need distillation. For that you need a regular brewing stand.

Put one glowstone dust in the ingredient slot (you do not need to replace it after each distillation; it lasts forever). Then load the bottles with the drink into the brewing stand and wait until they go through the number of distillation cycles stated in the recipe.

Distillation stops automatically when the maximum (required) number of cycles is reached, so you do not need to watch this stage as closely as the other two. If you put a drink that is not meant for distillation into a brewing stand with glowstone dust, it loses quality with every cycle and turns into a cloudy distillate.

## Aging {#aging}

The last stage of making a drink is aging. For it you need to build a barrel. 1 year of aging equals 20 minutes of real time. Barrels differ by the type of wood they are made of (recipes say which barrel each drink must age in) and by size:

### Small barrel {#barrel}

To build a small barrel you need 8 stairs and a sign with "Barrel" written on it. If you did everything right, the chat shows "Barrel has been created" (in the plugin's language). It holds 9 slots for drinks (you can store other things there too if you need to).

![Small barrel](/minecraft/brewery/mini_barrel.png)

### Large barrel {#big-barrel}

It differs from the small one only in the number of slots and the resources needed to build it.

![Large barrel](/minecraft/brewery/big_barrel.png)

If these screenshots are not enough, look up guides on YouTube: almost every one shows this barrel. You can also age drinks in a regular Minecraft barrel. It counts as oak (whatever wood you made it from) and holds 6 slots for drinks (the other slots stay free for other items), so finished drinks must be stored in chests or they may spoil.

The plugin's barrels can stand right next to each other, but they do not like planks nearby: they may simply lose their barrel properties, stop opening and drop all their contents as items at a random moment. So be careful and do not build them right against wooden walls.

## Recipes {#recipes}

| Drink           | Ingredients                                                     | Fermentation | Distillation cycles | Aging                   | Alcohol  | Effects                                         |
|-------------------|-----------------------------------------------------------------|-------------|-------------------|----------------------------|----------------|-------------------------------------------------|
| Beer              | 6 wheat                                                       | 8 minutes     | none               | 3 years in any barrel       | 6 ml           | none                                             |
| Wheat beer    | 3 wheat                                                       | 8 minutes     | none               | 2 years in a birch barrel   | 5 ml           | none                                             |
| Dark beer       | 6 wheat                                                       | 8 minutes     | none               | 8 years in a dark oak barrel | 7 ml           | none                                             |
| Red wine      | 5 berries                                                          | 5 minutes     | none               | 20 years in any barrel       | 8 ml           | none                                             |
| Mead          | 6 sugar cane                                           | 3 minutes    | none               | 4 years in an oak barrel     | 9 ml           | none                                             |
| Apple mead | 6 sugar cane, 2 apples                                 | 4 minutes    | 0                 | 4 years in an oak barrel     | 11 ml          | Water Breathing II (2:30)                     |
| Apple cider     | 14 apples                                                        | 7 minutes     | 0                 | 3 years in any barrel       | 7 ml           | none                                             |
| Apple liqueur    | 12 apples                                                        | 16 minutes    | 3                 | 6 years in an acacia barrel    | 14 ml          | none                                             |
| Whiskey             | 10 wheat                                                      | 10 minutes    | 2                 | 18 years in a spruce barrel      | 26 ml          | none                                             |
| Rum               | 18 sugar cane                                          | 6 minutes     | 2                 | 14 years in an oak barrel     | 30 ml          | Fire Resistance (1:40)                            |
| Russian Vodka     | 10 potatoes                                                   | 15 minutes    | 3                 | none                        | 20 ml          | Weakness III (0:15)                             |
| Mushroom vodka   | 10 potatoes, 3 red mushrooms, 3 brown mushrooms                   | 18 minutes    | 5                 | none                        | 18 ml          | Night Vision III (1:20), Weakness III (1:20)   |
| Gin              | 9 wheat, 1 apple, 6 blue flowers (any, as long as they are blue) | 6 minutes     | 2                 | none                        | 20 ml          | none                                             |
| Tequila            | 8 cacti                                                      | 15 minutes    | 2                 | 12 years in a birch barrel   | 20 ml          | none                                             |
| Absinthe            | 15 grass                                                        | 3 minutes    | 6                 | none                        | 42 ml          | Poison III (0:25)                           |
| Green absinthe    | 17 grass, 2 poisonous potatoes                                  | 5 minutes     | 6                 | none                        | 46 ml          | Night Vision III (1:00), Poison III (0:40) |
| Potato soup  | 5 potatoes, 3 grass                                           | 3 minutes    | none               | none                        | Non-alcoholic | Instantly restores 4 HP (2 hearts)       |
| Coffee            | 12 cocoa beans, 2 milk buckets                                  | 2 minutes    | none               | none                        | -6 ml          | Regeneration (0:05), Speed (2:20)             |
| Eggnog           | 5 eggs, 2 sugar, 1 milk bucket                                 | 2 minutes    | none               | 3 years in any barrel       | 10 ml          | none                                             |

## A little about drink properties and effects

### Quality {#quality}

Shown as a number of stars; you can see it by hovering over the drink in your inventory, a chest or a barrel. It is also shown above the hotbar for a few seconds after you drink something. It shows how well you brewed the drink: if you always follow the recipe exactly, you will only get ★★★★★ (10) drinks. Quality also affects the effects you get: the lower the quality, the less of it you need to get negative effects and the longer they last. There are 10 quality levels in total: ☆ is the first, ★ the second, ★☆ the third, and so on.

### Alcohol content {#alcohol}

To see a drink's alcohol content, put it in a brewing stand and hover over it. You will see the value in ml (%). Drinking gives you the matching level of drunkenness, which is also shown above your hotbar. The higher your drunkenness and the lower the quality, the sooner you get negative effects. Drunkenness wears off over time by itself. You can also lower it by drinking a bucket of milk.

### Effects {#effects}

Negative effects you can get if you drink too much, or drink alcohol that is too strong or of low quality:

- First of all, it becomes harder to move: you sway from side to side.
  If you get too drunk, moving in the direction you want becomes nearly impossible.
- Nausea. Its level and duration depend on the drink's quality and alcohol content.
  If you drink too much, you will even start throwing up soul sand items, which cannot be picked up and disappear over time.
- Blindness. Its duration depends on the drink's quality and alcohol content. Some drinks also have their own special effects; the recipes list them.
