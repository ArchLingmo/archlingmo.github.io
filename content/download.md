## Download

A imagem ISO é *live*: dá para experimentar sem instalar e, se gostar, instalar pelo ícone
**Install System** na área de trabalho (instalador Calamares).

1. Baixe a ISO acima.
2. Grave num pendrive com o [balenaEtcher](https://etcher.balena.io), o Ventoy ou `dd`.
3. Inicie o computador pelo pendrive.

### Já usa Arch Linux?

Adicione o nosso repositório ao `/etc/pacman.conf`:

```ini
[archlingmo]
SigLevel = Optional TrustAll
Server = https://archlingmo.github.io/archlingmo-repo/$arch
```

E instale o desktop inteiro de uma vez:

```sh
sudo pacman -Sy lingmo-desktop
sudo systemctl enable sddm
```

Na tela de login, escolha a sessão **Lingmo**.

### Lingmo Messenger para Android

O mensageiro do Lingmo, com criptografia de ponta a ponta (MLS), também no celular: a mesma
conta e as mesmas conversas do desktop, e o **chamar a atenção** que faz o outro lado tremer.

[Baixar o APK](https://github.com/devalexandre/lingmo-messenger/releases/latest/download/lingmo-messenger.apk) (Android 8 ou mais novo). Ao abrir o arquivo, permita a instalação
de "fontes desconhecidas" para o navegador. Em breve na Play Store.
