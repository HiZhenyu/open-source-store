🇺🇸 [English](CONTRIBUTING.md) · 🇧🇷 **Português (BR)**

# Contribuindo com a Open Source Store (OpenStore)

Obrigado pelo interesse em contribuir!

## Pré-requisitos

- **Node.js** `20.19+` ou `22+`
- **Rust** (`stable`, `>= 1.77`) com `rustfmt` e `clippy`
- [Pré-requisitos de sistema do Tauri 2.0](https://v2.tauri.app/start/prerequisites/) (WebView2 no Windows; `libwebkit2gtk-4.1-dev` no Linux)

## Rodando localmente

```bash
npm ci
npm run tauri:dev
```

Para testar apenas a interface web no navegador (modo demo via `data/catalog-seed.json` e API do GitHub):

```bash
npm run dev
```

## Adicionando aplicativos ao catálogo

Tanto o backend Rust desktop ([`src-tauri/src/catalog.rs`](src-tauri/src/catalog.rs)) quanto a versão web ([`web/src/api/client.js`](web/src/api/client.js)) carregam **`data/catalog-seed.json`** em tempo de execução — editar apenas `data/curated.json` não faz o aplicativo aparecer na loja.

1. Confirme que o repositório atende aos 5 portões de [`data/curation-policy.json`](data/curation-policy.json) (licença OSI permitida, `>= 3.000` estrelas, push nos últimos 180 dias, release estável nos últimos 365 dias e binários desktop reais incluindo instalador Windows).
2. Adicione `"owner/repo"` (maiúsculas/minúsculas exatas, sem duplicatas) em [`data/curated.json`](data/curated.json) e em `FLAGSHIP_SEEDS` no arquivo [`scripts/fetch-top100.mjs`](scripts/fetch-top100.mjs).
3. Atualize [`data/catalog-seed.json`](data/catalog-seed.json) de uma das duas formas:
   - Adicionando uma entrada `SeedEntry` validada no mesmo formato das demais (apenas instaladores desktop seguros hospedados em `allowed_download_hosts`), **ou**
   - Executando a atualização completa (lembrando que `thresholds.curated.target_count` é `200` entradas orgânicas além dos overrides manuais):

```bash
npm run catalog:update
```

## Verificações antes de abrir um PR

Execute as mesmas verificações exigidas pelo [`.github/workflows/ci.yml`](.github/workflows/ci.yml):

```bash
npm run build
cd src-tauri
cargo fmt --all -- --check
cargo clippy --all-targets -- -D warnings
cargo test --locked
```

## Regras de Pull Request e padrão de commits

Os Pull Requests são validados automaticamente pelo [`.github/workflows/pr-governance.yml`](.github/workflows/pr-governance.yml):
- **Título:** mínimo de `10` caracteres descrevendo a mudança no padrão [Conventional Commits](https://www.conventionalcommits.org/) (`feat:`, `fix:`, `chore:`, `docs:`, `refactor:`).
- **Descrição:** mínimo de `20` caracteres explicando o que foi alterado e o motivo.
- **Limite para contribuidores externos:** máximo de `5` Pull Requests (abertos + mergeados) por conta do GitHub.
