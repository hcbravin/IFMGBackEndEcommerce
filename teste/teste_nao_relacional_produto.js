const Produto = require('../model/nao_relacional/Produtos');

async function teste() {
  await Produto.create({
    nome: 'Notebook Gamer',
    preco: 4500,
    estoque: 5,
    detalhes: {
      processador: 'Ryzen 7',
      memoria: '16GB',
      armazenamento: '512GB SSD'
    }
  });

  console.log('Produto criado');
}

teste();
