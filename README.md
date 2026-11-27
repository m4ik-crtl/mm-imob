# MM Imob — Prévia Conceitual de Redesign (Piracaia/SP)

> **Demonstração independente (não oficial).**  
> Esta página single-page foi preparada exclusivamente como proposta comercial de modernização visual, navegação, acessibilidade e desempenho para a **MM Soluções e Negócios Imobiliários Ltda** (`CRECI 40164-J`), preservando o acesso integral ao portal oficial em [www.mmimob.com.br](https://www.mmimob.com.br/).

## Principais melhorias propostas na prévia

- **Identidade da imobiliária em destaque:** paleta derivada da marca real (dourado girassol + café espresso) com contraste WCAG AA/AAA, trazendo a história institucional, a responsável técnica (`Samira Francino Peçanha Molon · CRECI 182282-F · CNAI 29161`) e os serviços para a jornada principal.
- **Cabeçalho enxuto e responsivo:** redução de ~178 px para ~70 px no desktop e logotipo sempre visível no mobile (resolvendo o cabeçalho sem marca da versão atual), com menu acessível por teclado.
- **Primeira dobra equilibrada:** substitui a foto com texto branco de baixo contraste por um hero editorial com proposta clara, foto real do escritório em Piracaia e atalho de busca conectado diretamente aos filtros do catálogo oficial.
- **Vitrine organizada dos 8 destaques reais:** cards limpos, sem blocos extensos de texto bruto, com filtros rápidos por perfil e acesso direto a cada anúncio oficial e ao catálogo completo (`274` imóveis à venda e `12` para alugar no levantamento).
- **Regiões de Piracaia clicáveis e atendimento facilitado:** cartões de `Represa do Jaguari`, `Centro de Piracaia` e `Represa do Cachoeira` agora direcionam à busca oficial; faixa `Anunciar` com alto contraste e canais de contato em botões amplos para toque no celular.
- **Desempenho e privacidade:** imagens reais otimizadas localmente em `WebP`, sem scripts pesados, e bloqueio de indexação (`noindex, nofollow` + `robots.txt`) durante a fase de apresentação.

## Estrutura do projeto

```text
mm-imob/
├── index.html          # Página única da prévia conceitual
├── 404.html            # Página de fallback
├── netlify.toml        # Configuração de publicação, cabeçalhos e cache no Netlify
├── robots.txt          # Bloqueio de indexação enquanto for prévia
├── .gitignore
└── assets/
    ├── css/styles.css
    ├── js/main.js
    └── images/         # Imagens reais da MM Imob otimizadas em WebP + favicon
```

## Como testar localmente

```powershell
# A partir da pasta mm-imob:
python -m http.server 8080
```

Abra `http://localhost:8080` no navegador.

## Publicação no Netlify

1. Conecte o repositório `m4ik-crtl/mm-imob` no painel do Netlify (ou arraste a pasta em **Netlify Drop**).
2. O arquivo `netlify.toml` já define `publish = "."`, cabeçalhos de segurança, cache de ativos e `X-Robots-Tag: noindex, nofollow`.
3. Caso a proposta seja aprovada para uso oficial, remova os avisos de prévia, altere `robots.txt` para `Allow: /` e remova `noindex, nofollow` de `index.html`, `404.html` e `netlify.toml`.
