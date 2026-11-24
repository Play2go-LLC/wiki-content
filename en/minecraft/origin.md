---
order: 6
authors:
  - SimonSays2310
  - luverktoya
---

# Pointing a web map and other services to a domain

To point a web map and other services to a domain, you need a different approach ([an SRV record will not help you](/minecraft/domain-to-server)). You can use an Nginx proxy (if you have a VDS/dedicated server) with a configuration like this:

```nginx
http {
  server {
    server_name <your_domain>;
    location / {
      proxy_pass http://<address>:<port>;
    }
  }
}
```

If you do not have one, you can do it differently: add the domain to Cloudflare and follow these steps:

1. Create a DNS record that points to your node;
   ![](/minecraft/origin/1.png)
2. Open Origin Rules;
   ![](/minecraft/origin/2.png)
3. Create a new rule with any name and fill it in as in the screenshot;
   ![](/minecraft/origin/3.png)
4. Click Deploy, then try opening it.
