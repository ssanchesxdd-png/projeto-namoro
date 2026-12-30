# Nosso Pedido de Namoro

Site interativo e romântico para um pedido de namoro à distância. Feito com HTML, CSS e JavaScript separados, priorizando celulares e computadores.

## Estrutura de pastas

```
projeto-namoro/
├── index.html
├── css/
│   ├── variables.css
│   ├── reset.css
│   ├── layout.css
│   ├── sections.css
│   ├── animations.css
│   └── responsive.css
├── js/
│   ├── main.js            (ponto de entrada)
│   ├── intro.js           (animação de entrada + transição)
│   ├── music.js           (áudio em loop)
│   ├── nope.js            (botão "Não" que foge + "Sim" com confete)
│   ├── pact.js            (botão do pacto)
│   ├── gallery.js         (lightbox das fotos)
│   ├── lazy-images.js     (carregamento otimizado das imagens)
│   ├── share.js           (compartilhar via WhatsApp)
│   └── utils/
│       └── scroll.js      (animações ao rolar)
├── assets/
│   ├── audio/
│   │   └── MUSICALIA.mp3   <-- coloque aqui sua música
│   └── images/
│       ├── primeiraconversa.jpg
│       ├── afastamento.jpg
│       ├── ciumes.jpg
│       ├── call.jpg
│       ├── ref-01.*
│       ├── ref-02.*
│       ├── ref-03.*
│       └── ...
└── README.md
```

## Como rodar localmente

1. Baixe ou clone esta pasta no seu computador.
2. Certifique-se de que as pastas `assets/audio/` e `assets/images/` existam.
3. Coloque seu arquivo de música dentro de `assets/audio/`. O código procura por `MUSICALIA.mp3`. Se o seu arquivo tiver outro nome ou extensão (ex: `.m4a`, `.wav`), edite `js/music.js` e altere a linha:
   ```js
   audio.src = 'assets/audio/MUSICALIA.mp3';
   ```
4. Coloque as imagens da história dentro de `assets/images/` com os nomes exatos:
   - `primeiraconversa` (jpg ou png)
   - `afastamento`
   - `ciumes`
   - `call`
   (Se a extensão for diferente, edite o `data-src` no `index.html`.)
5. Abra o `index.html` direto no navegador ou use uma extensão tipo "Live Server" no VS Code.

## O que você ainda precisa preencher

No arquivo `index.html`, procure pelos comentários `<!-- COLOQUE AQUI: ... -->` e substitua por:

1. **Textos de sentimento** (4 momentos da história):
   - `texto-sentimento-1` → como você se sentiu na primeira conversa
   - `texto-sentimento-2` → como você se sentiu no afastamento
   - `texto-sentimento-3` → como você se sentiu no ciúme
   - `texto-sentimento-4` → como você se sentiu na call

2. **Texto da carta pessoal** dentro da `div#texto-carta`.

3. **Texto do pacto** dentro do `p#texto-pacto`.

4. **Nome da assinatura** no `span#nome-assinatura`.

5. **Imagens das referências**: substitua os `div.img-placeholder` por imagens reais se quiser.

## Novas funcionalidades (ajustes recentes)

- **Imagens otimizadas**: as fotos da timeline carregam apenas quando entram na tela (lazy loading via `data-src`).
- **Botão "Não" seguro**: agora ele se movimenta dentro dos limites da viewport e não sai da tela, mesmo no celular.
- **Memória do site**: se ela já clicou em "Sim" ou aceitou o pacto, a escolha é salva e não some ao recarregar a página.
- **Compartilhar**: botão "📤 Compartilhar" abre o WhatsApp com uma mensagem pronta e o link do site.

## Hospedagem no Netlify

Quando estiver pronto para publicar:

1. Compacte a pasta `projeto-namoro` ou suba para um repositório GitHub.
2. Acesse [netlify.com](https://www.netlify.com).
3. Arraste a pasta ou conecte o GitHub.
4. O site estará online em segundos.

## Tecnologias usadas

- **GSAP** (via CDN) para animações e ScrollTrigger.
- **Vanilla JavaScript** (ES6 Modules).
- **CSS3** com variáveis, Flexbox e Grid.
- **Google Fonts** (Inter e Playfair Display).

## Observação sobre a música

Navegadores bloqueiam áudio automático. A música começa a tocar somente após o usuário clicar no botão **"Começar"** e roda em loop durante toda a navegação. O botão de som no canto inferior direito permite pausar/ativar a qualquer momento.