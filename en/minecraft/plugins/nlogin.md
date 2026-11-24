---
authors: 
  - FlashYan123
---

# nLogin

nLogin is a Minecraft server plugin that provides authentication and player account management. It lets administrators control access to the server and lets players create and manage their own accounts.

## Installation {#install}

1. Download the plugin from the [official website](https://www.nickuc.com/en/#plugins);
2. Follow the steps in [this article](/minecraft/installplugins).

## Configuration {#config}

1. Once the plugin is installed, you will find "config.yml" in the `~/plugins` folder.
2. Open the file. It contains the following settings:

   - `enable-registration`: whether new accounts can be registered. Default: `true`.
   - `enable-password-recovery`: whether lost passwords can be recovered. Default: `true`.
   - `default-group`: the group a newly registered player belongs to. Default: `default`.
   - `login-attempts`: the maximum number of login attempts before the account is temporarily locked. Default: `3`.
   - `lock-time`: how long the account stays locked (in minutes) after the maximum number of login attempts. Default: `5`.

3. Change the values as you see fit and save the configuration file.

## Commands and permissions {#commands}

nLogin provides several commands for administering accounts and controlling access to the server:

| Command                                                          | Description                                                     |
| ---------------------------------------------------------------- | ------------------------------------------------------------ |
| `/register <password> <confirmation>`                             | Registers a new account on the server.                |
| `/login <password>`                                                | Signs in to the server with the given password. |
| `/changepassword <old_password> <new_password> <confirmation>` | Changes the current user's password.                   |
| `/recoverpassword <player_name>`                                 | Sends a password reset email.                |
| `/lockaccount <player_name>`                                     | Locks a player's account.                             |
| `/unlockaccount <player_name>`                                   | Unlocks a player's locked account.          |
| `/nlogin reload`                                                 | Reloads the plugin configuration.                          |

To use these commands, players need the matching permissions:

| Permission                    | Description                                                           |
| ------------------------ | ------------------------------------------------------------------ |
| `nlogin.register`        | Lets players register new accounts.             |
| `nlogin.login`           | Lets players sign in to the server.                  |
| `nlogin.changepassword`  | Lets players change their passwords.                              |
| `nlogin.recoverpassword` | Lets players recover lost passwords.                |
| `nlogin.lockaccount`     | Lets administrators lock player accounts.      |
| `nlogin.unlockaccount`   | Lets administrators unlock player accounts. |
| `nlogin.reload`          | Lets administrators reload the plugin configuration.      |
