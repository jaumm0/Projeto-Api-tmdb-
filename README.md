# 🎬 Projeto API TMDB - Movie Discovery

Uma aplicação web moderna para descobrir e explorar filmes usando a API TMDB (The Movie Database). Construída com React, Vite e Tailwind CSS.

## ✨ Sobre o Projeto

Este projeto é uma plataforma de descoberta de filmes que consome dados da API TMDB em tempo real. Os usuários podem buscar filmes, visualizar detalhes, ver pôsteres e explorar um catálogo dinâmico de produções cinematográficas.

## 🎯 Funcionalidades

- 🔍 **Busca de Filmes** - Pesquise filmes por título
- 📊 **Grade Responsiva** - Exibição de filmes em grid adaptável
- 🖼️ **Posters Dinâmicos** - Carregamento de imagens dos filmes
- 🌐 **Idioma Português** - Interface em português brasileiro
- ⚡ **Performance Otimizada** - Compilação rápida com Vite
- 🎨 **Design Moderno** - Tailwind CSS para estilo responsivo
- 📱 **Responsivo** - Funciona em desktop, tablet e mobile

## 🛠️ Tecnologias Utilizadas

### Frontend
- **React 19.2.0** - Biblioteca para interfaces de usuário
- **Vite 7.2.4** - Build tool e dev server
- **Tailwind CSS 4.1.18** - Framework de CSS utilitário
- **Axios 1.13.2** - Cliente HTTP para requisições
- **React Router 7.11.0** - Roteamento na aplicação
- **GSAP 3.14.2** - Animações avançadas
- **ESLint 9.39.1** - Linting e qualidade de código

### APIs
- **The Movie Database (TMDB) API** - Dados de filmes em tempo real

## 📁 Estrutura do Projeto

```
Project-Film-API/
├── src/
│   ├── components/
│   │   ├── SearchNavBar.jsx      # Barra de navegação com busca
│   │   ├── InfoWeb.jsx           # Seção de informações
│   │   ├── MovieList.jsx         # Grid de filmes
│   │   ├── MovieCard.jsx         # Card individual do filme
│   │   └── ScrollReveal.jsx      # Efeitos de scroll
│   ├── App.jsx                    # Componente principal
│   ├── App.css                    # Estilos globais
│   ├── main.jsx                   # Ponto de entrada
│   └── index.css                  # Estilos CSS base
├── public/                        # Arquivos estáticos
├── package.json                   # Dependências e scripts
├── vite.config.js                # Configuração do Vite
├── eslint.config.js              # Configuração ESLint
└── README.md                      # Este arquivo
```

## 🚀 Como Começar

### Pré-requisitos
- Node.js 16.0.0 ou superior
- npm 7.0.0 ou superior (ou yarn)
- Git

### Instalação

1. **Clone o repositório**
   ```bash
   git clone https://github.com/jaumm0/Projeto-Api-tmdb-.git
   cd Project-Film-API
   ```

2. **Instale as dependências**
   ```bash
   npm install
   ```

3. **Configure a API Key (Opcional)**
   - Crie uma conta em [TMDB](https://www.themoviedb.org/)
   - Gere sua API key
   - Atualize a key no arquivo `src/components/MovieList.jsx`

### Desenvolvimento

Para iniciar o servidor de desenvolvimento:
```bash
npm run dev
```

A aplicação estará disponível em `http://localhost:5173`

### Build para Produção

Para criar uma build otimizada:
```bash
npm run build
```

Para visualizar a build em produção localmente:
```bash
npm run preview
```

## 📋 Scripts Disponíveis

| Script | Descrição |
|--------|-----------|
| `npm run dev` | Inicia o servidor de desenvolvimento com HMR |
| `npm run build` | Cria uma build otimizada para produção |
| `npm run lint` | Executa verificações ESLint no código |
| `npm run preview` | Visualiza a build de produção localmente |

## 🔧 Configuração

### Variáveis de Ambiente

Se necessário, crie um arquivo `.env` na raiz do projeto:

```env
VITE_TMDB_API_KEY=sua_chave_aqui
VITE_TMDB_BASE_URL=https://api.themoviedb.org/3
```

### Tailwind CSS

A configuração do Tailwind CSS está pronta para uso. Para personalizar, edite o `tailwind.config.js`.

## 📚 Componentes Principais

### SearchNavBar
Barra de navegação com funcionalidade de busca de filmes.

### MovieList
Componente que exibe uma grade responsiva de filmes consumindo dados da API TMDB.

### MovieCard
Card individual que exibe o pôster, título e informações do filme.

### InfoWeb
Seção de informações e apresentação da aplicação.

### ScrollReveal
Componente para efeitos de reveal ao fazer scroll na página.

## 🌍 API Usada

**The Movie Database (TMDB) API**
- Endpoint: `https://api.themoviedb.org/3/discover/movie`
- Método: GET
- Documentação: [TMDB API Docs](https://developer.themoviedb.org/reference/discover-movie)

## 🎨 Design e Responsividade

A aplicação usa Tailwind CSS com grid responsivo:
- **Desktop (lg)**: 5 colunas
- **Tablet (md)**: 4 colunas
- **Mobile (sm)**: 2 colunas

## 🐛 Correções Conhecidas

- ✅ Inicialização correta de useState em MovieList
- ✅ Sintaxe corrigida no map de filmes

## 📝 Melhorias Futuras

- [ ] Autenticação de usuários
- [ ] Favoritar filmes
- [ ] Avaliações e comentários
- [ ] Filtros avançados (gênero, ano, classificação)
- [ ] Integração com TypeScript
- [ ] Testes unitários e E2E
- [ ] Modo escuro
- [ ] Paginação infinita

## 🤝 Contribuindo

Contribuições são bem-vindas! Para contribuir:

1. Faça um Fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 👨‍💻 Autor

Desenvolvido por [jaumm0](https://github.com/jaumm0)

## 📞 Suporte

Para suporte, abra uma issue no repositório ou entre em contato através do GitHub.

---

**Desenvolvido com ❤️ usando React e Vite**
