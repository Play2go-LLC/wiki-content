---
order: 5
authors:
  - c1oudychan
  - envizar
  - luverktoya
---

# Pointing a domain to your server

## If you have a virtual server (VPS) {#vps}

- In **Name**, enter the subdomain you want. (Enter `@` to use the root domain, `example.com`)
- In **IP address**, enter your server's IP.
- For Cloudflare: leave **Proxy status** **off**. (DNS only)

::: info Example
Pointing `play.example.com` to `166.0.0.0`
![A Record](/minecraft/domain/a-new.png)
:::
::: info Cloudflare
If you use Cloudflare nameservers, fill everything in as in the screenshot, with your own values.
![A Record](/minecraft/domain/a-record.png)
:::
## If you have a GAMING server {#gaming}

- In **Name**, enter `_minecraft._tcp.<subdomain>`. Enter `_minecraft._tcp` if you do not need a subdomain.

::: info Note
With `_minecraft._tcp.play`, players join the server at `play.domain.com`
With `_minecraft._tcp`, players join the server at `domain.com`
:::

- In **Priority** and **Weight**, enter `0`
- In **Port**, enter your server's port.
- In **Target**, enter [your node's subdomain](/host/nodes).

::: info Example
Pointing `example.com` to `f1.play2go.cloud:25565`
![SRV Record](/minecraft/domain/srv-new.png)
:::

::: info Cloudflare
If you use Cloudflare nameservers, fill everything in as in the screenshot, with your own values.
![SRV Record](/minecraft/domain/srv-record.png)
:::

## Using TCPShield {#tcp-shield}

If the node's IP address is blocked, we recommend using TCPShield.

- Go to [panel.tcpshield.com](https://panel.tcpshield.com) and click Register.
- Fill in the required details, sign up and sign in.
![TCPShield Panel](/minecraft/domain/tcpshield-register.png)
- In the panel, click Add Service, then Add network (Minecraft), and enter any name.
![TCPShield Panel](/minecraft/domain/tcpshield-dash.png)
- Click the network you created, go to Backends, click Add Set and enter the server's IP address and any backend name.
![TCPShield Panel](/minecraft/domain/tcpshield-backend.png)
::: info Important
For the server to see players' real IPs, you need to enable Proxy Protocol.
- If you use Velocity: `velocity.toml` -> `haproxy-protocol = true`
- If you use Paper: `config/paper-global.yml` -> `proxy-protocol: true`
:::
- Go to Domains, click Add Domain, choose the Backend Set you created and enter your domain.
::: info Using an apex domain (example.com)
- If you want to use a domain like example.com, add it and verify it with a TXT record.
- Then create a **CNAME** record play.example.com pointing to EXAMPLE.ipv4.tcpshield.com (you can find the right record on the same page)
- Create an SRV record and fill it in as in the screenshot.
![TCPShield Panel](/minecraft/domain/tcpshield-srv.png)

:::
::: info Using a play subdomain (play.example.com)
- Add the domain and create a **CNAME** record play.example.com pointing to EXAMPLE.ipv4.tcpshield.com (you can find the right record on the same page)
:::

*More detailed documentation is available on the [TCPShield website](https://docs.tcpshield.com/panel/)*