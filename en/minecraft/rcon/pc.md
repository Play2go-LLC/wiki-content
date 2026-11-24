---
order: 2
---

# Using RCON on a PC (Linux/Windows)

[Download the latest release](https://github.com/Tiiffi/mcrcon/releases/latest), then extract the downloaded archive.

![unzip](/minecraft/rcon/unziprcon.png)

Launch options:

```txt
  -H            Server IP (localhost by default)
  -P            Port (25575 by default)
  -p            RCON password
  -t            Terminal mode
  -s            Silent mode
  -c            Disable colours
  -r            Output raw data
  -w            Delay between commands (1 - 600 s)
  -h            Help
  -v            Show the version
```

The server IP, port and password can be set with environment variables (for advanced users):

```txt
  MCRCON_HOST
  MCRCON_PORT
  MCRCON_PASS
```

- MCRCON starts in terminal mode if no arguments are given.
- Environment variables are ignored when command-line arguments are given.
- Commands with spaces must be enclosed in quotes.

Example:

`mcrcon -H ADDRESS -P PORT -p PASSWORD -w 5 "say The server is restarting!" save-all stop`

The commands come after the options.

`say The server is restarting!` - tells all players that the server is restarting

`save-all` - saves the world

`stop` - stops the server

You can also turn on terminal mode to run commands in the console, as in SSH: `mcrcon -t -H ADDRESS -P PORT -p PASSWORD`
