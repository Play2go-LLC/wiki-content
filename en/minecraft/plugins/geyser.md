---
authors:
  - FlashYan123
---

# Geyser: Bukkit

## What is it? {#what}

Geyser is a bridge between the Java and Bedrock editions of Minecraft. It lets Bedrock players join Java servers. There are several versions of Geyser, but this article covers only the Bukkit one.

:::info Note
The plugin needs an additional port!
:::

## Installing and configuring the Geyser plugin {#install-and-setup}

### Step 1: Installing on the server

1. Download the plugin from the [official website](https://geysermc.org/download);
2. Follow the steps in [this article](/minecraft/installplugins).

### Step 2: Configuring the Geyser plugin

Once the plugin is installed, configure it to suit your needs. In the `~/plugins/Geyser-Spigot` folder, find `config.yml` and open it in any text editor.

Example configuration:

```yaml
bedrock:
  address: 0.0.0.0
  port: 19132 (put your port here)
remote:
  address: 127.0.0.1
  port: 25565 (put your port here)
  auth-type: online
```

For more advanced configuration, see the [Geyser wiki](https://wiki.geysermc.org/geyser/understanding-the-config/).

## Using Geyser with Floodgate {#floodgate}

Floodgate is a Geyser add-on that lets Bedrock Edition players join Java Edition servers running Geyser without an Xbox account. This is especially useful if the server runs in offline mode.

### Installing Floodgate

The installation is the same as for Geyser; [you can download it here](https://geysermc.org/download#floodgate).

### Configuring Geyser and Floodgate

Once Floodgate is installed, configure Geyser to work with it. Find the `authtype` setting and change its value to `floodgate`.

Example configuration:

```yaml
bedrock:
  address: 0.0.0.0
  port: 19132 (put your port here)
remote:
  address: 127.0.0.1
  port: 25565 (put your port here)
  auth-type: floodgate
```
