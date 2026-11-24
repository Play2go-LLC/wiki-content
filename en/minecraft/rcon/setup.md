---
order: 1
authors:
  - Timtaran
---

# Setting up RCON

1. Open the server where you want to enable RCON;
2. Go to the "Network" tab and click "Create allocation";
![Creating a port](/minecraft/rcon/allocation-create.png)
3. Open `server.properties`;
4. Find `rcon.password` and `rcon.port`;
5. Set a password in `rcon.password`;
:::warning Choose a strong password
Use a [password generator](https://passgen.co/) so that nobody but you can connect to your server's RCON.
:::
6. In rcon.port, enter the port you got in step **two**;
7. Done! You can check that RCON works by [installing mcrcon](pc).
