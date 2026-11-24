---
order: 2
authors:
  - FlashYan123
  - c1oudychan
---

# Connecting to the VPN

## Which protocol do we use? {#protocol}

We use Marzban (VMess, VLESS, Shadowsocks).
If you use the same protocols on your own server, this article applies to you too.

## Setup for Windows/Linux/Android/iOS/macOS {#setup}

1. Install [AmneziaVPN](https://amnezia.org/en/downloads).
2. Copy the VPN link of your choice (`vmess://`, `vless://`, `ss://`); you receive them after purchase.
3. Launch the app, press `Let's get started` and paste the VPN link into the `Insert Key` field.

Setup is complete. When you want to connect to the VPN, press `Connect`; to disconnect, press the button in the same place.

## Alternative setup for Windows/Linux {#alt-setup}

:::warning Warning
Use this client only if you need a wide range of settings and full control over VPN traffic. It is not recommended because it is unstable and because the project has not been maintained since 17 March 2025.
:::

1. Install [Nekoray](https://github.com/MatsuriDayo/nekoray/releases).
2. Copy the VPN link of your choice (`vmess://`, `vless://`, `ss://`); you receive them after purchase.
3. In the app, click Program -> Add profile from clipboard.
4. Right-click the VPN profile -> Start, then turn on Tun Mode or System Proxy so that programs can use the VPN traffic.

Setup is complete. When you want to turn the VPN off, right-click the profile -> Stop and **do not forget to untick Tun Mode or System Proxy**.

## Alternative setup for Android {#alt-android-setup}

1. Install [V2rayNG](https://play.google.com/store/apps/details?id=com.v2ray.ang).
2. Copy the VPN link of your choice (`vmess://`, `vless://`, `ss://`); you receive them after purchase.
3. Tap the plus button **+** at the top.
   ![](/host/vpn/v2rayplus.jpg)
4. Tap "Import config from clipboard".
   ![](/host/vpn/v2rayclip.jpg)
5. Select the profile by tapping it once.
6. Start the profile with the Start button **▷** at the bottom.
   ![](/host/vpn/v2raystart.jpg)

Setup is complete. When you want to turn the VPN off, tap the stop button; it is in the same place as Start.

## Alternative setup for iOS {#alt-ios-setup}

1. Install [FoXray](https://apps.apple.com/us/app/foxray/id6448898396).
2. Copy the VPN link of your choice (`vmess://`, `vless://`, `ss://`); you receive them after purchase.
3. Tap "Paste profile from clipboard".
   ![](/host/vpn/foxrayclip.jpg)
4. Start the profile with the Start button.
   ![](/host/vpn/foxraystart.jpg)

Setup is complete. When you want to turn the VPN off, tap the stop button; it is in the same place as Start.
