# Ativar a conta Google (Firebase)

Leva uns 10 minutos e é feito uma vez só. Depois disso, o link do GitHub Pages pede para você entrar com o Google e passa a guardar o histórico na sua conta, igual no celular e no computador.

O plano gratuito do Firebase (Spark) sobra para este uso: o limite diário é de dezenas de milhares de leituras e gravações, e o app faz algumas dezenas por dia.

## 1. Criar o projeto

1. Acesse https://console.firebase.google.com e entre com a sua conta Google.
2. Clique em **Criar um projeto** (ou "Adicionar projeto"). Nome: `compasso`.
3. O Google Analytics não é necessário: pode desativar. Clique em **Criar projeto**.

## 2. Ativar o login com Google

1. No menu da esquerda, abra **Criação > Authentication** e clique em **Vamos começar**.
2. Na aba **Método de login**, escolha **Google**, ative a chave, escolha o seu e-mail como e-mail de suporte e clique em **Salvar**.

## 3. Criar o banco de dados

1. No menu, abra **Criação > Firestore Database** e clique em **Criar banco de dados**.
2. Local: `southamerica-east1 (São Paulo)`. Ele não pode ser mudado depois.
3. Escolha **Iniciar no modo de produção** e conclua.
4. Abra a aba **Regras**, apague o conteúdo e cole o do arquivo [firestore.rules](firestore.rules) deste repositório. Clique em **Publicar**.

As regras fazem cada pessoa ler e gravar apenas os próprios dados.

## 4. Autorizar o endereço do app

1. Em **Authentication > Configurações > Domínios autorizados**, clique em **Adicionar domínio**.
2. Adicione `lucasborges21.github.io`.

Sem esse passo, o login mostra o erro "unauthorized-domain".

## 5. Registrar o app web e copiar a configuração

1. Clique na engrenagem ao lado de **Visão geral do projeto** > **Configurações do projeto**.
2. Em **Seus apps**, clique no ícone **</>** (Web). Apelido: `compasso-web`. Não marque o Firebase Hosting. Clique em **Registrar app**.
3. Aparece um trecho de código com `const firebaseConfig = { ... }`. Copie só o objeto entre chaves.

## 6. Colar a configuração no app

Abra [js/firebase-config.js](js/firebase-config.js) e troque `config: null` pelo objeto copiado, assim:

```js
config: {
  apiKey: 'AIza...',
  authDomain: 'compasso-xxxx.firebaseapp.com',
  projectId: 'compasso-xxxx',
  storageBucket: 'compasso-xxxx.firebasestorage.app',
  messagingSenderId: '000000000000',
  appId: '1:000000000000:web:abcdef'
}
```

Depois faça commit e push, ou me mande o objeto que eu faço isso. Esses valores não são senhas: identificam o projeto e podem ficar no repositório público. Quem protege os dados são as regras do passo 3.

## 7. Usar

Abra https://lucasborges21.github.io/compasso/, toque em **Entrar com Google** e escolha a sua conta. Faça o mesmo no celular.

- Se você registrou algo antes de entrar, o app oferece enviar esses registros para a conta.
- Sem internet, o app abre com a última cópia e envia o que você registrar quando a conexão voltar.
- O indicador no canto mostra "Salvo na sua conta" quando tudo foi enviado.

## Se algo der errado

| O que aparece | O que fazer |
|---|---|
| "Este endereço não está autorizado no Firebase" | Refaça o passo 4 |
| A janela do Google não abre | Permita pop-ups para o site; o app também tenta trocar de página para fazer o login |
| "Falha ao salvar (revoked)" | Confira se as regras do passo 3 foram publicadas |
| O indicador fica em "Só neste aparelho" | A configuração do passo 6 não foi encontrada: confira o arquivo e se o endereço está em `hosts` |

## E o link do claude.ai?

Ele continua funcionando, com o banco do próprio Claude. São dois lugares diferentes. Para levar o histórico de um para o outro, use **Plano > Seus dados > Baixar cópia de segurança** num e **Restaurar de um arquivo** no outro.
