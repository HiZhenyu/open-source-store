# Open Source Store

🇺🇸 [English](README.md) · 🇧🇷 **Português (BR)**

[![CI](https://github.com/marlonferreira1800-hue/open-source-store/actions/workflows/ci.yml/badge.svg)](https://github.com/marlonferreira1800-hue/open-source-store/actions/workflows/ci.yml)
[![Pages](https://github.com/marlonferreira1800-hue/open-source-store/actions/workflows/pages.yml/badge.svg)](https://github.com/marlonferreira1800-hue/open-source-store/actions/workflows/pages.yml)
[![Release](https://img.shields.io/github/v/release/marlonferreira1800-hue/open-source-store)](https://github.com/marlonferreira1800-hue/open-source-store/releases/latest)
[![Downloads](https://img.shields.io/github/downloads/marlonferreira1800-hue/open-source-store/total)](https://github.com/marlonferreira1800-hue/open-source-store/releases)
[![Licença](https://img.shields.io/github/license/marlonferreira1800-hue/open-source-store)](LICENSE)
[![Web](https://img.shields.io/website?url=https%3A%2F%2Fmarlonferreira1800-hue.github.io%2Fopen-source-store%2F&label=web)](https://marlonferreira1800-hue.github.io/open-source-store/)

Uma loja centralizada de aplicativos **open source** (app store alternativa): em vez de procurar repositório por repositório no GitHub, você busca, instala e atualiza tudo de um só lugar.

**100% Rust no backend** com [Tauri 2.0](https://tauri.app) e interface modular em Vite + JavaScript vanilla.

- **[Landing Page Oficial](https://marlonferreira1800-hue.github.io/open-source-store-landing/)** · **[Versão Web (Live Demo)](https://marlonferreira1800-hue.github.io/open-source-store/)** · **[Download Desktop](https://github.com/marlonferreira1800-hue/open-source-store/releases/latest)** · **[Artigo Técnico (Dev.to)](https://dev.to/marlonferreira1800hue/i-built-an-open-source-app-store-on-top-of-github-releases-using-rust-and-tauri-20-1f1i)**

## Demo em vídeo

![Demo do Open Source Store em vídeo](docs/assets/demo.gif)

**Vídeos completos** (60fps): [1080p](brag/brag-hq-1080p.mp4) · [1440p](brag/brag-hq-1440p.mp4) · [vertical 9:16](brag/brag-hq-vertical.mp4) — na pasta [brag/](brag/).

## Prévia (screenshots)

Screenshots reais da interface — dá para ver como é o projeto **sem instalar nada**. Foram capturados da versão web (`npm run dev`, servida em `localhost:1420`) com o catálogo ao vivo consultando a API pública do GitHub. As imagens ficam em [`docs/screenshots/`](docs/screenshots/).

![Catálogo de apps da OpenStore](docs/screenshots/01-catalogo-busca.png)

**Catálogo de apps**: a página inicial traz os 204 apps curados (yt-dlp, uv, LocalSend, Logseq, Ollama...) com versão da release, tamanho do download, status "DISPONÍVEL PARA INSTALAR" e score de segurança. A barra de busca consulta a **API pública do GitHub em tempo real** para pesquisar qualquer outro repositório open source.

![Detalhes do aplicativo](docs/screenshots/02-detalhes-app.png)

**Página de detalhes**: modal com os metadados completos do app — versão, tamanho, licença, autor, estrelas, score de segurança, verificação de integridade (SHA-256), flags de segurança, tags e as ações (instalar no desktop, abrir no GitHub, site oficial).

![Menu lateral com categorias](docs/screenshots/03-menu-categorias.png)

**Menu lateral**: navegação por categorias (Development, Utilities, Internet, Multimedia etc.) e a configuração opcional de um token do GitHub para ampliar o limite de requisições da API.

![Aba Instalados](docs/screenshots/04-aba-instalados.png)

**Aba INSTALADOS**: no app desktop, lista os apps instalados com ações de ABRIR / ATUALIZAR / Desinstalar. Na versão web (só navegador) ela fica vazia, porque instalar exige o app desktop — e a interface avisa isso.

![Versão mobile](docs/screenshots/05-mobile.png)

**Responsivo**: a mesma interface se adapta a telas de celular (viewport de 390px), com tabs, busca e cards em coluna única.

## Download

Baixe o instalador na página de [Releases](https://github.com/marlonferreira1800-hue/open-source-store/releases/latest):

| Plataforma | Arquivo |
|---|---|
| Windows (x64 NSIS) | [`OpenStore_0.1.3_x64-setup.exe`](https://github.com/marlonferreira1800-hue/open-source-store/releases/download/v0.1.3/OpenStore_0.1.3_x64-setup.exe) (2,4 MB) |
| Windows (x64 MSI) | [`OpenStore_0.1.3_x64_en-US.msi`](https://github.com/marlonferreira1800-hue/open-source-store/releases/download/v0.1.3/OpenStore_0.1.3_x64_en-US.msi) (3,1 MB) |
| macOS (Apple Silicon) | [`OpenStore_0.1.3_aarch64.dmg`](https://github.com/marlonferreira1800-hue/open-source-store/releases/download/v0.1.3/OpenStore_0.1.3_aarch64.dmg) (2,8 MB) |
| Linux (AppImage) | [`OpenStore_0.1.3_amd64.AppImage`](https://github.com/marlonferreira1800-hue/open-source-store/releases/download/v0.1.3/OpenStore_0.1.3_amd64.AppImage) (78,4 MB) |
| Linux (Debian/Ubuntu) | [`OpenStore_0.1.3_amd64.deb`](https://github.com/marlonferreira1800-hue/open-source-store/releases/download/v0.1.3/OpenStore_0.1.3_amd64.deb) (3,4 MB) |
| Linux (Fedora/RHEL) | [`OpenStore-0.1.3-1.x86_64.rpm`](https://github.com/marlonferreira1800-hue/open-source-store/releases/download/v0.1.3/OpenStore-0.1.3-1.x86_64.rpm) (3,4 MB) |

O histórico completo de versões e suas mudanças está em [`CHANGELOG.md`](CHANGELOG.md) e na página de [Releases](https://github.com/marlonferreira1800-hue/open-source-store/releases).

## Versão Web (sem instalar nada)

Abra direto no navegador: **https://marlonferreira1800-hue.github.io/open-source-store/**

Publicada automaticamente no **GitHub Pages** a cada push na `main` (workflow [`pages.yml`](.github/workflows/pages.yml)). No modo web, o catálogo inicial vem do snapshot curado [`data/catalog-seed.json`](data/catalog-seed.json) (não consome rate limit) e a busca ao vivo funciona direto pela **API pública do GitHub** — sem baixar o app desktop. Instalar/atualizar apps continua exigindo o [app desktop](#download), e a interface avisa quando um recurso é exclusivo do desktop.

## Como funciona

1. O backend Rust consulta a **API do GitHub** (`/repos/{owner}/{repo}` + `/releases/latest`) para os repositórios curados em [`data/curated.json`](data/curated.json).
2. Para cada release, [`platform.rs`](src-tauri/src/platform.rs) **escolhe o asset compatível com seu sistema operacional e arquitetura** (`.msi`/`.exe` no Windows, `.AppImage`/`.deb` no Linux, `.dmg` no macOS).
3. O catálogo fica em **cache local** (`catalog_cache.json`, TTL de 30 min) para evitar estourar o rate limit da API.
4. O download ocorre em Rust com **progresso em tempo real** via evento Tauri (`download-progress`) e verificação **SHA-256** quando informada pelo GitHub.
5. Apps baixados são registrados em `installed.json` — exibindo **INSTALADOS**, **NÃO INSTALADOS**, **ABRIR**, **ATUALIZAR** e **Desinstalar**.
6. Busca ao vivo: qualquer repositório open source do GitHub pode ser pesquisado pela barra de busca (`search_apps`).

## Executando o Projeto

Pré-requisitos: **Rust** (stable >= 1.77), **Node.js** (20.19+ ou 22+) e os [pré-requisitos do Tauri 2.0](https://v2.tauri.app/start/prerequisites/).

```bash
npm install
npm run tauri:dev      # Modo desenvolvimento (Vite + Tauri desktop)
npm run tauri:build    # Gera executável e instaladores
```

### Testes do Backend Rust

```bash
cd src-tauri
cargo test
```

## Documentação e Contribuição

- Arquitetura técnica: [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md)
- Guia de contribuição: [`CONTRIBUTING.pt-BR.md`](CONTRIBUTING.pt-BR.md) · [English](CONTRIBUTING.md)
- Licença: [MIT](LICENSE)
