# Spotify 2023: Kanban Interativo

Atividade ponderada de Design.

## Sobre

Visualização interativa das músicas mais streamadas do Spotify em 2023, apresentadas em um board Kanban com três colunas. O usuário arrasta os cards conforme vai ouvindo as músicas.

## Funcionalidades

- Carrega os dados diretamente do arquivo CSV via `d3.csv()`
- Cards exibem nome da música, artista e total de streams
- Drag and drop nativo entre as colunas:
  - **Para ouvir**: backlog inicial com todas as músicas
  - **Gostei**: músicas que o usuário curtiu
  - **Nao gostei**: músicas que o usuário não curtiu
- Contador dinâmico de cards em cada coluna

## Tecnologias

- HTML, CSS e JavaScript
- [D3.js v7](https://d3js.org/) — carregamento e parsing do CSV


## Fonte dos dados

[Most Streamed Spotify Songs 2023 — Kaggle](https://www.kaggle.com/datasets/nelgiriyewithana/top-spotify-songs-2023)