# Descarte Consciente

Site de educação ambiental e orientação sobre o descarte correto de lixo eletrônico (celulares, computadores, pilhas e baterias) no Distrito Federal.

Projeto extensionista do curso de Análise e Desenvolvimento de Sistemas (faculdade gran).

## Acesse o site

https://descarte-consciente.onrender.com

> Observação: o site está hospedado em um plano gratuito, então o primeiro acesso depois de um período sem visitas pode levar cerca de um minuto para carregar. Se a página demorar, aguarde e atualize.

## Objetivo

Ajudar as pessoas a descartarem equipamentos eletrônicos do jeito certo, reduzindo o impacto ambiental, por meio de três frentes:

- **Educação:** explica os problemas causados pelo descarte inadequado, com cards que abrem uma explicação mais completa.
- **Coleta:** mostra o mapa oficial dos pontos de entrega voluntária do Distrito Federal.
- **Sugestão:** formulário para o visitante sugerir um ponto de coleta que não está no mapa.

Também há uma seção com links oficiais do Governo do Distrito Federal e do Governo Federal.

## Tecnologias

- HTML, CSS e JavaScript (front-end)
- Node.js e Express (servidor e rotas da API)
- PostgreSQL (Supabase) para guardar as sugestões
- Hospedagem no Render
- Mapa oficial dos pontos de coleta incorporado por iframe (Google Meu Mapas)

## Estrutura do projeto

```
descarte_consciente/
├── server.js              # servidor Express
├── db.js                  # conexão com o banco PostgreSQL
├── package.json
├── README.md
├── routes/
│   ├── pontos.js          # rota GET /api/pontos
│   └── sugestoes.js       # rota POST /api/sugestoes
├── data/
│   └── pontos.json        # pontos de exemplo
└── public/
    ├── index.html
    ├── css/style.css
    └── js/
        ├── app.js         # mapa com Leaflet (desativado por enquanto)
        └── form.js        # envio do formulário de sugestão
```

## Como rodar localmente

Requisitos: [Node.js](https://nodejs.org) instalado e um banco PostgreSQL (por exemplo, um projeto gratuito no Supabase).

```
git clone https://github.com/belchioracn-blip/descarte-consciente.git
cd descarte-consciente
npm install
```

Crie um arquivo `.env` na raiz do projeto, seguindo o modelo do `.env.example`:

```
DATABASE_URL=postgresql://usuario:senha@host:5432/banco
```

Depois, inicie o servidor:

```
npm run dev
```

Abra `http://localhost:3000` no navegador. A tabela `sugestoes` é criada automaticamente na primeira execução. Sem a `DATABASE_URL`, o site abre normalmente, mas o formulário de sugestão não consegue gravar.

## Limitações conhecidas

- As sugestões enviadas ficam