## Download

The ISO image is *live*: you can try it without installing and, if you like it, install it from the
**Install System** icon on the desktop (Calamares installer).

1. Download the ISO above.
2. Write it to a USB stick with [balenaEtcher](https://etcher.balena.io), Ventoy or `dd`.
3. Boot your computer from the USB stick.

### Already on Arch Linux?

Add our repository to `/etc/pacman.conf`:

```ini
[archlingmo]
SigLevel = Optional TrustAll
Server = https://archlingmo.github.io/archlingmo-repo/$arch
```

Then install the whole desktop in one go:

```sh
sudo pacman -Sy lingmo-desktop
sudo systemctl enable sddm
```

On the login screen, choose the **Lingmo** session.

### Lingmo Messenger for Android

Lingmo's end-to-end encrypted messenger (MLS) on your phone too: the same account and the same
conversations as on the desktop, and the **nudge** that shakes the other side's screen.

[Download the APK](https://github.com/devalexandre/lingmo-messenger/releases/latest/download/lingmo-messenger.apk) (Android 8 or newer). When you open the file, allow your browser to
install "unknown apps". Coming soon to the Play Store.
