---
order: 10
authors:
  - FlashYan123
  - envizar
---

# How do I install plugins?

## Installing a plugin {#installing}

1. Upload the plugin's .jar file to the `~/plugins` folder of your server.
2. Start or restart the server so that it enables the plugin.

:::danger Critical
Do not use PlugManX or similar plugin loaders. They very often cause problems, and plugin authors advise against them.

Do not use the `/reload` command to reload either. It is also notorious for causing problems.
:::

:::tip Tip
Make sure the plugin started correctly: watch the console while the server starts and read any errors carefully; once it has started, run `/plugins` and check the plugin's colour.
If it is red, the plugin did not start.
:::

## Configuring a plugin {#configuring}

:::info Please note
This step is optional: some plugins work out of the box.
:::

Most plugins still need configuring. Our wiki has articles on configuring some of them.
For other plugins, we recommend their official documentation.

Configuration files (usually `config.yml`) are in a folder named after the plugin, inside the `~/plugins` folder.
If there is no such folder, either the plugin did not load or it needs no configuration.
