/* Configuração do Firebase para a versão hospedada no GitHub Pages.
   Como preencher: veja FIREBASE.md. Enquanto `config` estiver null, o app funciona sem conta,
   salvando só neste navegador.

   Estes valores não são segredos: identificam o projeto. Quem protege os dados são as
   regras do Firestore (firestore.rules), que só deixam cada pessoa ler e gravar os próprios dados. */
window.COMPASSO_FIREBASE = {
  /* Endereços onde o login com Google e a sincronização ficam ativos. */
  hosts: ['localhost', '127.0.0.1', 'lucasborges21.github.io'],

  /* Cole aqui o objeto firebaseConfig do console do Firebase. */
  config: {
    apiKey: 'AIzaSyCADlQy9Akb6RdnSdjdHgbhtLxx12zvzMk',
    authDomain: 'compasso-b31bc.firebaseapp.com',
    projectId: 'compasso-b31bc',
    storageBucket: 'compasso-b31bc.firebasestorage.app',
    messagingSenderId: '103216232885',
    appId: '1:103216232885:web:9d2dbfa0f8a99d2f5601fc'
  }
  /* Exemplo:
  config: {
    apiKey: 'AIza...',
    authDomain: 'compasso-xxxx.firebaseapp.com',
    projectId: 'compasso-xxxx',
    storageBucket: 'compasso-xxxx.appspot.com',
    messagingSenderId: '000000000000',
    appId: '1:000000000000:web:abcdef'
  }
  */
};
