const { Sequelize, DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Award = sequelize.define('Award', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  is_citizen: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
  },
  winner_id: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
}, {
  tableName: 'awards',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: false,
});

module.exports = Award;
