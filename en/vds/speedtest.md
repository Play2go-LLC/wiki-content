---
order: 10
authors:
  - luverktoya
---

# Measuring internet speed on a server

To measure your server's internet speed **correctly**, install the **official** Speedtest utility.

## Installing on Ubuntu/Debian {#install}

:::warning Warning
`speedtest-cli` **is not** an official Ookla utility, and its results **cannot** be treated as reliable.<br>
Technical support **does not accept** `speedtest-cli` results as proof of slow server speed.
:::

```bash
# Remove the unofficial speedtest-cli utility
apt remove speedtest-cli
# Install the snap daemon
apt install snapd
# Install the official Speedtest package from Ookla
snap install speedtest
```

## Usage {#use}

To run a speed test, use the command below for each location:

```bash 
# Germany - 23M GmbH
snap run speedtest --accept-license --accept-gdpr -s 44081
``` 
```bash
# Netherlands - Eranium B.V.
snap run speedtest --accept-license --accept-gdpr -s 13764
```
```bash
# Sweden/Finland - DNA
snap run speedtest --accept-license --accept-gdpr -s 14164
```
```bash
# Poland - GSL Networks
snap run speedtest --accept-license --accept-gdpr -s 65089
```
