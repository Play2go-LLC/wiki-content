---
order: 16
authors:
  - notalunar
  - Sharikfi
---

# Installing third-party browsers: Windows Server

[[toc]]

## Google Chrome

First, open PowerShell as administrator from the Start menu or with the Win + X shortcut.

Once PowerShell opens, run the following command:

```powershell
md -Path $env:temp\chromeinstall -ErrorAction SilentlyContinue | Out-Null
$Download = Join-Path $env:temp\chromeinstall chrome_installer.exe
Invoke-WebRequest 'http://dl.google.com/chrome/install/latest/chrome_installer.exe' -OutFile $Download
Invoke-Expression "$Download /silent /install"
```

:::info
On older versions of PowerShell, use the following command:

```powershell
md -Path $env:temp\chromeinstall -ErrorAction SilentlyContinue | Out-Null
$Download = Join-Path $env:temp\chromeinstall chrome_installer.exe
(New-Object System.Net.WebClient).DownloadFile('http://dl.google.com/chrome/install/latest/chrome_installer.exe', $Download)
Invoke-Expression "$Download /silent /install"
```

:::

Check that Google Chrome is installed with:

```powershell
$INSTALLED = Get-ItemProperty HKLM:\Software\Microsoft\Windows\CurrentVersion\Uninstall\* | Select-Object DisplayName, DisplayVersion, Publisher, InstallDate
$INSTALLED += Get-ItemProperty HKLM:\Software\Wow6432Node\Microsoft\Windows\CurrentVersion\Uninstall\* | Select-Object DisplayName, DisplayVersion, Publisher, InstallDate
$INSTALLED | Where-Object { $_.DisplayName -match 'chrome' } | Sort-Object -Property DisplayName -Unique | Format-Table -AutoSize
```

If the installation succeeded, the output looks like this:

```powershell
DisplayName   DisplayVersion Publisher  InstallDate
-----------   -------------- ---------  -----------
Google Chrome 92.0.4515.107  Google LLC 20210725
```

## Mozilla Firefox

Installing Mozilla Firefox uses a command similar to the one for Google Chrome.

```powershell
md -Path $env:temp\firefoxinstall -ErrorAction SilentlyContinue | Out-Null
$Download = Join-Path $env:temp\firefoxinstall firefox_installer.exe
Invoke-WebRequest 'https://download.mozilla.org/?product=firefox-latest&os=win64&lang=en-US' -OutFile $Download
Invoke-Expression "$Download /S"
```

:::info
On older versions of PowerShell, use the following command:

```powershell
md -Path $env:temp\firefoxinstall -ErrorAction SilentlyContinue | Out-Null
$Download = Join-Path $env:temp\firefoxinstall firefox_installer.exe
(New-Object System.Net.WebClient).DownloadFile('https://download.mozilla.org/?product=firefox-latest&os=win64&lang=en-US', $Download)
Invoke-Expression "$Download /S"
```

:::

Check that Mozilla Firefox is installed with:

```powershell
$INSTALLED = Get-ItemProperty HKLM:\Software\Microsoft\Windows\CurrentVersion\Uninstall\* | Select-Object DisplayName, DisplayVersion, Publisher, InstallDate
$INSTALLED += Get-ItemProperty HKLM:\Software\Wow6432Node\Microsoft\Windows\CurrentVersion\Uninstall\* | Select-Object DisplayName, DisplayVersion, Publisher, InstallDate
$INSTALLED | Where-Object { $_.DisplayName -match 'firefox' } | Sort-Object -Property DisplayName -Unique | Format-Table -AutoSize
```

If the installation succeeded, the output looks like this:

```powershell
DisplayName                 DisplayVersion Publisher InstallDate
-----------                 -------------- --------- -----------
Mozilla Firefox (x64 en-US) 90.0.2         Mozilla
```
