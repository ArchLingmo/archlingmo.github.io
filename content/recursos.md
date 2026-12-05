## Recursos

Tudo isto já vem no ArchLingmo hoje.

### Área de trabalho

- **Barra superior** com relógio, calendário ao clicar na data e ícones da bandeja
- **Central de controle**: Wi-Fi, Bluetooth, modo escuro, luz noturna, não perturbe e volume num só painel
- **Dock** com prévia das janelas ao passar o mouse e fundo **sólido, de vidro ou sem fundo**
- **Spotlight** (Super + Espaço): apps, arquivos, contas, conversão de unidades e moedas e busca dentro de documentos
- **Histórico da área de transferência** (Super + V)
- **Cantos ativos**: leve o mouse a um canto para ver todas as janelas, a área de trabalho ou bloquear a tela
- **Efeitos**: janelas gelatinosas, lâmpada mágica e Alt+Tab em folhas de livro
- Menu global também para apps GTK
- **Widgets** de relógio e de clima na área de trabalho, com a previsão real da cidade que você escolher, reunidos num ícone da barra superior
- **Alt+Tab "Carrossel"**: troque de janela num carrossel em 3D, no estilo cover flow, com reflexo
- **Ícones Lingmo**: tema de ícones próprio, com ícones fluidos em formato squircle, gerados sobre o WhiteSur. Os ícones de apps de terceiros ganham a mesma placa sozinhos
- **Dock com ampliação** dos ícones até 200% ao passar o mouse e **barra de status** com alturas prontas para escolher

### Inteligência artificial (no seu computador)

- **Assistente** (Super + I): uma IA que roda no seu computador, com o Ollama. Lê seus documentos (PDF, DOCX…), notas e agenda, vê as informações do sistema e roda comandos de leitura do terminal numa caixa isolada. Com sua permissão, cria notas, eventos, tarefas e arquivos: cada alteração pede confirmação, e ele nunca apaga nada
- **IA no Spotlight**: comece com "ai:" para conversar ou faça uma pergunta terminada em "?" e escolha perguntar à IA. Mostra o tempo e a velocidade de cada resposta e usa as mesmas ferramentas do Assistente
- **Configurações › Inteligência Artificial**: estado do Ollama, modelos instalados, recomendações para *este* computador, download de modelos com progresso, a opção "Pensar antes de responder" e as permissões e ferramentas do Assistente
- **Automatizador**: rotinas diárias num horário marcado, com um comando e, se quiser, a IA local explicando o resultado
- **Transcrição e legendas** em Configurações › Inteligência Artificial: modelos do whisper.cpp com etiquetas e o selo "Recomendado para seu computador", ao lado dos modelos de IA recomendados para o seu hardware (llmfit)
- **Fluxos do Assistente**: monte automações com blocos, um gatilho (um horário, um e-mail novo, um comando de voz ou um atalho) e as ações dos apps, acompanhe cada execução passo a passo e aprove uma vez o que o fluxo pode fazer
- **Agentes e voz**: assistentes com instruções, modelo e ferramentas próprios, chamados na conversa, num fluxo ou pelo Spotlight ("ai:@nome"). E converse com o Assistente por voz com Meta + Shift + I
- **Perguntar sobre a tela** (Meta + S): circule ou selecione qualquer área da tela para explicar, traduzir, resumir, copiar o texto ou buscar na web. A análise é feita no seu computador e nada é enviado
- **Ações dos apps** (Lingmo Intents): Relógio, E-mail, Notas, Arquivos, Capturas e outros apps oferecem ações ao Assistente, aos Fluxos e ao Spotlight: digite "criar alarme 7h" e confirme. Em Configurações › Inteligência Artificial você desliga um app ou uma ação, e enviar ou alterar algo sempre pede confirmação antes

### Configurações

- **Boas-vindas** no primeiro login: tema claro ou escuro, cor de destaque, papel de parede e efeitos
- **Monitores**: arraste para organizar, gire e escolha o principal
- **Luz noturna** com horário automático e troca de layout do teclado pela barra
- Páginas de **Atalhos** e de **Inicialização** para escolher o que abre com o sistema
- **Atualizações sem terminal**: aviso na barra e botão "Atualizar"
- Em **48 idiomas**, com o português completo
- **Pastas que seguem o idioma**: ao trocar o idioma, as pastas pessoais (Documentos, Vídeos, Imagens…) ganham os novos nomes; pastas repetidas em dois idiomas são juntadas sem apagar nada, e dá para desfazer

### Câmera e segurança

- **Enquadramento automático** da câmera nas reuniões, em qualquer app (Meet, Zoom, Teams, Discord)
- **Leitor de digital** para entrar, desbloquear e autorizar senhas de administrador
- **Reconhecimento facial** pela webcam para entrar e desbloquear (se falhar, pede a senha)

### Aplicativos

