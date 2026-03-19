const { Sequelize, DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Media = sequelize.define('Media', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  issue_id: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  path: {
    type: DataTypes.STRING(500),
    allowNull: false,
  },
  blob_name: {
    type: DataTypes.STRING(500),
    allowNull: true,
  },
  filename: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  file_size: {
    type: DataTypes.BIGINT,
    allowNull: true,
  },
  file_type: {
    type: DataTypes.STRING(50),
    allowNull: true,
  },
  storage_type: {
    type: DataTypes.STRING(20),
    defaultValue: "azure_blob",
  },
}, {
  tableName: 'media',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: false,
});

module.exports = Media;
