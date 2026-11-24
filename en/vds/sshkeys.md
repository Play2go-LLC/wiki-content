---
order: 4
authors:
  - SimonSays2310
---

# Working with SSH keys

Connecting to a server over SSH requires a password. For better security, you can use keys as well: unique files that cannot be reproduced in any way, and cannot even be stolen in a usable form (if a passphrase was set for the key, an attacker has to compromise both the key and the passphrase).

## Generating a key and installing it on the server {#generate-key}

This is very easy: run `ssh-keygen` and follow the instructions. By default it generates an `ed25519` key and uses your computer's hostname as the comment. If you need a different type or comment, use the `-t` and/or `-C comment` options.

Example (an RSA key with the comment `auth`): `ssh-keygen -t rsa -C auth`

:::tip Tip
The default `ed25519` type is recommended: it is shorter, faster to generate and faster in use than RSA, while giving the same level of security.
:::

After generation you will see two files. The one with the `.pub` extension is the public key: you can share it with anyone, and it is the one you copy to the remote server. The one without an extension is the private key, which must be kept secret: if it is stolen, the servers that trust that key are at risk until you remove it from them.

During generation you are also asked for a passphrase: if the key is stolen, an attacker cannot use it until they learn the passphrase (but you will have to enter it every time; to have the system remember it for a while, use `ssh-agent` from OpenSSH or `pageant` from PuTTY).

To install the key on the server, go to the `.ssh` folder of the user you work as (usually `root`, but it can be any other user) and create or edit the `authorized_keys` file there. Paste the **public** key you generated earlier into it and save it.

:::tip Tip
You can also install the key with `ssh-copy-id -i path/to/public/key user@address` on your device. To add all the keys [added to the SSH agent](#agent-setup) with `ssh-add`, use the same command without the `-i` option and the path to the public key.
:::

Once it is installed, try signing in to the server with the key passed in the `-i` option (you can also copy the key, or create a symbolic link with `ln -s`, into the `.ssh` folder of the user you work as and name it `id_ed25519`/`id_rsa` to match the key type; it will then be used automatically without the option). If you are signed in right away without a password prompt, or asked for the key's passphrase, you did everything right.

:::tip Tip
It is also recommended to open `/etc/ssh/sshd_config`, set `PasswordAuthentication` to `no` and restart OpenSSH with `systemctl restart sshd`, so that **only keys** can be used to sign in.
:::

:::danger Critical
A lost key passphrase **cannot be recovered**: if you forget it, or it is stolen along with the key, you will have to generate a new key and copy it to the servers, and remember to remove the old one.
:::

## Setting up `ssh-agent` {#agent-setup}

So that you do not have to enter the key passphrase every time, start `ssh-agent` with `eval $(ssh-agent)`, then add the private key with `ssh-add PATH_TO_KEY` and enter the passphrase. The key and its passphrase are then kept until you either stop the agent with `eval $(ssh-agent -k)` or shut down or restart your computer.

For extra security, you can keep the key only for a set time instead of until the agent stops: start the SSH agent with `eval $(ssh-agent -t TIME)`, where `TIME` is **in seconds**. Once that time has passed, you will need to add the key again.

:::warning Warning
`ssh-agent` must be started with `eval`, otherwise neither `ssh-add` nor the SSH client can find it (on startup it prints commands that set the required environment variables, and without `eval` they are not applied).
:::

## PuTTY and converting to the PPK format {#putty}

:::info Note
Because keys are awkward with PuTTY (it uses its own key format, incompatible with OpenSSH and vice versa), OpenSSH is recommended.
:::

1. Open PuTTYgen (it should already be installed; if not, download it from [here](https://www.chiark.greenend.org.uk/~sgtatham/putty/latest.html));

2. Either generate a new key with the "Generate" button, or import a private key from OpenSSH with `Conversions -> Import key` and enter its passphrase. Then save both keys (or only the private one, if you imported it) with the "Save public key" and "Save private key" buttons;
:::tip Tip
In the same way you can convert a `ppk` key back to OpenSSH with `Conversions -> Export OpenSSH key`.
:::

3. Open PuTTY, go to Auth and choose your private key with the "Browse" button (only the `ppk` format generated with PuTTYgen is supported).

![PuTTY](/vds/sshkeys/1.png)

PuTTY also has an equivalent of OpenSSH's `ssh-agent` called Pageant. To set it up:

1. Open Pageant (it should be installed as well);

2. A Pageant icon appears in the notification area (bottom right corner). Right-click it, choose "Add Key" and enter the key passphrase. As with OpenSSH, the key is kept and used automatically together with the passphrase until you close Pageant.
