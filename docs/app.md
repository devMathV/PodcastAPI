# Podcast Organizer

### Descrição
O objetivo do aplicativo é permitir ver em formato de listas organizadas de podcasts de acordo com o seu tema ou outras características no estilo Netflix

### Domínio
Podcasts feitos em vídeo

## Features
### 01 - Listar os episódios de podcasts em sessões de categorias
- [ saúde, bodybuilder, mentalidade, humor ]

### Como vou implementar
GET: Retorna uma lista de episódios

response: 

```js
[
    {
        podcastName: "flow",
        episode: "CBUM - Flow #319",
        videoId: "pQSuQmUfS30",
        cover: "https://i.ytimg.com/vi/pQSuQmUfS30/maxresdefault.jpg",
        link: "https://www.youtube.com/watch?v=pQSuQmUfS30&pp=ygUKY2J1bSBmbG93IA%3D%3D",
        categories: ["saúde", "bodybuilder"]
    },
    {
        podcastName: "flow",
        episode: "RUBENS BARRICHELO - Flow #339",
        videoId: "4KDGTdiOV4I",
        cover: "https://i.ytimg.com/vi/4KDGTdiOV4I/maxresdefault.jpg"
        link: "https://www.youtube.com/watch?v=4KDGTdiOV4I&pp=ygUXZmxvdyBydWJlbnMgYmFycmljaGVsbG8%3D",
        categories: ["esporte", "corrida"]
    },
]
```

GET: Retorna uma lista de episódios baseado em um parâmetro enviado pelo cliente do nome do podcast
- Filtrar episódios por nome do podcast
