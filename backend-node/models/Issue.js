const { Sequelize, DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Issue = sequelize.define('Issue', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  user_id: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  authority_id: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  status: {
    type: DataTypes.INTEGER,
    defaultValue: 0, // 0: open, 1: in progress, 2: resolved, 3: closed
  },
  location: {
    type: DataTypes.STRING,
    allowNull: false, // Format: "latitude,longitude"
  },
  radius: {
    type: DataTypes.INTEGER,
    defaultValue: 500,
    allowNull: false,
  },
  priority: {
    type: DataTypes.INTEGER,
    defaultValue: 1, // 1: low, 2: medium, 3: high, 4: urgent
  },
  category: {
    type: DataTypes.STRING,
    allowNull: false,
  },
}, {
  tableName: 'issues',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
});

module.exports = Issue;
