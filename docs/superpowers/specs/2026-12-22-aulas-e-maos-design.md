# Aulas completas e mãos animadas

## Intenção

O aluno quer concentrar o estudo no app: ler a aula no celular (no trajeto, por exemplo) e depois aprofundar no livro. Os resumos atuais são curtos demais.

Nos exercícios mecânicos (digitação, alternância de dedos, escalas, acordes, cinco dedos, notas da flauta), ele quer ver o movimento das mãos, "como um vídeo de alguém tocando". Isso vale para o plano inteiro: violão, baixo, teclado e flauta.

## Objetivos

1. **Aulas.** Cada uma das 59 unidades da trilha ganha uma aula de 450 a 900 palavras, com estes elementos:
   - de 3 a 6 seções com título;
   - figuras desenhadas pelo app entre os parágrafos;
   - "O essencial" no fim;
   - exemplo no instrumento;
   - referências do livro;
   - botão de treino.
2. **Figuras geradas pelo app, sem imagens de livros.** Os tipos são:
   - pauta (notas, intervalos, acordes, com rótulos);
   - figuras rítmicas e pausas, incluindo a árvore de valores;
   - compasso com tempos fortes e fracos;
   - braço de violão ou baixo com pontos;
   - teclado;
   - tabela.
3. **Mãos animadas nos demonstrativos.**
   - Violão e baixo: a mão esquerda mostra os quatro dedos numerados sobre o braço. O dedo que toca desce na casa, e ao mudar de quadro os dedos se deslocam da posição anterior para a nova.
   - Violão e baixo: a mão direita aparece onde a técnica é dela: alternância i-m no baixo e dedilhado p-i-m-a no violão.
   - Teclado: cinco dedos sobre as teclas, e o dedo que toca afunda a tecla.
   - Flauta: os dedos das duas mãos sobre as chaves. Os que fecham descem e os que abrem sobem, com movimento na troca de nota.

## Fora do escopo

- Vídeo real ou gerado de uma pessoa.
- Vídeos do YouTube.
- Gravação de vídeos pelo aluno.

## Restrições

- Texto original, de teoria de domínio comum. Nada copiado dos livros.
- Nada de canto. Nada de citar músicas como referência.
- Cifras no padrão Chediak.
- Respeitar `prefers-reduced-motion`: sem movimento, só a posição final.
- Sem dependências novas. Funciona offline, no celular, no GitHub Pages e no artifact.

## Abordagens consideradas

- **Imagens (PNG ou SVG) feitas à mão para cada aula:** pesadas, difíceis de revisar e sujeitas a erro teórico. Descartada.
- **Figuras como dados (especificação JSON) desenhadas por código:** leves, testáveis (as notas são conferidas pela teoria do app) e com o mesmo visual dos demonstrativos. Escolhida.
- **Mão como imagem animada pronta (GIF ou vídeo):** não cobre os exercícios gerados por tonalidade. Descartada.
- **Mão desenhada em SVG a partir dos dados de cada quadro (corda, casa, dedo):** serve para qualquer exercício e qualquer tom. Escolhida.

## Decisões

- **Arquivos.**
  - As aulas ficam em `js/lessons.js`, gerado a partir de JSON por um script. Elas substituem `js/summaries.js`.
  - A rota passa a ser `#aula-<id>`, e `#resumo-<id>` redireciona para ela.
  - O texto dos links muda de "Resumo" para "Aula".
- **Especificação das figuras:** ver `docs/superpowers/specs/aulas-figuras.md`.
- **Mão esquerda.**
  - Os pontos do braço ganham o campo `finger` (de 1 a 4).
  - As formas de tétrades ganham uma digitação fixa por forma. Escalas e trechos usam um dedo por casa a partir da posição.
- **Movimento.** O SVG é redesenhado a cada quadro. Por isso o movimento usa animação CSS que parte da posição do quadro anterior, passada em variáveis CSS (`--dx`), até a posição atual.
- **Mão direita.** Os quadros ganham o campo `pluck: {finger: 'i'|'m'|'a'|'p', string}`.
- **Teclado.** As teclas ganham o campo `finger` (de 1 a 5) e `hand` ('L' ou 'R').
- **Flauta.** O desenho mostra a mão esquerda (polegar e dedos 1, 2 e 3) e a mão direita (dedos 1, 2, 3 e o mindinho na chave de Ré♯).
