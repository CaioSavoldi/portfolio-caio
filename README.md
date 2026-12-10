# Portfólio | Caio Savoldi

Página de perfil pessoal e portfólio desenvolvida na disciplina de Programação Web Frontend (ADS, UNIT), com HTML, CSS e JavaScript puros.

**Site no ar:** https://caiosavoldi.github.io/portfolio-caio/

## Seções

- **Sobre:** apresentação com foto, formação, interesses e objetivo de carreira.
- **Portfólio:** carrossel com projetos próprios e links para cada um.
- **Skills:** barras de progresso com o nível em cada tecnologia.
- **Contato:** mapa do Google (apenas o estado, sem endereço) e formulário com validação em JavaScript.

## Tecnologias

- HTML5 semântico
- CSS3 (variáveis, flexbox, grid, design responsivo mobile first)
- JavaScript (carrossel e validação do formulário)
- GitHub Pages para publicação

## Destaques

- Tema escuro com contraste pensado para boa legibilidade.
- Layout responsivo para celular, tablet e desktop.
- Acessibilidade: tags semânticas, textos alternativos, rótulos nos campos e atributos ARIA nas barras de skills e nas mensagens de erro.
- Formulário com validação de nome, e-mail e mensagem antes do envio.

## Como rodar localmente

```
git clone https://github.com/CaioSavoldi/portfolio-caio.git
cd portfolio-caio
```

Depois, abra o `index.html` no navegador. Não precisa instalar nada. O mapa exige conexão com a internet.

## Estrutura

```
portfolio-caio/
├── index.html
├── style.css
├── script.js
└── img/
```

## Observação

O formulário de contato envia as mensagens pelo [Formspree](https://formspree.io). Para ativar:

1. Crie uma conta no Formspree e um novo formulário.
2. Copie a URL do tipo `https://formspree.io/f/xxxxxxxx`.
3. Em `script.js`, troque `SEU_ID` pelo seu ID.
4. Confirme o e-mail de ativação que o Formspree enviar.

O plano grátis aceita até 50 envios por mês. Até configurar, o formulário mostra um aviso em vez de enviar.

## Autor

Caio Savoldi de Azevedo, estudante de Análise e Desenvolvimento de Sistemas na UNIT, com foco em desenvolvimento backend.

GitHub: [@CaioSavoldi](https://github.com/CaioSavoldi)
