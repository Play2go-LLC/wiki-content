---
order: 4
authors:
  - SimonSays2310
---

# How to connect to a VDS over RDP (Windows)

Unlike Linux, where SSH is the standard way to connect, Windows uses RDP: not everything can be done over SSH, and you will need the graphical interface anyway.

## Steps to connect {#steps}

:::warning Warning
These steps apply only to Windows!
:::

1. Open the Start menu, search for "Remote Desktop Connection" and open the RDP client from the results (you can also press Win+R and type `mstsc.exe` in the "Run" window);

2. Enter your remote server's address and the user name `Administrator`, then try to connect.

:::warning Warning
For security reasons, Windows does not allow a weak password. If you set one anyway and now cannot sign in, go to your account and change the password with the built-in generator.
:::
