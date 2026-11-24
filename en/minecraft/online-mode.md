---
order: 7
authors:
  - SimonSays2310
---

# "Failed to verify username"

To join the server with a non-licensed (cracked) client, or to fix the "Failed to verify username" error, open server.properties, set **online-mode** to **false** instead of **true**, and restart the server.

```properties
online-mode=true // [!code --]
online-mode=false // [!code ++]
```

:::info Please note
This setting turns off the game's built-in license check.
To protect the accounts on your server, install an authentication plugin.
:::
