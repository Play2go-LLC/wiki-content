---
order: 7
authors:
  - SimonSays2310
---

# Installing and configuring xRDP

## What is it? {#what}

[xRDP](https://www.xrdp.org/) is an open-source [RDP](https://en.wikipedia.org/wiki/Remote_Desktop_Protocol) server for Linux. Once it is installed, you can connect to your server not only over SSH but also over RDP, which is more convenient because it has a graphical interface.

## How do I install it? {#setup}

1. Create a separate user for xRDP (you can use the root account, but it is not advisable) with `adduser xrdp`;

2. After filling in all the fields, including the account password, grant access to TLS certificate generation with `usermod -a -G ssl-cert xrdp` (self-signed certificates are generated with OpenSSL; replace them with your own if needed, they are in `/etc/xrdp/`), and, if needed, grant superuser rights with `usermod -a -G sudo xrdp`;

3. Then sign out and sign in as the account you just created. Install xRDP itself with `sudo apt install xrdp`, and the desktop environment with `sudo apt install xfce4` (this article uses XFCE; you can install any other if you like);

:::tip Tip
You can also switch to another account with `su ACCOUNT_NAME`.
:::

4. Exit SSH, open an RDP client (Windows has one built in, called "Remote Desktop Connection"), enter your VDS IP address and try to connect. A login window should appear; enter the details of the account you created.

:::info Note
The "Home" and "Starter" editions of Windows do not come with an RDP client; on such systems install [RDPWrap](https://github.com/stascorp/rdpwrap).
:::

![Login screen](/vds/xrdp/1.png)

5. If a desktop appears after you sign in, congratulations, you did everything right! You can now install any programs that need a graphical interface (a browser and so on) and use them as you need.

:::info If the session is slow (Windows only)
Before connecting, open the "Experience" tab and set the speed to "LAN (10 Mbps or higher)". This enables the RFX codec and fixes the lag.
:::

:::info Optional
If needed, fine-tune the `xrdp.ini` configuration file in `/etc/xrdp/`, and if you need sound, [compile the required module](/vds/xrdpsound).
:::
