const { DataTypes } = require('sequelize');
const sequelize = require('./db');

const Designer = sequelize.define('Designer', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  name: { type: DataTypes.STRING, allowNull: false },
  username: { type: DataTypes.STRING, allowNull: false },
  avatar: { type: DataTypes.STRING, allowNull: false }
});

module.exports = Designer;