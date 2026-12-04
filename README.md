# Descarte Consciente

Site de educação ambiental e orientação sobre o descarte correto de lixo eletrônico (celulares, computadores, pilhas e baterias) no Distrito Federal.

Projeto extensionista do curso de Análise e Desenvolvimento de Sistemas (faculdade gran).

## Objetivo

Ajudar as pessoas a descartarem equipamentos eletrônicos do jeito certo, reduzindo o impacto ambiental, por meio de três frentes:

- **Educação:** explica os problemas causados pelo descarte inadequado, com cards que abrem uma explicação mais completa.
- **Coleta:** mostra o mapa oficial dos pontos de entrega voluntária do Distrito Federal.
- **Sugestão:** formulário para o visitante sugerir um ponto de coleta que não está no mapa.

Também há uma seção com links oficiais do Governo do Distrito Federal e do Governo Federal.

## Tecnologias

- HTML, CSS e JavaScript (front-end)
- Node.js e Express (servidor e rotas da API)
- Armazenamento das sugestões em arquivo JSON
- Mapa oficial dos pontos de coleta incorporado por iframe (Google Meu Mapas)

## Estrutura do projeto

```
descarte_consciente/
├── server.js              # servidor Express
├── package.json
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

## Como rodar

Requisito: [Node.js](https://nodejs.org) instalado.

```
git clone https://github.com/belchioracn-blip/descarte-consciente.git
cd descarte-consciente
npm install
npm run dev
```

Depois, abra `http://localhost:3000` no navegador.

As sugestões enviadas pelo formulário são salvas em `data/sugestoes.json`, arquivo criado automaticamente no primeiro envio.

## Limitações conhecidas

- O armazenamento em arquivo JSON funciona apenas localmente. Para uso online, o próximo passo é conectar um banco de dados.
- Os pontos de coleta exibidos vêm do mapa oficial do GDF; é preciso confirmar com cada ponto quais resíduos ele aceita.

## Fontes

- Agência Brasília, Sema-DF, SLU-DF e Dados Abertos do DF
- Decreto nº 10.240/2020 e Lei nº 12.305/2010 (Política Nacional de Resíduos Sólidos)
- SINIR e Ministério do Meio Ambiente e Mudança do Clima

## Autor

Belchior alves da costa Neto