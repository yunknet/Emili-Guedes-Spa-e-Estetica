# Emili Guedes Spa & Estética — site

Site institucional e de vendas da Emili Guedes Spa & Estética (Montes Claros/MG), 1º Head Spa da cidade.

Reúne em uma única página o que antes ficava espalhado em quatro links da bio do Instagram:

- **Catálogo do Spa** e **Catálogo da Estética**, com preços, opções e filtros por categoria
- **Indique e Ganhe**: regras do programa de cashback e formulário de indicação enviado pelo WhatsApp
- **WhatsApp**: botões de agendamento com mensagem pronta em todo o site
- **Minha seleção**: o cliente monta a lista de tratamentos e envia tudo de uma vez pelo WhatsApp
- **Calculadora de depilação a laser** por área, com os combos promocionais

## Estrutura

```
index.html   conteúdo e seções
styles.css   visual (paleta da marca, responsivo)
app.js       catálogo, seleção, laser e formulário de indicação
assets/img   imagens otimizadas (WebP)
```

Site estático, sem dependências nem etapa de build.

## Como atualizar preços e serviços

Edite o objeto `CATALOGO` (e `LASER_AREAS` / `LASER_COMBOS`) no início de `app.js`.
O número do WhatsApp fica na constante `WHATSAPP`.

## Publicação

Funciona em qualquer hospedagem estática. Para o GitHub Pages:
Settings → Pages → Deploy from a branch → `main` / root.

## Deploy no Easypanel

1. Crie um serviço do tipo **App**.
2. Em **Source**, escolha **GitHub**: repositório `yunknet/Emili-Guedes-Spa-e-Estetica`, branch `main`, caminho `/`.
3. Em **Build**, escolha **Dockerfile** (arquivo `Dockerfile`, já na raiz).
4. Em **Domains**, aponte o domínio para a **porta 80**.
5. Clique em **Deploy**. Ative o auto deploy para publicar a cada envio ao GitHub.
