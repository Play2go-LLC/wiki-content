---
authors:
  - FlashYan123
---

# LuckPerms

LuckPerms is a popular plugin for managing permissions in Minecraft. It provides tools for creating and managing player groups, assigning permissions and controlling access to commands and features on the server.

## Installation {#install}

1. Download the plugin from the [official website](https://luckperms.net/download);
2. Follow the steps in [this article](/minecraft/installplugins).

## Core features {#functions}

1. Groups: groups sort players by access level and permissions. Each group has its own set of permissions.
2. Permissions: permissions define which commands and features are available to each group or individual player.

## Some of the commands {#commands}

| Command                                                  | Description                                                         |
| -------------------------------------------------------- | ---------------------------------------------------------------- |
| `/lp user <player> group set <group>`                    | Assigns a group to a player.                                         |
| `/lp group <group> permission set <permission>`              | Sets a permission for a group.                                  |
| `/lp user <player> permission set <permission>`                | Sets a permission for a player.                                  |
| `/lp group <group> parent add <parent_group>`    | Adds a parent group to a group.                          |
| `/lp group <group> parent remove <parent_group>` | Removes a parent group from a group.                           |
| `/lp editor`                                             | Opens a graphical interface for editing permissions. |
| `/lp save`                                               | Saves the current LuckPerms configuration.                |
| `/lp info`                                               | Shows information about the current version and the plugin's author.         |

## Additional features {#capabillities}

1. Placeholders: LuckPerms supports placeholders for assigning permissions to players dynamically based on conditions such as the world name or other player attributes.
2. Import and export: the plugin can import and export permission settings in YAML, which makes it easier to manage permissions across servers or when updating the plugin.
