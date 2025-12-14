const { Sequelize } = require('sequelize')

const sequelize = new Sequelize(
    'ecommerce', // Database
    'ifmg', // User
    'ifmg', // Pass
    {
        host: 'localhost',
        dialect: 'mysql'
    }
)

sequelize.authenticate().then(() => {
    console.log('Conexão com o banco de dados estabelecida com sucesso');
}).catch((error) => {
    console.error('Erro ao conectar ao servidor mysql: ', error)
});

module.exports = sequelize;