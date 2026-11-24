---
order: 8
authors:
  - SimonSays2310
---

# "Missing profile public key"

![Error](/minecraft/missingkey.png)

To fix this error, set `enforce-secure-profile` to `false` in server.properties and restart the server.

```properties
enforce-secure-profile=true // [!code --]
enforce-secure-profile=false // [!code ++]
```

If you are not the server owner, the error has one of two causes:

1. You are trying to join a licensed server with a non-licensed (cracked) client;

2. You are trying to join with the NoChatReports mod and have turned off message signing (so that your messages cannot be reported to Mojang). In that case you will have to turn signing back on, ask the server owner to turn this setting off, or not play on that server.
