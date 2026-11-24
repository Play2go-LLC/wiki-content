---
order: 3
authors:
  - c1oudychan
---

# EasyDonate RCON

How to connect EasyDonate over RCON. This is needed for modded servers, where the EasyPayments plugin cannot be installed.

## Connecting to EasyDonate {#easydonate}

1. Go to the EasyDonate website and choose your shop;
2. Choose RCON as the delivery method;
3. Then open the servers tab and choose your server;
4. Open **Edit server**;
5. Enter the RCON address. [A numeric IP is required!](/host/nodes)
6. Enter the RCON port. It is the port in `rcon.port=`;
7. Enter your password from `rcon.password=`;
8. **The connection to EasyDonate is complete!**

## Checking that RCON works {#check-rcon}

1. On your shop's tab, turn on Test mode;
2. Go to your shop's website and buy a rank. If it left the cart and was granted on the server, you did everything right. If not, look for the mistake;
3. Go back to the shop's tab and turn Test mode off;
4. **The check is complete**.
