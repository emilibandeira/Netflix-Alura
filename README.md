# Netflix-Alura

Projeto educacional desenvolvido durante a Imersão Front-end da Alura, inspirado em interfaces de serviços de streaming. É um protótipo de estudo, sem afiliação ou representação oficial da Netflix ou da Alura.

## O que demonstra

- Seleção de perfil e apresentação do perfil escolhido no catálogo.
- Navegação por âncoras entre as categorias e rolagem horizontal dos cartões.
- Alternância entre temas claro e escuro na tela de seleção.
- Cartões com ações demonstrativas: abrir trailer no YouTube, salvar em **Minha lista**, marcar como gostei e consultar um aviso sobre o conteúdo.
- Persistência local do perfil, do tema, da lista e das marcações de gostei pelo `localStorage` do navegador.

O catálogo usa dados e cartazes de demonstração. Não há conta de usuário, backend, serviço próprio de vídeo nem reprodução hospedada pelo projeto. Os trailers, fontes, ícones e algumas imagens dependem de serviços externos e de conexão com a internet.

## Como executar

Os módulos JavaScript do catálogo precisam ser servidos por HTTP. Na pasta do projeto, execute:

```bash
python3 -m http.server 8000
```

Depois, abra `http://localhost:8000` no navegador e selecione um perfil. Não abra os arquivos diretamente com `file://`, pois o navegador pode bloquear os módulos JavaScript.

## Tecnologias

HTML, CSS e JavaScript nativo (módulos ES), sem etapa de compilação ou dependências de aplicação.
