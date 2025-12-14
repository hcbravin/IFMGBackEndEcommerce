// models/relacional/Pedido.js
const { DataTypes, Model } = require('sequelize');
const sequelize = require('../../config/db_sequelize');

class Pedido extends Model { }

Pedido.init(
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false
        },
        status: {
            type: DataTypes.STRING,
            allowNull: false,
            defaultValue: 'CRIADO'
        }
    },
    {
        sequelize,
        freezeTableName: true,
        tableName: 'pedido',
        timestamps: true,
        createdAt: 'criado_em',
        updatedAt: 'atualizado_em'
    }
);

module.exports = Pedido;