- **E-mail**: contas IMAP e POP3 com detecção automática do provedor e um guia para cada um (senha de app do Gmail, Yahoo e iCloud). Pastas com contagem de não lidas, busca e filtros, estrela, arquivar, mover e apagar várias mensagens de uma vez, regras automáticas, contatos com preenchimento automático e aviso de novas mensagens
- **Calendário e tarefas** no E-mail: visão de mês, semana, dia e agenda, eventos que se repetem, lembretes mesmo com o app fechado e sincronização CalDAV (iCloud, Yahoo, Fastmail, Nextcloud). Tarefas de hoje, próximas e atrasadas, e convites de reunião (.ics) com Aceitar, Talvez ou Recusar
- **Notas** no estilo do Notion: editor em blocos, menu "/", subpáginas, ícones, favoritos, lixeira e busca rápida (Ctrl + K)
- **Otimizador**: clique em CPU, Memória ou Armazenamento para ver os detalhes: onde foi parar o espaço do disco, pasta por pasta, com sugestões, e os apps que mais usam memória e processador. O botão "Otimizar e Limpar" tira caches, o cache de atualizações, registros antigos e runtimes Flatpak sem uso
- Gerenciador de **arquivos** com arrastar e soltar, ordenação como no Thunar e **Converter…** no clique direito
- **Terminal** com tema Dracula no escuro e escolha do shell (bash, zsh, fish…) nas novas preferências, **editor de texto**, **calculadora** e **player de vídeo**
- **Relógio e alarmes**, **Criador de Mídia USB** para gravar uma ISO no pendrive, **Programas do Windows** (abra um .exe e veja a versão para Linux ou uma alternativa na Loja, ou tente com o Bottles/Wine) e a **Loja de aplicativos** com o Flathub e os repositórios do Arch num só lugar
- Todos os apps com o mesmo visual Lingmo, no tema claro e no escuro
- **Capturas e gravação de tela**, com microfone e áudio do sistema
- Instalador **Calamares** e som pelo **PipeWire**
- **Jogos nativos**: Zelda: Majora’s Mask (Zelda64Recomp / 2 Ship 2 Harkinian), Super Mario 64 (Ghostship), Star Fox 64 (Starship), Banjo-Kazooie (Banjo: Recompiled). Instale pela Loja → Jogos nativos. Na primeira abertura, forneça a ROM extraída do seu próprio cartucho; os pacotes não incluem dados dos jogos.
- **Captura de tela** (Print, Shift + Print e Ctrl + Print): tudo o que o Flameshot faz (ferramentas de anotação, fixar na tela, copiar, salvar e linha de comando) e mais: "Copiar texto" com OCR no próprio computador, ocultar dados num clique, seleção inteligente, captura com rolagem, modo apresentação, histórico editável e gravação em GIF
- **Fotos**: suas imagens em biblioteca, favoritos e pastas, com as mesmas miniaturas do gerenciador de arquivos
- **Leitor**: PDF, EPUB, DOCX, ODT e TXT, com miniaturas das páginas, sumário, notas, ajuste à largura e **Ouvir** com as palavras destacadas
- **Arquivos em colunas** (Ctrl + 3) e miniaturas no padrão freedesktop, compartilhadas com o Fotos

### Vídeo: Lingmo Studio

- **Lingmo Studio**: editor de vídeo feito sobre o MLT, com páginas como as do DaVinci Resolve: Editar, Cor, Efeitos, Áudio e Entregar
- **Edição**: linha do tempo com várias trilhas, ripple, roll, slip e slide, cortes J e L, clipes compostos, proxies e painel de histórico
- **Cor**: rodas de cor, curvas, HSL, LUTs .cube e escopos
- **Áudio**: mixer, equalizador, compressor, redução de ruído e normalização de volume em LUFS
- **Exportar** em MP4 por padrão, com aceleração pela placa de vídeo (NVENC ou VA-API)
- **Gerar cortes**: transforma um vídeo longo em cortes para Shorts, Reels, TikTok, Kwai, LinkedIn, X e Stories, com a duração e a área segura recomendadas por cada rede, os melhores trechos escolhidos por uma IA local (Ollama) e o enquadramento 9:16 seguindo o rosto
- **Legendas** sincronizadas palavra por palavra com o whisper.cpp, no seu computador: nove estilos pensados para a leitura (karaokê com a cor varrendo a frase, palavra destacada, palavra a palavra, podcast, neon, alto contraste, duas pessoas falando…) e exportação em SRT, VTT e ASS
- **Corte**: a página rápida para montar o vídeo, com a linha do tempo inteira em miniatura acima da detalhada, aparar inteligente e atalhos para Gerar cortes e Legendas

### Aprender, traduzir e voz

- **Lingmo Tutor** com o Axo: pergunte por voz, texto, foto ou PDF. Ele ensina com perguntas e dicas em vez de entregar a resposta, e as contas são conferidas pelo SymPy
- **Perfis de criança e de adulto**: o de criança fica protegido pelo PIN dos pais, com histórico só no computador e filtro de assuntos
- **Curso de inglês do A1 ao C2**: teste de nível e 40 unidades escritas à mão, com diálogos, blocos, gramática, sons, role-play, a atividade 4/3/2 de fluência e redação com critérios de correção
- **Estude com o seu material**: livros e documentos em EPUB, PDF, DOCX, ODT e imagens viram leitura com toque na palavra, resumos, quiz e respostas com a página citada
- **Tradução ao vivo** (Meta + Shift + T): legendas de qualquer vídeo ou chamada, ouvir dublado e falar traduzido. O microfone **Lingmo Tradutor** leva a sua voz traduzida para o OBS, o Teams e o Meet, também com a sua voz clonada
- **Estúdio de Voz**: crie e clone vozes, ouça textos e livros e exporte o áudio em mp3, m4a, opus ou m4b com capítulos, sem marca d'água
- **Ditado em qualquer app** (Meta + H): o texto aparece enquanto você fala
- **Dublador de Podcasts**: dubla um episódio para outro idioma mantendo a voz de cada pessoa
- **Ações de arquivo** (Meta + Shift + A): arraste um arquivo e toque Shift, Ctrl ou Alt para abrir uma roda com as conversões e ferramentas daquele tipo de arquivo (imagens, vídeos, áudios, PDFs e documentos). Também no clique direito do gerenciador de arquivos, com o progresso na Ilha
