// models/relacional/index.js
const sequelize = require('../../config/db_sequelize');

const Usuario = require('./Usuario');
const Pedido = require('./Pedido');
const ItemPedido = require('./ItemPedido');

// ===== RELACIONAMENTOS =====

// Usuario 1:N Pedido
Usuario.hasMany(Pedido, {
    foreignKey: 'usuario_id',
    onDelete: 'CASCADE'
});

Pedido.belongsTo(Usuario, {
    foreignKey: 'usuario_id'
});

// Pedido 1:N ItemPedido
Pedido.hasMany(ItemPedido, {
    foreignKey: 'pedido_id',
    onDelete: 'CASCADE'
});

ItemPedido.belongsTo(Pedido, {
    foreignKey: 'pedido_id'
});

// ===== SINCRONIZAÇÃO =====
async function syncDatabase() {
    try {
        await sequelize.sync();
        console.log('Tabelas sincronizadas com sucesso.');
    } catch (error) {
        console.error('Erro ao sincronizar tabelas:', error);
    }
}

// syncDatabase()

module.exports = {
    sequelize,
    Usuario,
    Pedido,
    ItemPedido
};
