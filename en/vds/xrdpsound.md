---
order: 8
authors:
  - SimonSays2310
---

<!-- Source: https://c-nergy.be/blog/?p=17734 -->

# Sound support in xRDP

:::warning Warning
This article assumes you have already gone through [this article](/vds/xrdp). If you have not, the article you are reading is not for you.
:::

:::warning Warning
These instructions were tested on Ubuntu and Debian; they may not work on other distributions!
:::

Unfortunately, redirecting sound from an RDP session to your computer does not work out of the box: the mixer shows only "Dummy Output", which does not send sound to your computer. To enable it, you need to compile and install a special PulseAudio module.

Here is how:

:::danger Critical
Do these steps over SSH and **under the account where xRDP is installed!** If you are inside an RDP session, problems may occur.
:::

:::warning Warning
Superuser rights are required! If you have not granted them to the account where xRDP is installed, sign in as `root` and run `usermod -a -G sudo ACCOUNT_NAME`.
:::

1. Install the dependencies with `sudo apt install build-essential dpkg-dev libpulse-dev git autoconf libtool`;

2. Go to the user's home directory (`cd ~`) and clone the module's Git repository with `git clone https://github.com/neutrinolabs/pulseaudio-module-xrdp.git`;

3. Go to the folder of the repository you cloned (`cd pulseaudio-module-xrdp`) and run the script with `scripts/install_pulseaudio_sources_apt_wrapper.sh`, entering your account password for superuser rights if asked.

This script downloads the PulseAudio source code and its build dependencies, and compiles it. When the script finishes, check that there are no errors, and note the last line: it shows the path to the folder with the compiled PulseAudio (usually `~/pulseaudio.src`).

4. Then go back to the root of the `pulseaudio-module-xrdp` folder (if you left it) and run `./bootstrap && ./configure PULSE_DIR=~/pulseaudio.src && make` to compile the sound module for xRDP.

:::warning Warning
Pay attention to the `PULSE_DIR` variable! When the PulseAudio build script finishes, it shows the folder where PulseAudio was saved; if you edited the script, it will be completely different!
:::

5. If the build finished without errors, install the module with `sudo make install`, then sign in over RDP and try playing a YouTube video or any music file. If you hear sound, you did everything right.

To check that the module works, run `ls $(pkg-config --variable=modlibexecdir libpulse) | grep xrdp`.
