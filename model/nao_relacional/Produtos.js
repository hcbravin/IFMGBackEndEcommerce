// models/nao_relacional/Produto.js
const mongoose = require('../../config/db_mongodb');

const ProdutoSchema = new mongoose.Schema(
{
  nome: {
    type: String,
    required: true,
    trim: true
  },
  preco: {
    type: Number,
    required: true,
    min: 0
  },
  estoque: {
    type: Number,
    required: true,
    min: 0
  },
  detalhes: {
    type: mongoose.Schema.Types.Mixed
  }
},
{
  collection: 'produto',
  timestamps: {
    createdAt: 'criado_em',
    updatedAt: 'atualizado_em'
  }
}
);

// cria o modelo
const Produto = mongoose.model('Produto', ProdutoSchema);

module.exports = Produto;
