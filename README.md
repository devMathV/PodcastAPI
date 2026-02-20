# 🎙️ Podcast Organizer API

O Podcast Organizer é uma API que organiza episódios de podcasts em vídeo por categorias temáticas, proporcionando uma experiência similar a serviços de streaming. Através de uma estrutura de dados enriquecida, a solução permite que os usuários descubram e acessem conteúdos de forma intuitiva e personalizada, tornando a navegação por podcasts mais dinâmica e organizada.

## 🚀 Tecnologias
- **Node.js** - Ambiente de execução JavaScript server-side
- **[TypeScript](https://www.npmjs.com/package/typescript)** - Superset tipado que adiciona tipagem estática ao JavaScript
- **HTTP Module** - Módulo nativo do Node.js para criação do servidor HTTP

## ⚙️ Features

### Listagem Organizada por Categorias
A API disponibiliza um endpoint que retorna todos os episódios de podcasts estruturados em categorias temáticas como saúde, mentalidade, esporte e humor. Cada episódio é entregue com metadados completos incluindo thumbnail, link para o conteúdo e array de categorias, facilitando a descoberta de novos conteúdos relacionados.

### Filtro por Nome do Podcast
Através de um parâmetro de consulta, é possível filtrar os episódios por um podcast específico, permitindo que os usuários acessem rapidamente todo o conteúdo de seu programa favorito. Esta funcionalidade retorna uma lista curada apenas com os episódios do podcast desejado, otimizando a experiência de busca.

## 🔧 Instalação

```bash
# Clone o repositório
git clone https://github.com/devMathV/PodcastAPI

# Instale as dependências (Essencial)
npm run install
```

## 📦 Scripts Disponíveis

- **`start:dev`** - Inicia o servidor em modo desenvolvimento utilizando as variáveis de ambiente do arquivo .env
- **`start:watch`** - Inicia o servidor com hot-reload, reiniciando automaticamente a cada alteração no código
- **`install`** - Instala todas as dependências necessárias para o funcionamento do projeto