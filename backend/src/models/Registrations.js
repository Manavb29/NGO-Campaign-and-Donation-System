module.exports = (sequelize, DataTypes) => {
  const Registration = sequelize.define('Registration', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    user_id: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id'
      }
    },
    campaign_id: {
      type: DataTypes.STRING,
      allowNull: false
    },
    campaign_name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    registration_data: {
      type: DataTypes.JSONB,
      allowNull: false,
      defaultValue: {}
    }
  }, {
    tableName: 'registrations',
    timestamps: true,
    createdAt: 'registration_date',
    updatedAt: false
  });

  return Registration;
};