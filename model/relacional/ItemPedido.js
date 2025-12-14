// models/relacional/ItemPedido.js
const { DataTypes, Model } = require('sequelize');
const sequelize = require('../../config/db_sequelize');

class ItemPedido extends Model { }

ItemPedido.init(
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false
        },
        produto_id: {
            type: DataTypes.STRING,
            allowNull: false,
            comment: 'ID do produto no MongoDB'
        },
        quantidade: {
            type: DataTypes.INTEGER,
            allowNull: false,
            validate: {
                min: 1
            }
        },
        preco_unitario: {
            type: DataTypes.FLOAT,
            allowNull: false
        }
    },
    {
        sequelize,
        freezeTableName: true,
        tableName: 'item_pedido',
        timestamps: false
    }
);

module.exports = ItemPedido;
