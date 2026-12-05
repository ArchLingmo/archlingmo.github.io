## Transferir

A imagem ISO é *live*: pode experimentar sem instalar e, se gostar, instalar pelo ícone
**Install System** no ambiente de trabalho (instalador Calamares).

1. Transfira a ISO acima.
2. Grave-a numa pen USB com o [balenaEtcher](https://etcher.balena.io), o Ventoy ou `dd`.
3. Arranque o computador a partir da pen USB.

### Já usa Arch Linux?

Adicione o nosso repositório ao `/etc/pacman.conf`:

```ini
[archlingmo]
SigLevel = Optional TrustAll
Server = https://archlingmo.github.io/archlingmo-repo/$arch
```

E instale todo o ambiente de trabalho de uma vez:

```sh
sudo pacman -Sy lingmo-desktop
sudo systemctl enable sddm
```

No ecrã de início de sessão, escolha a sessão **Lingmo**.

### Lingmo Messenger para Android

O mensageiro do Lingmo, com encriptação ponto a ponto (MLS), também no telemóvel: a mesma
conta e as mesmas conversas do computador, e o **chamar a atenção** que faz tremer o ecrã do outro lado.

[Transferir o APK](https://github.com/devalexandre/lingmo-messenger/releases/latest/download/lingmo-messenger.apk) (Android 8 ou superior). Ao abrir o ficheiro, permita que o navegador
instale "apps desconhecidas". Brevemente na Play Store.
