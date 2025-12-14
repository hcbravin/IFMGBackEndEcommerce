const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/ecommerce')
.then(() => {
    console.log('Conexão com o MongoDB estabelecida com sucesso!');
}).catch((error) => {
    console.error('Conexão com o MongoDB não pode ser estabelecida! Erro: ', error);
});

module.exports = mongoose;