---
order: 3
authors:
  - c1oudychan
---

# Marzban

## What is it? {#what}

[Marzban](https://gozargah.github.io/marzban/en/) is a proxy server management tool with an interface for managing users. It also supports Telegram bots for user management.
There is an alternative: [3x-ui](3x-ui).

## How do I install it? {#setup}

1. Run: `sudo bash -c "$(curl -sL https://github.com/Gozargah/Marzban-scripts/raw/master/marzban.sh)" @ install`
2. Logs will then appear; you can close them with Ctrl+C.
3. To sign in to the panel, create an administrator account: `marzban cli admin create --sudo`
4. To list all Marzban commands, run: `marzban --help`
5. Go on to the [next step](#web).

:::info Note

- Marzban's files are placed in `/opt/marzban`.
- The configuration file is placed at `/opt/marzban/.env`.
- Data files are placed in `/var/lib/marzban`.
:::

## How do I open the panel itself? {#web}

For security reasons, the Marzban dashboard is not available by IP address. There are two ways:

1. Forward the port over SSH.
2. Get an SSL certificate, and buy a domain if you do not have one.

### For the first way you need to:

1. Forward the port: `ssh -L 8000:localhost:8000 user@serverip`. \
   For other SSH clients: [SSH tunnelling](/vds/sshtunnel)
2. Then you can open the panel at http://localhost:8000/dashboard/

:::warning Warning
Access closes as soon as you close the SSH client. So use this way only for testing.
:::

### For the second way, follow these steps:

1. Install Socat: `apt install curl socat -y`
2. Install acme.sh, replacing `YOUR_EMAIL` with your email first: \
   `curl https://get.acme.sh | sh -s email=YOUR_EMAIL`
3. Once the programs are installed, run the following, replacing `YOUR_DOMAIN` with your domain:

```bash
export DOMAIN=YOUR_DOMAIN

mkdir -p /var/lib/marzban/certs

~/.acme.sh/acme.sh \
--issue --force --standalone -d "$DOMAIN" \
--fullchain-file "/var/lib/marzban/certs/$DOMAIN.cer" \
--key-file "/var/lib/marzban/certs/$DOMAIN.cer.key"
```

4. Then you can open the panel at https://your-domain:8000/dashboard/

## How do I set up the Telegram bot? {#telegram}

Marzban includes a built-in Telegram bot that lets you manage the server, create and delete users, and send notifications. Enabling it takes a few simple steps:

1. Create your own bot with [@botfather](https://t.me/botfather) and follow the simple steps to create it.
2. Once the bot is created, you get its API token. Put it in the `TELEGRAM_API_TOKEN` setting of the configuration file.
3. So that the bot knows who the administrator is, find your Telegram account ID with the [@userinfobot](https://t.me/userinfobot) bot. Put it in the `TELEGRAM_ADMIN_ID` setting.
4. Restart Marzban with: `sudo marzban restart`
5. Your Telegram bot is set up and ready to use.
