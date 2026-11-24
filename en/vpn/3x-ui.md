---
order: 4
authors:
  - envizar
---

# 3x-ui

## What is it? {#what}

[3x-ui](https://github.com/MHSanaei/3x-ui) is an advanced web panel for managing an Xray VPN that supports
many protocols (Vmess, VLESS, Trojan, ShadowSocks and Wireguard). The panel includes user
management. There is also an alternative: [Marzban](marzban).

## Installation and setup {#setup}

:::warning Please note
This is a minimal setup that suits most users.
3x-ui has many more customization options and supported protocols.
:::

1. Run the installation command:

   ```bash
   bash <(curl -Ls https://raw.githubusercontent.com/mhsanaei/3x-ui/master/install.sh)
   ```

   Decline changing the port if a random one suits you.
2. Save the details it gives you. They look like this:

   ```yaml
   Username: <login>
   Password: <password>
   Port: <port>
   WebBasePath: <path>
   Access URL: http://<server-ip>:<port>/<path>
   ```

3. Install nginx and create a config:

   ```bash
   sudo apt install -y nginx
   cd /etc/nginx/sites-enabled
   nano 3xui.conf
   ```

4. Paste the config and replace the values:

   ```nginx
   server {
     listen 80;
     server_name <domain>;
     rewrite ^ https://$server_name$request_uri? permanent;
   }
   
   server {
     server_name <domain>;
     ssl_certificate /etc/letsencrypt/live/<domain>/fullchain.pem;
     ssl_certificate_key /etc/letsencrypt/live/<domain>/privkey.pem;
     location / {
       proxy_pass http://127.0.0.1:<port>;
     }
  
     # Nothing needs changing from here on
     listen 443 ssl http2;
     keepalive_timeout 75 75;
     ssl_session_timeout 5m;
     add_header Strict-Transport-Security "max-age=31536000; includeSubDomains; preload" always;
     proxy_buffer_size 12k;
     proxy_set_header Host $host;
     proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
     proxy_set_header X-Forwarded-Host $host;
     proxy_set_header X-Forwarded-Server $host;
     proxy_set_header X-Forwarded-Proto https;
   }
   ```

5. Get a certificate by following certbot's instructions:

   ```bash
   sudo apt install -y certbot
   certbot -d <domain> --manual --preferred-challenges dns certonly
   ```

6. In your DNS control panel, create an A record pointing to your server's IP.
7. Restart nginx:

   ```bash
   sudo systemctl restart nginx
   ```

8. In a browser, open `https://<domain>/<path>`. Take the path from step 2. Enter the login and password from step 2.
9. Go to **Inbounds** -> **Add Inbound**. Settings:
    - Protocol: `vless`
    - Transmission: `TCP (RAW)`
    - Security: `Reality`
    - Dest (Target): `ya.ru:443`
    - SNI: `ya.ru`
    - To fill in the private and public keys, click **Get New Cert**.

    Once everything is filled in correctly, click **Create**.
10. Click **+** next to the ID, then the **Info** button.
    Copy the connection URL there; it starts with `vless://`.
    If you do not know what to do with this URL, read [this article](connect).

## What is "wrong" with 3x-ui? {#criticism}

The panel lets you skip HTTPS and connect over plain HTTP. But you MUST NOT do that!

Many guides do not cover setting up HTTPS, so people often use an insecure HTTP connection.
This is why the Xray community criticizes 3x-ui.
