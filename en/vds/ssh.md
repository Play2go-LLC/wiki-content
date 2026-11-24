---
order: 3
authors:
  - notalunar
---

# How to connect to a VDS over SSH

## With the command prompt / terminal {#terminal}

1. Open the Windows "Command Prompt" (on macOS/Linux, the "Terminal");
2. Type `ssh (user name, "root" by default)@(your VDS IP address)`;
3. Enter the password;
:::info Please note
The password is not shown as you type, so you cannot check it! If you think you made a typo, press Ctrl+U and enter the password again.
:::
4. Done!
:::warning Important
The OpenSSH client is not preinstalled everywhere; on Windows you may need to install it through the control panel.

On Linux, run `apt update && apt install openssh-client` in the terminal.
:::

## With Termius {#termius}

1. Download Termius from [this](https://termius.com/download/) link;
2. Once it is downloaded, sign up in the app;
3. Then click "NEW HOST";
4. In the first "Address" line (where it says "IP or Hostname"), enter your VDS IP address;
5. If needed, fill in the "General" form (optional);
6. In "SSH on (value) port", enter your VDS port (usually 22);
7. In the "Credentials from Personal vault" form (the "Username" field), enter your VDS user name (`root` by default);
8. If needed, click "+ Password, Key, Certificate, FIDO2", choose "Password" and enter your VDS password;
9. Click "Connect" (enter the password again if asked), and you are done!

## With PuTTY {#putty}

1. Download PuTTY from [this](https://www.chiark.greenend.org.uk/~sgtatham/putty/latest.html) link;
:::info Please note
To install PuTTY on Linux (Ubuntu/Debian), run `apt update && apt install putty` in the terminal (though you most likely do not need it: connecting through the terminal is enough).
:::
2. In the "Host Name (or IP address)" line, enter your VDS IP address;
3. Then enter the user name;
4. After that, enter the password;
5. Done!
