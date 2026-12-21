# Compasso: como usar

## Abrir

Use o link: https://claude.ai/artifact/JbpGH82QmURWgSRgFQ2eXJ

Abra no celular e no computador com a mesma conta do Claude. Os registros ficam salvos na sua conta, numa área privada do app, e aparecem nos dois aparelhos. O indicador no canto da tela mostra "Salvo na sua conta" quando tudo foi enviado. Sem internet, o app guarda o que você registrou e envia quando a conexão voltar.

No celular, salve o link na tela inicial (no navegador, "Adicionar à tela inicial") para abrir com um toque.

Há também a versão do GitHub Pages, https://lucasborges21.github.io/compasso/, que usa login Google. Para ativá-la, siga o [FIREBASE.md](FIREBASE.md). Os dois links guardam os dados em lugares diferentes: escolha um para o dia a dia, ou leve o histórico de um para o outro pela cópia de segurança.

O arquivo `index.html` desta pasta também abre direto no navegador, mas aí os dados ficam só naquele navegador, sem sincronizar. Serve para testar mudanças.

## Registrar o primeiro estudo

1. Na tela **Hoje**, toque no círculo ao lado de um exercício, ou em **Registrar** no cartão "Próximo exercício".
2. O app sugere os minutos previstos. Corrija se estudou mais ou menos e escolha **Trajeto** ou **Casa**.
3. Toque em **Salvar**. Para corrigir, toque de novo no círculo. Para apagar, use **Desfazer registro**.

Praticou algo fora do plano? Use **Registrar prática fora da lista**. Para lançar um dia passado, navegue com as setas ‹ › ao lado da data ou abra o dia na tela Semana.

## Estudar teoria com os livros

1. Na primeira vez, abra **Plano > Trilha de teoria > Fazer o teste**. São 28 questões, e o resultado sugere as unidades que você já domina. Você confirma o que dispensar.
2. Os blocos de teoria do trajeto mostram a unidade da semana, com livro, capítulo e páginas. Toque no bloco para ver o roteiro do dia.
3. **Treinar** abre 12 questões com correção na hora. **Fazer a prova** abre 15 questões: com 14 acertos, a unidade está dominada e a próxima entra na semana seguinte.
4. No fim de cada treino, o app sugere somar os minutos ao bloco de teoria do dia. Ele nunca registra tempo sozinho.
5. Se a página da sua edição for outra, toque em **corrigir a página** na referência.
6. No domingo, a revisão mistura questões das unidades anteriores, com mais peso no que você tem errado.

O que você acerta por tipo de questão aparece em **Evolução > Teoria**.

## Fazer cópia de segurança

Em **Plano**, na seção **Seus dados**, toque em **Baixar cópia de segurança**. Guarde o arquivo `.json` no Drive ou no e-mail. Para restaurar, use **Restaurar de um arquivo**. O app confere o arquivo, mostra o que tem nele e pede confirmação. Antes de substituir, ele baixa uma cópia dos dados atuais.

Faça uma cópia por semana. Limpar os dados do navegador apaga o histórico.

## Testes

```
node tests/run-tests.js
```

Os testes cobrem os cenários de aceitação do README e o motor de teoria musical.

## Estrutura

| Arquivo | Conteúdo |
|---|---|
| `js/data.js` | Grades semanais (com e sem teclado), currículo de 48 semanas, repertório |
| `js/guides.js` | Passo a passo de cada exercício, com os textos adaptados à tonalidade da semana |
| `js/store.js` | Salvamento: banco da conta no claude.ai (por semana, ideia e versão do plano) ou localStorage |
| `js/theory.js` | Notas, escalas, acordes e perguntas de revisão com a grafia correta (Fá♯, Si♭) |
| `js/core.js` | Regras: plano por data, registros, totais, metas, exportação, resumo semanal |
| `js/app.js` | Telas e eventos |
| `css/app.css` | Visual, com tema claro e escuro automático |

O formato dos dados tem versão (`formatVersion: 1`). Versões futuras do app vão converter cópias antigas automaticamente.
