---
order: 10
authors:
  - maksorr2
  - Sharikfi
---

# Installing OpenSSH (Windows)

## Installing OpenSSH (Windows Server 2025/2022/2019) {#windowsnew}

:::info Note
All OpenSSH Server settings are in `C:\ProgramData\ssh`
:::

:::warning Removing OpenSSH
To remove `OpenSSH`, run the following commands in `PowerShell`:

```powershell
# Remove OpenSSH Server
Remove-WindowsCapability -Online -Name OpenSSH.Server~~~~0.0.1.0

# Remove OpenSSH Client
Remove-WindowsCapability -Online -Name OpenSSH.Client~~~~0.0.1.0

# Remove the configuration files
Remove-Item -Recurse -Force "C:\ProgramData\ssh"
```

Restart the system after running the commands.
:::

1. Open `PowerShell` as Administrator and run:

```powershell
# Check that OpenSSH Server is not installed
Get-WindowsCapability -Online | Where-Object Name -like 'OpenSSH*'

# Install OpenSSH Server
Add-WindowsCapability -Online -Name OpenSSH.Server~~~~0.0.1.0
# If needed, you can also install OpenSSH Client
Add-WindowsCapability -Online -Name OpenSSH.Client~~~~0.0.1.0

# Start the service
Start-Service sshd

# Start the service when the server boots
Set-Service -Name sshd -StartupType 'Automatic'

# Check the firewall rules
if (!(Get-NetFirewallRule -Name "OpenSSH-Server-In-TCP" -ErrorAction SilentlyContinue | Select-Object Name, Enabled)) {
    Write-Output "Firewall Rule 'OpenSSH-Server-In-TCP' does not exist, creating it..."
    New-NetFirewallRule -Name 'OpenSSH-Server-In-TCP' -DisplayName 'OpenSSH Server (sshd)' -Enabled True -Direction Inbound -Protocol TCP -Action Allow -LocalPort 22
} else {
    Write-Output "Firewall rule 'OpenSSH-Server-In-TCP' has been created and exists."
}
```

---

## Installing OpenSSH (older Windows Server) {#windowsold}

:::warning Please note
**Use this method only if you cannot install through `Add-WindowsCapability`.**

If `Add-WindowsCapability` **works** on your version of Windows Server, **it is the most reliable and supported way** to install OpenSSH.  
The method below is a fallback and less robust; use it **only if you get errors**.
:::

1. Download `OpenSSH Server` from [GitHub](https://github.com/PowerShell/Win32-OpenSSH/releases) (the ZIP archive is recommended).

2. Extract the archive and copy its contents to `C:\Program Files\OpenSSH`

3. Add the path to the system PATH variable:

```powershell
$NewPath = "C:\Program Files\OpenSSH"  # ← Set the path you need
$OldPath = [Environment]::GetEnvironmentVariable("Path", "Machine")

if ($OldPath -notlike "*$NewPath*") {
    $UpdatedPath = "$OldPath;$NewPath"
    [Environment]::SetEnvironmentVariable("Path", $UpdatedPath, "Machine")
    Write-Output "✅ The path was added to the system PATH"
} else {
    Write-Output "ℹ️ The path is already in the system PATH"
}
```

4. Open `PowerShell` as Administrator. Go to the OpenSSH folder. Run the following commands:

```powershell
# Go to the folder where you extracted the archive, then run the SSH installer
.\install-sshd.ps1 # ← Follow the instructions

# Add a firewall rule
New-NetFirewallRule -Name sshd -DisplayName 'OpenSSH Server (sshd)' `
-Enabled True -Direction Inbound -Protocol TCP -Action Allow -LocalPort 22

# Start the services at boot, and start them right now.
Set-Service -Name ssh-agent -StartupType Automatic
Set-Service -Name sshd -StartupType Automatic
Start-Service sshd
```

:::warning Removing OpenSSH
To remove OpenSSH, go to the OpenSSH folder and run the `uninstall-sshd.ps1` script.
:::
