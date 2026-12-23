# Figuras das aulas: especificação

Cada figura é um objeto JSON dentro de uma seção da aula (`"figure": {...}`). O app desenha a figura a partir desses dados. Toda figura tem `caption`, uma legenda curta que diz o que olhar.

## Notas

Notas são escritas em notação científica, com a letra em inglês, o acidente e a oitava: `"C4"` (Dó central), `"F#3"`, `"Bb2"`, `"C##4"`, `"Ebb5"`. Em C4, a oitava vai de C4 a B4.

## Tipos

### staff (pauta)

```json
{ "type": "staff", "clef": "sol", "notes": ["C4", "E4", "G4"], "chord": false, "labels": ["Dó", "Mi", "Sol"], "caption": "..." }
```

- `clef`: `"sol"` ou `"fa"`.
- `notes`: de 1 a 8 notas, desenhadas em sequência.
- `chord`: `true` empilha as notas num acorde.
- `labels`: opcional, um rótulo por nota (ou um único rótulo quando `chord` é true). Cada rótulo tem até 6 caracteres, por exemplo "3ªM", "Dó", "T", "5J".
- Para a clave de Sol, use notas entre A3 e C6. Para a clave de Fá, entre C2 e E4.

### rhythm (figuras rítmicas)

```json
{ "type": "rhythm", "meter": "4/4", "items": ["seminima", "colcheia", "colcheia", "minima"], "labels": ["1", "2", "e", "3"], "caption": "..." }
```

- `items`: figuras e pausas em sequência. Os nomes válidos são `semibreve`, `minima`, `seminima`, `colcheia`, `semicolcheia`, as pausas `p-semibreve`, `p-minima`, `p-seminima`, `p-colcheia` e `p-semicolcheia`, e a barra de compasso `"|"`.
- Acrescente `"."` ao fim do nome para a figura pontuada (`"seminima."`).
- `meter` é opcional. Quando presente, cada compasso entre barras precisa somar exatamente o compasso indicado. O app confere.
- `labels` é opcional e tem um rótulo por item que não seja barra, por exemplo a contagem.

### values (árvore de valores)

```json
{ "type": "values", "levels": 5, "caption": "..." }
```

Mostra 1 semibreve = 2 mínimas = 4 semínimas = 8 colcheias = 16 semicolcheias. `levels` vai de 2 a 5 e indica quantas linhas aparecem. Acrescente `"rests": true` para mostrar as pausas ao lado.

### meter (compasso e acentuação)

```json
{ "type": "meter", "meter": "6/8", "beats": ["forte", "fraco", "fraco", "meio-forte", "fraco", "fraco"], "group": [3, 3], "caption": "..." }
```

- Desenha os tempos ou pulsos como blocos.
- A intensidade de cada bloco vem de `beats`, com os valores `"forte"`, `"meio-forte"` e `"fraco"`.
- `group` é opcional e agrupa os blocos visualmente.

### fretboard (braço)

```json
{ "type": "fretboard", "inst": "violao", "dots": [{ "string": 5, "fret": 3, "label": "C" }], "caption": "..." }
```

- `inst`: `"violao"` (cordas 1 a 6: Mi Si Sol Ré Lá Mi) ou `"baixo"` (cordas 1 a 4: Sol Ré Lá Mi).
- `fret`: 0 é a corda solta. Use casas de 0 a 15.
- `label`: até 3 caracteres (nome da nota, grau, número do dedo).

### keyboard (teclado)

```json
{ "type": "keyboard", "notes": ["C4", "E4", "G4"], "labels": ["1", "3", "5"], "caption": "..." }
```

Desenha as teclas acesas, com rótulos opcionais.

### table (tabela)

```json
{ "type": "table", "head": ["Grau", "Acorde", "Função"], "rows": [["I", "C7M", "Tônica"]], "caption": "..." }
```

- Até 5 colunas e 12 linhas.
- Cada célula tem texto curto.
