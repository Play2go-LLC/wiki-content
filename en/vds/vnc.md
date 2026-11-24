---
order: 9
authors:
  - SimonSays2310
---

# Setting up TightVNC

:::warning Warning
Although VNC is much easier to set up, it has a number of significant limitations:

1. No sound support (you can forward PulseAudio output to your computer through [SSH tunnelling](/vds/sshtunnel), but that is beyond the scope of this article);

2. No encryption at all (only the password is encrypted; the session itself is sent in the clear. To avoid that, use SSH tunnelling);

3. The session can be slow because the protocol is inefficient: RDP sends commands to the client, which then draws the picture, while VNC sends the pixel values of the remote screen.
:::

[TightVNC](https://www.tightvnc.com/) is an open-source [VNC](https://en.wikipedia.org/wiki/Virtual_Network_Computing) server. Like RDP, VNC lets you manage a VDS through a graphical interface, but it is much easier to set up.

## Setup {#setup}

:::warning Warning
These steps are best done under a separate account (you can use `root`, but it is not advisable). To create one, use `adduser ACCOUNT_NAME`, then grant sudo access with `usermod -a -G sudo ACCOUNT_NAME`. To switch to the new account, either use `su ACCOUNT_NAME` or just change the user name in SSH.
:::

1. Install the server itself and a desktop environment (this article uses XFCE4, but you can install any other): `sudo apt install tightvncserver xfce4`;

2. In the user's home folder (`/home/NAME`), create a `.vnc` folder, and in it an `xstartup` file with the following content (for XFCE4):

```sh
#!/bin/sh
xfce4-session &
```

3. Make it executable (`chmod +x xstartup`), then start the server with `vncserver -localhost -geometry 1280x1080`.

:::info What the options mean
`-localhost` runs the server on the local network only (127.0.0.1), so it can be reached **only through [SSH tunnelling](/vds/sshtunnel)**. Recommended because there is no encryption, but if that is fine with you, you can drop this option;

`-geometry SCREEN_RESOLUTION` sets the screen resolution.
:::

In the prompt, enter any password (up to 8 characters). When asked for a separate view-only password, answer N: you will not need it.

Once it starts without any errors, you can try to connect. On a PC use [the same client](https://www.tightvnc.com/download.php) (TightVNC Viewer), and on Android [RealVNC Viewer](https://play.google.com/store/apps/details?id=com.realvnc.viewer.android) ([for iOS](https://apps.apple.com/us/app/realvnc-viewer-remote-desktop/id352019548)).
