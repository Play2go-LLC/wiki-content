---
order: 15
authors:
  - Sharikfi
---

# Connecting a domain to Cloudflare

To use Cloudflare with your domain, sign in to the Cloudflare dashboard and click "Add a Domain".

![](/host/domain/1.png)

Enter the domain name and click "Continue". Choose a plan. In the "Your assigned Cloudflare nameservers" section, copy the nameserver addresses you were given. Then sign in to your domain's control panel and find the section for changing DNS servers (nameservers).

Remove the existing nameservers provided by your registrar and save the copied Cloudflare nameserver addresses instead.

![](/host/domain/2.png)

:::info Please note
You will have to wait for the registrar to switch the nameservers. This usually takes no more than 24 hours.
:::
