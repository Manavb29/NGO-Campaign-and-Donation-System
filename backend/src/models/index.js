const { Sequelize, DataTypes } = require('sequelize');
const dotenv = require('dotenv');

dotenv.config();

// Create Sequelize instance
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './database.sqlite', // Creates a file instead of database
  logging: console.log
});

// Import models
const User = require('./User')(sequelize, DataTypes);
const Registration = require('./Registration')(sequelize, DataTypes);
const Donation = require('./Donation')(sequelize, DataTypes);
const PaymentAttempt = require('./PaymentAttempt')(sequelize, DataTypes);

// Define relationships
User.hasMany(Registration, { foreignKey: 'user_id', onDelete: 'CASCADE' });
Registration.belongsTo(User, { foreignKey: 'user_id' });

User.hasMany(Donation, { foreignKey: 'user_id', onDelete: 'CASCADE' });
Donation.belongsTo(User, { foreignKey: 'user_id' });

Registration.hasMany(Donation, { foreignKey: 'registration_id', onDelete: 'SET NULL' });
Donation.belongsTo(Registration, { foreignKey: 'registration_id' });

Donation.hasMany(PaymentAttempt, { foreignKey: 'donation_id', onDelete: 'CASCADE' });
PaymentAttempt.belongsTo(Donation, { foreignKey: 'donation_id' });

// Export
module.exports = {
  sequelize,
  Sequelize,
  User,
  Registration,
  Donation,
  PaymentAttempt
};