const { DataTypes } = require('sequelize');
const sequelize = require('./db');
const Design = require('./Design');

const EditorData = sequelize.define('EditorData', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  designId: {
    type: DataTypes.UUID,
    allowNull: true,
    references: { model: 'Designs', key: 'id' }
  },
  userId: { type: DataTypes.UUID, allowNull: false },
  title: { type: DataTypes.STRING, allowNull: false },
  canvas_data: { type: DataTypes.JSONB, allowNull: false },
  preview_image: { type: DataTypes.STRING, allowNull: false },
  canvas_width: { type: DataTypes.INTEGER, allowNull: false },
  canvas_height: { type: DataTypes.INTEGER, allowNull: false },
  created_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  updated_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
});

EditorData.belongsTo(Design, { foreignKey: 'designId' });

module.exports = EditorData;