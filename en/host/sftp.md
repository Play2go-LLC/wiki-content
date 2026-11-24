---
order: 7
authors:
  - c1oudychan
---

# SFTP: WinSCP

## What is WinSCP? {#what-is-winscp}

WinSCP is a program for connecting to servers over FTP/SFTP/SCP and other protocols.

## Connecting with a button {#automatic-connection}

1. Download WinSCP from its official [website](https://winscp.net/eng/download.php);
  ![step 1](/host/sftp/sftp-1.png)
2. Install it;
3. Open the server [control panel](https://control.play2go.cloud/);
4. Choose your server and click it;
5. Find the **Settings** tab and click it;
6. Find **SFTP Details** on the page; below it there is a **Launch SFTP** button;
  ![step 2](/host/sftp/sftp-3.png)
7. Click it, and a password prompt for your server opens. Enter your panel password there;
8. If a window with your server's files appears, everything worked and you are connected over SFTP.

## Connecting manually {#manual-connection}

1. Follow steps 1, 2, 3, 4 and 5 of the guide above;
2. Find **SFTP Details**; below it are the connection address and the SFTP login;
3. Open WinSCP and choose **New Site**;
4. Choose SFTP as the file protocol if it is not selected;
5. Find the **Host name** field;
6. Copy the **Server Address** from the panel and paste it into **Host name**;
7. Then find the **User name** field;
8. Copy the **Username** from the panel and paste it there as well;
   <!-- markdownlint-disable MD032 -->
   ![step 3](/host/sftp/sftp-4.png)
   ![step 4](/host/sftp/sftp-5.png)
9. Only the **Password** field is left: enter your panel password in it;
10. Click **Save** and then **Login**.

:::info To avoid entering the password every time

1. Click the triangle next to **Save**;
2. Choose **Save...**;
3. A window with options appears; the only one you need is **Save password (not recommended)**;
4. Click **OK**;
5. The connection to your server is saved together with the password.
:::
