# Chunky

Pre-generates chunks quickly, efficiently and safely.

The best alternative to WorldBorder fill and similar features in other plugins.

## Installation {#install}

1. Download the plugin from the [official page](https://modrinth.com/plugin/chunky);
2. Follow the steps in [this article](/minecraft/installplugins).

## Features {#qualities}

- Lets you run one or more chunk generation tasks at once (if you want to use more of your CPU).
- Lets you pause chunk generation tasks and save them for later.
- Shows detailed information such as processed chunks, percentage complete, estimated time of completion, chunk processing speed and more.
- Custom world shapes and extra world border support with ChunkyBorder installed.

## Commands {#commands}

### Managing tasks

| Command           | Description                                                                         |
| ----------------- | -------------------------------------------------------------------------------- |
| `chunky start`    | Starts a new chunk generation task for the current selection.               |
| `chunky pause`    | Pauses the current chunk generation tasks and saves their progress. |
| `chunky continue` | Continues the current or saved chunk generation tasks.            |
| `chunky cancel`   | Stops the current chunk generation tasks and cancels them.             |

### Selection

| Command                              | Description                                                             |
| ------------------------------------ | -------------------------------------------------------------------- |
| `chunky world [world]`                 | Sets the currently selected world.                                |
| `chunky shape <shape>`               | Sets the shape to generate.                                           |
| `chunky center [<x> <z>]`            | Sets the current center block location.                    |
| `chunky radius <radius>`             | Sets the radius. |
| `chunky worldborder`                 | Sets the center and radius to match the world border.         |
| `chunky corners <x1> <z1> <x2> <z2>` | Sets the selection by corner coordinates.                        |
| `chunky pattern <pattern>`           | Sets the preferred generation pattern.                     |
| `chunky selection`                   | Shows the current selection.                                            |

### Other

| Command                   | Description                                                             |
| ------------------------- | -------------------------------------------------------------------- |
| `chunky quiet <interval>` | Sets the quiet interval for update messages.               |
| `chunky progress`         | Shows the pre-generation progress of all tasks in game. |
| `chunky reload`           | Reloads the configuration.                                          |
| `chunky trim`             | Deletes chunks outside the selection.                           |
