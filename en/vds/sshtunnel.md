---
order: 6
authors:
  - SimonSays2310
---

# SSH tunnelling

SSH is not only for connecting to servers: you can also create tunnels through them. This is useful for reaching services that, for security reasons, are only available on the local network (local/remote tunnelling), and for bypassing blocks and other cases where your device needs your server's IP (dynamic tunnelling).

## Local tunnelling (the `-L` option) {#local-tunneling}

Imagine the server runs potentially vulnerable software that must work **only** on the local network, yet you need to reach it from devices you trust. A firewall does not solve this, because the clients have dynamic IP addresses that would have to be updated in the firewall settings all the time.

In this case, connect with the `-L` option like this: `ssh -L LOCAL_PORT:127.0.0.1:YOUR_SOFTWARE_PORT user@server-address`.

After signing in, you can open the service on the local port you specified (if you specified 9999, enter `127.0.0.1:9999` in the client).

## Remote tunnelling (the `-R` option) {#remote-tunneling}

Now imagine a completely different situation: some software runs on another computer, but you cannot reach it through regular tunnelling for various reasons (for example, that computer is behind NAT and you cannot open ports).

In that case, start a connection to your server from that computer with: `ssh -R LOCAL_PORT:127.0.0.1:YOUR_SOFTWARE_PORT user@server-address`.

You can then work with that software either from an SSH session on your server, or by forwarding it to your computer with `-L` in the same way.

## Dynamic tunnelling (the `-D` option) {#dynamic-tunneling}

This type of tunnelling is especially useful when you need your server's IP address (to bypass blocks or for other purposes).

Use the `-D` option instead of `-L`, like this: `ssh -D PORT user@server-address`. After signing in, set that port as a SOCKS proxy in the client you use (a browser or other software).

:::tip Tip
If you do not need a terminal session, add the `-N` option:

`ssh -N -L LOCAL_PORT:127.0.0.1:YOUR_SOFTWARE_PORT user@server-address`

`ssh -N -R LOCAL_PORT:127.0.0.1:YOUR_SOFTWARE_PORT user@server-address`

`ssh -N -D PORT user@server-address`
:::

## PuTTY {#putty}

In PuTTY, tunnelling is set up in `Connections -> SSH -> Tunnels`:

![PuTTY Tunnel](/vds/sshtunnel/1.png)

If you do not need a terminal session either, tick "Don't start shell or command at all" in `Connections -> SSH`:

![No shell](/vds/sshtunnel/2.png)

Once everything is set up, connect as usual with the "Open" button.
