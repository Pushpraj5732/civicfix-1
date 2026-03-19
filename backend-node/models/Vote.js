const { Sequelize, DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Vote = sequelize.define('Vote', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  user_id: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  issue_id: {
    type: DataTypes.UUID,
    allowNull: false,
  },
}, {
  tableName: 'votes',
  timestamps: false, // Add them if you want
});

module.exports = Vote;
