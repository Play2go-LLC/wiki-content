---
authors:
  - c1oudychan
---

# LiveAtlas

LiveAtlas is a project by JLyne that aims to improve the web interface of maps such as Squaremap and Dynmap.

LiveAtlas is built with [Vue.js](https://github.com/vuejs/core) and [TypeScript](https://www.typescriptlang.org).

## Installing for Dynmap {#dynmap}

:::warning Please note
This section is **only** for installing on Dynmap.
It does not apply to other plugins.
:::

1. Download the archive with the LiveAtlas files. [GitHub](https://github.com/JLyne/LiveAtlas/releases/latest)
2. Extract it into the `~/plugins/dynmap/web` folder of your server;
3. Open the Dynmap config `~/plugins/dynmap/configuration.txt`;
4. Find `update-webpath-files: true` and set it to false: `update-webpath-files: false`;
5. Clear the web CDN cache. If you do not know what that is, skip this step;
6. LiveAtlas for Dynmap is installed.

## Installing for Squaremap {#squaremap}

1. Download the archive with the LiveAtlas files. [GitHub](https://github.com/JLyne/LiveAtlas/releases/latest)
2. Extract it into the `~/plugins/Squaremap/web` folder of your server;
3. Open the Squaremap config `~/plugins/Squaremap/config.yml`;
4. Find `auto-update: true` and set it to false: `auto-update: false`;
5. Now edit LiveAtlas's `index.html` so that it knows how to work with Squaremap: `~/plugins/Squaremap/web/index.html`;
6. Inside `<script> window.liveAtlasConfig`, add:

  ```js
  servers: {
      squaremap: {
          squaremap: window.location.pathname
      }
  },

  # The result looks like this

  <script>
    window.liveAtlasConfig = {
      // By default LiveAtlas looks for a dynmap standalone/config.js file
      // This configuration can be used instead to support Pl3xmap and Squaremap installations as well as multiple servers (external webserver required)
      // To configure multiple servers, see https://github.com/JLyne/LiveAtlas/wiki/Configuring-Multiple-Servers.
      servers: {
        squaremap: {
            squaremap: window.location.pathname
        },
      },
  ```

7. Also remove `<script src="./standalone/config.js"></script>`, as Squaremap does not need it;
8. Clear the web CDN cache;
9. LiveAtlas for Squaremap is installed.

## Installing behind a proxy (Nginx) {#nginx}

1. Follow the [Dynmap](https://github.com/webbukkit/dynmap/wiki/External-Webserver-Basics) or [Squaremap](https://github.com/jpenilla/squaremap/wiki/Internal-vs-External-Web-Server#external-server) guides if needed;
2. Download the archive with the LiveAtlas files. [GitHub](https://github.com/JLyne/LiveAtlas/releases/latest)
3. Extract the archive into the site root. index.html must be overwritten;
4. Configuration is required;

:::tip Tip

- Dynmap needs no configuration.
- For Squaremap, follow this [guide](#squaremap).
- For a multi-server configuration, follow this [guide](https://github.com/JLyne/LiveAtlas/wiki/Configuring-Multiple-Servers).

:::

5. Clear the web CDN cache. If you do not know what that is, skip this step;
6. LiveAtlas for a web server is installed.
