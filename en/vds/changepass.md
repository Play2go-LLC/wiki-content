---
order: 10
authors:
  - Sharikfi
---

# How to change the password on Windows Server

Open the Start menu and choose `Windows Administrative Tools`.

You can also do this through "Run": press Win + R, type compmgmt.msc and click OK.

![Open the control panel](/vds/changepass/launch-ctrl.png)

![Open the control panel](/vds/changepass/selectservice.png)

Once `Computer Management` is open, do the following:

1. In the left navigation pane, find and expand `Local Users and Groups`.
2. Inside it, choose the `Users` folder.

![Open the control panel](/vds/changepass/selectusr.png)

3. In the right pane, find the user account whose password you want to change.
4. Right-click the user name and choose `Set Password...` from the context menu.

:::info Changing the password of the `Administrator` account
When you change the password of the "Administrator" account, a notice says that you are changing the administrator password. From then on, use the new password to sign in to the server.
![Open the control panel](/vds/changepass/proceed.png)
:::

In the window that opens, enter the new password in its field and confirm it in the field below. Click OK to save the changes.

![Open the control panel](/vds/changepass/change.png)

:::info Please note
For security, use strong passwords that combine lowercase and uppercase letters, digits and special characters.

Use a password of 16 characters or more.
:::
