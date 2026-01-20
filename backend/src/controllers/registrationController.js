const { Registration, User } = require('../models');

const createRegistration = async (req, res) => {
  try {
    const { campaign_id, campaign_name, registration_data } = req.body;
    const user_id = req.user.id;

    const registration = await Registration.create({
      user_id,
      campaign_id,
      campaign_name,
      registration_data: {
        ...registration_data,
        ip_address: req.ip,
        user_agent: req.headers['user-agent']
      }
    });

    res.status(201).json({
      success: true,
      registration
    });
  } catch (error) {
    console.error('Create registration error:', error);
    res.status(500).json({ error: 'Failed to create registration' });
  }
};

const getUserRegistrations = async (req, res) => {
  try {
    const user_id = req.user.id;

    const registrations = await Registration.findAll({
      where: { user_id },
      order: [['registration_date', 'DESC']]
    });

    res.json({
      success: true,
      registrations
    });
  } catch (error) {
    console.error('Get registrations error:', error);
    res.status(500).json({ error: 'Failed to get registrations' });
  }
};

const getRegistrationById = async (req, res) => {
  try {
    const { id } = req.params;
    const user_id = req.user.id;

    const registration = await Registration.findOne({
      where: { id, user_id }
    });

    if (!registration) {
      return res.status(404).json({ error: 'Registration not found' });
    }

    res.json({
      success: true,
      registration
    });
  } catch (error) {
    console.error('Get registration error:', error);
    res.status(500).json({ error: 'Failed to get registration' });
  }
};

module.exports = { createRegistration, getUserRegistrations, getRegistrationById };