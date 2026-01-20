module.exports = (sequelize, DataTypes) => {
  const PaymentAttempt = sequelize.define('PaymentAttempt', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    donation_id: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'donations',
        key: 'id'
      }
    },
    attempt_number: {
      type: DataTypes.INTEGER,
      defaultValue: 1
    },
    gateway_response: {
      type: DataTypes.JSONB,
      defaultValue: {}
    },
    status: {
      type: DataTypes.ENUM('pending', 'success', 'failed'),
      defaultValue: 'pending'
    },
    error_message: {
      type: DataTypes.TEXT
    }
  }, {
    tableName: 'payment_attempts',
    timestamps: true,
    createdAt: 'attempted_at',
    updatedAt: false
  });

  return PaymentAttempt;
};