---
authors:
  - c1oudychan
---

# Brewery

Brewery is a Minecraft plugin that adds all kinds of alcoholic drinks and more.
It also adds ways to brew and prepare them. The drinks themselves can make you drunk or sober you up.

The plugin lets you add your own drink recipes.

## Installation {#install}

1. Download the plugin from [GitHub](https://github.com/DieReicheErethons/Brewery/releases/latest);
:::tip Note
An updated version can be downloaded [here](https://github.com/Jsinco/BreweryX)
:::
2. [Then follow the steps in this article](/minecraft/installplugins).

## Installing the Russian language {#ru-lang}

1. Open the Brewery configuration folder. It is in `~/plugins/Brewery`;
2. Put [this](/minecraft/brewery/config.yml) config there (the translation was made for BreweryX);
3. The Russian language is set up.

## Brewery commands {#commands}

:::info Parameters
`<>` - required parameter.
`[]` - optional parameter.
:::

| Name | Parameter | Description |
| --------------- | ----------- | ----------- |
| brew | `<player> <drunkenness> [quality]` | Sets values for players. |
| brewery info | `[player]` | Shows the commands |
| brewery create | `<recipe> [quality] [player]` | Creates a drink |
| brewery static |  | Locks the drink in your hand so it cannot be changed |  
| brewery puke | `[player] [amount]` | Makes a player throw up.  |
| brewery unlabel |  | Hides the numbers on the potion in your hand |
| brewery reload |  | Reloads the plugin |
| brewery seal |  | Opens the table for sealing brews |
| brewery copy | `[amount]` | Copies the drink the given number of times |
| brewery delete |  | Deletes the drink in your hand |
| brewery wakeup add | | Sets a new wakeup point at the player's position |
| brewery wakeup list | `[page] [world]` | Lists all wakeup points |
| brewery wakeup check | `[id]` | Teleports to each wakeup point to check it |
| brewery wakeup remove | `[id]` | Removes a wakeup point |
