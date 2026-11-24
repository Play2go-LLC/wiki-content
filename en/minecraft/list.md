---
order: 1
authors:
  - envizar
  - SimonSays2310
  - maxos-void
---

# Minecraft server software

## Vanilla server software {#vanilla}

- [Vanilla](https://getbukkit.org/download/vanilla) - the plain, unoptimized vanilla server.
- [CraftBukkit](https://getbukkit.org/download/craftbukkit) - one of the very first and oldest servers that support Bukkit plugins. **Not recommended** for new servers: it is not optimized and does not support modern plugins (only plugins that run on Bukkit work, not those for Spigot/Paper).
- [Spigot](https://getbukkit.org/download/spigot) - a fork of CraftBukkit that adds support for Spigot plugins and other features, configurable in `spigot.yml`. Likewise **not recommended** for new servers.
- [Paper](https://papermc.io/software/paper) - optimized server software that supports Spigot/Bukkit plugins.
  A great choice if you do not know where to start.
- [Purpur](https://purpurmc.org/) - a fork of Paper, so it includes all of Paper's optimizations.
  Plugins that work on Paper also work on its forks **(except Folia)**. Purpur adds many settings that let you
  optimize the server and change or disable vanilla mechanics. A great choice for serious projects.
- [Leaf](https://www.leafmc.one/) - a fork of Paper; an experimental collection of patches from many forks.
  It can improve performance quite a bit. Keep in mind it is more of an experiment than a stable, finished product.
- [Folia](https://papermc.io/software/folia/) - a fork of Paper with regional multithreading. Instead of a single core it uses all available CPU cores, processing different parts of the map in parallel. **Breaks compatibility** with most plugins. Suitable **only** for **very large** projects where regular Paper can no longer handle the load.

## Proxy server software {#proxy}

- [BungeeCord](https://www.spigotmc.org/wiki/bungeecord/) - the oldest proxy. Not recommended for new servers because it is unstable and has vulnerabilities.
- [WaterFall](https://papermc.io/software/waterfall) - a fork of BungeeCord aimed at better stability and new features. It is currently [no longer maintained](https://forums.papermc.io/threads/1088/).
- [Velocity](https://papermc.io/software/velocity) - a new-generation proxy that replaced BungeeCord/Waterfall.
  Made by the Paper developers and strongly recommended.
- [NullCordX](https://builtbybit.com/resources/nullcordx-lightweight-antibot.22322/) - **paid server software** based on Waterfall.
  It has very strong bot protection, is updated to the latest versions, and its developers are active and always ready to help.

## Modded server software {#modded}

- [Forge](https://files.minecraftforge.net/net/minecraftforge/forge/) - the most popular mod loader thanks to its large number of mods, but it is not optimized.
- [Fabric](https://fabricmc.net/use/server/) - a mod loader that has become hugely popular lately.
  It has many optimization mods and mods with all kinds of utilities.
- [Quilt](https://quiltmc.org/en/install/server/) - a recent mod loader based on Fabric that also supports Quilt mods.
- [NeoForge](https://neoforged.net/) - a new mod loader based on Forge, without support for Forge mods.

## Hybrids {#hybrids}

:::warning Please note
Plugins on hybrid servers may work unreliably or incorrectly, and in most cases
plugin authors do not support people who run their plugins on hybrid servers.
:::

- [Mohist](https://new.mohistmc.com/downloadSoftware?project=mohist) - based on Forge, but also supports Bukkit, Spigot and Paper plugins.
- [CatServer](https://catmc.org/) - practically the same as Mohist, but supports a limited number of versions.
- [Arclight](https://github.com/IzzelAliz/Arclight) - actively developed server software that supports Forge, NeoForge and Fabric mods and Bukkit plugins.
