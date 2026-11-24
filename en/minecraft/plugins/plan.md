---
authors: 
  - c1oudychan
  - Timtaran
---

# Plan

Plan is a plugin whose name stands for `Player Analytics`.
As the name says, it builds analytics for your server and a whole website for them.

The plugin lets you monitor player activity, players' countries, the number of players, the average number of players, the number of new players, average RAM and CPU usage, and the server's TPS.

:::warning Important
The plugin needs an additional port.
:::

## Installation {#install}

1. Download the plugin from [SpigotMC](https://www.spigotmc.org/resources/32536/);
2. Follow the steps in [this article](/minecraft/installplugins).

## Configuration {#setup}

Open `~/plugins/Plan/config.yml`

:::tabs
== Changing the port
Find

```yaml
Webserver:
    Port: 8804
```

and replace `8804` with your port from the `Network` tab.
== Changing the server name
Find

```yaml
Server:
    ServerName: Plan
```

and replace `Plan`.
== Setting up authentication
You need a proxy with SSL support to hide the port.

This is not covered by the tutorial yet, but see the [plugin's official wiki](https://github.com/plan-player-analytics/Plan/wiki/SSL-Certificate-%28HTTPS%29-Set-Up).
:::

## Connecting MySQL {#mysql}

Default config:

```yaml
Database:
    Type: SQLite
    MySQL:
    Host: localhost
    Port: 3306
    User: root
    Password: minecraft
    Database: Plan
    # Launch options to append after mysql driver address
    Launch_options: "?rewriteBatchedStatements=true&useSSL=false&serverTimezone=UTC"
    Max_connections: 8
    Max_Lifetime:
    Time: 25
    Unit: MINUTES
```

1. Change the database type: change `Type: SQLite` to `MySQL`;
2. Set the MySQL host to your database's domain. Example: `Host: c1.play2go.cloud`;
3. In `User`, enter your database user. Example: `User: u592_lPbruWckvg`;
4. In `Password`, enter your database password. Example: `Password: 887wdS-_wr1`;
5. Finally, in `Database`, enter the database name. Example: `Database: s869_plan`;
6. The database is connected to Plan!

## Plan features {#functions}

- A website with analytics and statistics for your server;
- Shows which countries your players come from, and from which addresses and versions they join;
- Shows how long players have played, their retention and the average online count;
- Supports plugins: Essentials, ViaVersion, DiscordSRV, LuckPerms and many others.

## Commands {#commands}

| Name | Arguments | Description |
| ----------- | ----------- | ----------- |
| plan servers | - | Number of servers in the database |
| plan search | name/uuid | Search for a player |
| plan ingame | name/uuid | Show information about a player in game |
| plan json | name/uuid | Show a player's data as JSON |
| plan register | --code (code) | Register a web user |
| plan unregister | username | Delete a web user |  
| plan logout | username | Log a user out of the web panel |
| plan users | - | Show all web panel users |
| plan info | - | Plugin information |
| plan reload | - | Reload the plugin |
| plan disable | feature | Disable the plugin or a feature |  
| plan db | subcommand | Manage the database |
| plan export | json/html | Export json or html data |
| plan import | json/html | Import json or html data |
