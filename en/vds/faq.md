---
order: 2
authors:
  - Sharikfi
---

# Frequently asked questions

[[toc]]

## Where do I get the login and password? {#credentials}

The default login on Linux is `root`, on Windows Server `administrator`.

The connection details are also sent to your email.

## How do I change the password? {#change-password}

Go to the [control panel](https://vm.play2go.cloud), find your VDS server, click the three dots, then "Change password", enter the password you want and click "Save".

![Changing the password](/vds/faq/pwd.png)

:::warning Please note
The Windows Server password must be at least 16 characters long.
:::

## "No free nodes" {#no-slots}

This error means there are not enough nodes for the chosen VDS type.


## "You have been disconnected because another connection was made to the remote PC." {#another-connection}

Most often this is error `0x516` with extended error code `0x0`. It means the RDP session limit is not configured and someone is already connected to your server.

To solve it, you can restart the VDS/dedicated server and remove this setting.

To do that, press Win+R, type `gpedit.msc`, go to `Computer Configuration > Administrative Templates > Windows Components > Remote Desktop Services > Remote Desktop Session host > Connections`, find `Limit number of connections`, double-click the policy, choose `Enabled` in the window that opens and set the number of connections you need.

![Step 1](/vds/faq/gpedit.png)

Then find `Restrict Remote Desktop Services users to a single Remote Desktop Services session`, double-click the policy, choose `Disabled`, and restart the VDS/dedicated server to apply the changes.

![Step 2](/vds/faq/rrds.png)

:::warning Important
If you are not sure your VDS/dedicated server has not been hacked, change the password to one of 16 characters or more.
:::

:::info Also
`gpedit.msc` works only on Windows Server; it does not work on Home editions. Also, do these steps over VNC.
:::
