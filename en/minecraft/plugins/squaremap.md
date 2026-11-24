---
authors: 
  - c1oudychan
---

# Squaremap

Squaremap is a web map of your server that renders everything in Minecraft style, like Google Maps.
It also has an advantage over Dynmap: it is extremely lightweight and renders the whole map very quickly.

The plugin's API is on GitHub, and you can build great add-ons with it.

## [Squaremap demo](https://squaremap-demo.jpenilla.xyz/)

## Installation {#install}

:::info Note
The plugin needs an additional port!
:::

1. Download the plugin from the [official page](https://modrinth.com/plugin/squaremap), choosing the right version when downloading;
2. Follow the steps in [this article](/minecraft/installplugins).

## Configuration {#setup}

1. Once the plugin is installed, edit the config so that the web map works. Open `~/plugins/squaremap/config.yml`;
2. Find `port:8080` and replace `8080` with the port on the Network tab (not the Primary one). Example: `port:20347`;
3. To change the message language, change the language file. Find `language-file: lang-en.yml` and set, for example, `language-file: lang-ru.yml` for Russian;
   :::warning Important
   For version 1.1.11 the language file has to be replaced.
   A ready-made Russian file is available [at this link](https://minhaskamal.github.io/DownGit/#/home?url=https://github.com/jpenilla/squaremap/blob/master/common/src/main/resources/locale/lang-ru.yml); put it in `~/plugins/squaremap/locale/`.
   :::
4. Restart or start the server;
5. The plugin is configured!

## Squaremap add-ons {#addons}

### Squaremap Skins

Adds SkinsRestorer support and creates a directory available by IP or domain.

Example: `http://localhost:{port}/skins/{name}.png`

#### Setting up Squaremap Skins

1. Download the archive with all add-ons from [GitHub](https://nightly.link/jpenilla/squaremap-addons/workflows/build/master/artifacts.zip);
2. Follow the steps in [this article](/minecraft/installplugins);
3. Open the Squaremap config (`~/plugins/squaremap/config.yml`);
4. Find `heads-url: https://mc-heads.net/avatar/{uuid}/16` and change it to `heads-url: http://localhost:{port}/skins/{name}.png`;
5. Restart or start the server;
6. The add-on is installed!

## Other add-ons {#other-addons}

1. Download the archive with all add-ons from [GitHub](https://nightly.link/jpenilla/squaremap-addons/workflows/build/master/artifacts.zip);
2. Follow the steps in [this article](/minecraft/installplugins).

## Squaremap commands {#squaremap-settings}

:::info Parameters
`<>` - required parameter.
`[]` - optional parameter.
:::

| Name | Parameter | Description | Permission |
| --- | -------- | -------- | ----- |
| map cancelrender | `[world]` | Cancels the world render | squaremap.command.cancelrender |
| map confirm | - | Confirms a dangerous action  | - |
| map fullrender | `[world]` | Fully renders the world | squaremap.command.fullrender |
| map help | `[command]` | Shows the commands | - |
| map hide | `[player]` | Hides a player from the map | squaremap.command.hide |
| map show | `[player]` | Shows a hidden player on the map | squaremap.command.show |
| map pauserender | `[world]` | Pauses the world render | squaremap.command.pauserender |
| map radiusrender | `<world> <radius> [center]` | Starts a radius render | squaremap.command.radiusrender |
| map reload | - | Reloads the plugin | squaremap.command.reload |
| map resetmap | - | Resets the map for a world | squaremap.command.resetmap |
| map progresslogging | `[toggle]` | Shows the render log | squaremap.command.progresslogging |
| map progresslogging rate | `<seconds>` | Sets the render log rate | squaremap.command.progresslogging |
