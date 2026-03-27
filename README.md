# 🎵 Spotify Reimagined

Uma proposta visionária de redesign do Spotify — glassmorphism dinâmico, AI Curator, Beat-Sync UI e Spatial Audio Visualizer.

## ✨ Features

| Feature | Descrição |
|---|---|
| **Dynamic Glassmorphism** | Background com orbs que reagem ao mood e à música |
| **Mood Dial** | Slider que muda a paleta de cores e as recomendações em tempo real |
| **AI Curator Chat** | Gaveta lateral com chat inteligente de curadoria musical |
| **Beat-Sync UI** | Interface pulsa no BPM da faixa atual |
| **Spatial Audio Visualizer** | Visualizador circular 3D em canvas que reage ao BPM |
| **Floating Dock** | Mini-player persistente no canto da tela |

## 🚀 Como rodar localmente

```bash
# Clone o repositório
git clone https://github.com/SEU_USUARIO/spotify-reimagined.git
cd spotify-reimagined

# Abra com qualquer servidor local, ex:
npx serve .
# ou simplesmente abra o index.html no navegador
```

## 📦 Deploy no Netlify via GitHub

### Passo 1 — Criar repositório no GitHub

```bash
git init
git add .
git commit -m "feat: Spotify Reimagined inicial"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/spotify-reimagined.git
git push -u origin main
```

### Passo 2 — Conectar ao Netlify

1. Acesse [netlify.com](https://netlify.com) e faça login
2. Clique em **"Add new site"** → **"Import an existing project"**
3. Escolha **GitHub** e autorize o acesso
4. Selecione o repositório `spotify-reimagined`
5. Configurações de build:
   - **Branch:** `main`
   - **Build command:** *(deixe vazio)*
   - **Publish directory:** `.`
6. Clique em **"Deploy site"**

✅ Em ~30 segundos seu site estará online em `https://NOME-ALEATORIO.netlify.app`

### Passo 3 — Domínio personalizado (opcional)

No painel do Netlify: **Domain settings** → **Add custom domain**

## ⌨️ Atalhos do teclado

| Tecla | Ação |
|---|---|
| `Space` | Play / Pause |
| `Ctrl+K` / `⌘K` | Abrir AI Curator |
| `Esc` | Fechar AI Curator |

## 🛠 Stack

- HTML5 + CSS3 (vanilla, sem frameworks)
- JavaScript ES6+ (vanilla, sem dependências)
- Canvas API para o visualizador
- Google Fonts: DM Sans + Space Grotesk

## 📁 Estrutura

```
spotify-reimagined/
├── index.html      # Estrutura principal
├── style.css       # Todos os estilos
├── app.js          # Toda a lógica interativa
├── netlify.toml    # Config de deploy
└── README.md       # Este arquivo
```

---

Feito com 🎵 como proposta conceitual — não afiliado ao Spotify.
