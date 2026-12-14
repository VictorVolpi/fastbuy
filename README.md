# FastBuy — Plataforma de E-commerce & Afiliados

**Demo ao vivo:** https://efastbuy.netlify.app/

Site institucional e marketplace de uma rede varejista **fictícia**, com loja, carrinho, fluxo de autenticação simulado, página de afiliados e a documentação visual da infraestrutura de TI da empresa (rede, inventário e equipe).

Projeto acadêmico em grupo (USJT), no qual fui responsável pelo frontend e UX/UI.

> **Aviso:** aplicação de demonstração, sem backend. Login, 2FA, carrinho e pedidos são **simulados** no `localStorage` do navegador. Não use senhas ou dados de pagamento reais.

## Funcionalidades

### Marketplace (`/loja`)

- Catálogo de 12 produtos em 4 categorias
- Busca por texto e departamento
- Filtros por categoria, preço, avaliação, frete grátis e ofertas
- Ordenação por destaque, preço e avaliação
- Alteração do CEP de entrega
- Histórico de pedidos por usuário

### Carrinho e checkout

- Painel lateral com ajuste de quantidades, limitado pelo estoque e a 10 unidades por item
- Cálculo de subtotal, frete e total
- Pagamento simulado por PIX (QR Code ilustrativo), cartão ou boleto
- Carrinho e pedidos persistidos no navegador

### Autenticação simulada (`/login`, `/cadastro`, `/2fa`)

- Qualquer e-mail e senha são aceitos; há um botão de conta demo
- Cadastro com validação de senha (mínimo de 6 caracteres e confirmação)
- Verificação em duas etapas **simulada**: nenhum código é enviado e quaisquer 6 dígitos funcionam
- Campos de código com avanço automático e suporte a colar
- Senhas e dados de cartão nunca são gravados

### Páginas institucionais

| Rota | Conteúdo |
| --- | --- |
| `/` | Início, com painel ilustrativo da operação de rede |
| `/sobre` | História, valores e unidades, com carrosséis de fotos |
| `/rede` | Topologia interativa (arrastar e soltar), plano 5W1H, segurança, contingência e vídeo |
| `/inventario` | Inventário de hardware e IoT com filtros, busca e detalhes |
| `/afiliados` | Logística e programa de afiliados, com modais de requisitos e FAQ |
| `/equipe` | Integrantes e referências, com exportação em PDF |
| `/403`, `/404` | Páginas de erro personalizadas |

Os números, métricas e status exibidos são ilustrativos.

## Stack

- **React 18** e **TypeScript**
- **Vite 5**
- **Tailwind CSS 3** e PostCSS
- **React Router 6**
- **Lucide React** (ícones), **jsPDF** (PDF) e **Unhead**
- **ESLint**
- **Netlify** (hospedagem)

## Como executar

Requer Node.js 18.18 ou superior.

```bash
npm install
npm run dev      # servidor de desenvolvimento
npm run build    # checagem de tipos e build de produção
npm run preview  # visualiza o build localmente
npm run lint     # análise estática
```

Não há variáveis de ambiente a configurar.

## Estrutura

```text
public/          imagens, vídeo e regras de deploy (_headers, _redirects)
src/
  components/    Header, Footer, Layout, CartDrawer e AuthShell
  contexts/      AuthContext e CartContext
  data/          catálogo de produtos
  lib/           acesso ao localStorage e formatação de valores
  pages/         páginas da aplicação
```

## Deploy

O build é gerado em `dist/`. Na Netlify, `public/_redirects` cuida das rotas da SPA e `public/_headers` aplica os headers de segurança, incluindo CSP. O `vercel.json` traz a configuração equivalente para a Vercel.

## Créditos

Marcas e imagens de produtos pertencem aos respectivos fabricantes e aparecem apenas para fins acadêmicos e demonstrativos. Algumas fotos são carregadas do Unsplash.
