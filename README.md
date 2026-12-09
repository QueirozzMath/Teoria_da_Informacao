# Teoria da Informação — Laboratório Visual

Site didático em português, com 16 aulas, experimentos no navegador, deduções e exercícios resolvidos. A abertura explora a curva de surpresa da referência enviada; as aulas cobrem entropia, informação mútua, KL, códigos, AEP, memória, canais, quantização e compressão preditiva.

## Site

[Abrir o Laboratório Visual](https://teoria-informacao-laboratorio.telus-digita-3218.chatgpt.site)

## Executar

Requer Node.js 18 ou superior. Sem dependências externas.

```sh
node build.cjs
python3 -m http.server 8000 --directory dist
```

Abra http://localhost:8000. Para verificar as identidades matemáticas: `node --test tests/*.test.cjs`.

## Estrutura

- `site/`: páginas, estilo e simulações. Todos os gráficos são calculados localmente; não são imagens de gráficos.
- `build.cjs`: copia a versão estática para `dist/`.
- `tests/`: verificações matemáticas e integridade dos links.
- A publicação principal é feita pelo Sites; `dist/` também pode ser servido por qualquer hospedagem estática.

## Uso pedagógico

O guia de docentes está em `site/docentes.html`. O modo apresentação amplia a área útil e oculta a navegação. Use impressão do navegador para produzir um roteiro de leitura. O progresso é local ao navegador, opcional e independente das simulações. Não há contas, telemetria ou chaves de API.

## Origem e atribuição

Base: seção de teoria da informação de **Explicações Visuais — Cópia**, derivada do projeto **Explicações Visuais**, de **Renato Vicente**, versão `354d362f0661f4d09b5b49ee1a7d73d68501cb88` de 09/12/2026. Apenas essa área foi selecionada. A licença recebida com a base é preservada em `LICENSE` (CC BY-NC-ND 4.0); atribuições existentes nas aulas foram mantidas. Conteúdo adicional, interface e experimentos foram preparados para Matheus Ramos de Oliveira Queiroz, a partir das notas fornecidas e das referências indicadas no site. Não há afiliação com os autores das referências.

## Referências adicionais

- Shannon (1948), *A Mathematical Theory of Communication*: https://people.math.harvard.edu/~ctm/home/text/others/shannon/entropy/entropy.pdf
- MacKay (2003), *Information Theory, Inference, and Learning Algorithms*: https://www.inference.org.uk/itila/book.html
- Delétang et al. (2024), *Language Modeling Is Compression*: https://arxiv.org/abs/2309.10668

## Limites dos modelos

Custo ideal em bits não é tamanho de arquivo. Fontes, probabilidades e restrições de cada simulação são explicitadas junto aos controles. Experimentos aleatórios usam uma semente fixa reproduzível; amostras finitas não demonstram teoremas assintóticos. Não são usados serviços externos para os cálculos.
