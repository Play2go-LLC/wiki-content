---
order: 9
---

# Changing the game version

## Through the panel {#using-panel}

1. Open the server control panel;
2. Go to the "Startup" tab;
![Startup](/minecraft/startup-version.png)
3. You should see Variables and, below it, MINECRAFT VERSION. Enter the game version in that variable, for example 1.12.2;
4. Then delete all server files, go to Settings and reinstall the server (the Reinstall Server button).

:::danger CRITICAL
For the version to be installed, you **MUST** DELETE ALL FILES AND REINSTALL THE SERVER.

**CHECK THAT THERE IS NOTHING IMPORTANT IN THE FILES.**
:::

## Manually {#manual}

:::warning Warning
May not work for modded servers.

The world may fail to load if you switch to an older version.
:::

1. Download the server software jar file;
2. Delete the current jar file;
3. Upload the downloaded file to the server root;
4. Make sure `Startup` > `Variables` > `Server Jar File` contains the name of the downloaded file.
