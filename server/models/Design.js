const { DataTypes } = require('sequelize');
const sequelize = require('./db');
const Designer = require('./Designer');
const Category = require('./Category');

const Design = sequelize.define('Design', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  title: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT, allowNull: false },
  preview_image: { type: DataTypes.STRING, allowNull: false },
  tags: {
    type: DataTypes.STRING,
    allowNull: false,
    get() {
      const rawValue = this.getDataValue('tags');
      return rawValue ? rawValue.split(',') : [];
    },
    set(value) {
      this.setDataValue('tags', value.join(','));
    },
  },
  downloads: { type: DataTypes.INTEGER, defaultValue: 0 },
  views: { type: DataTypes.INTEGER, defaultValue: 0 },
  likes: { type: DataTypes.INTEGER, defaultValue: 0 },
  isPremium: { type: DataTypes.BOOLEAN, defaultValue: false },
  price: { type: DataTypes.FLOAT, defaultValue: 0 },
  file_path: { type: DataTypes.STRING, allowNull: true },
  file_size: { type: DataTypes.STRING, defaultValue: '0 MB' },
  editor_data: { type: DataTypes.JSON, allowNull: true },
  created_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
});

// Associations
Design.belongsTo(Designer, { foreignKey: 'designerId', as: 'designer' });
Design.belongsTo(Category, { foreignKey: 'categoryId', as: 'category' });

module.exports = Design;