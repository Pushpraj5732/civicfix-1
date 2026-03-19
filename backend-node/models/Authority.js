const { Sequelize, DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Authority = sequelize.define('Authority', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  district: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  contact_email: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  contact_phone: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  category: {
    type: DataTypes.STRING,
    allowNull: false, // e.g., "Water", "Roads", "Electricity"
  },
  user_id: {
    type: DataTypes.UUID,
    allowNull: false,
  }
}, {
  tableName: 'authorities',
  timestamps: false,
});

module.exports = Authority;
