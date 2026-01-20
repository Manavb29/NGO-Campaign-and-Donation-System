const { Donation, PaymentAttempt, Registration } = require('../models');

const createDonation = async (req, res) => {
  try {
    const { registration_id, amount, currency, payment_gateway, metadata } = req.body;
    const user_id = req.user.id;

    // Validate registration belongs to user if provided
    if (registration_id) {
      const registration = await Registration.findOne({
        where: { id: registration_id, user_id }
      });
      
      if (!registration) {
        return res.status(404).json({ error: 'Registration not found' });
      }
    }

    const donation = await Donation.create({
      user_id,
      registration_id: registration_id || null,
      amount,
      currency,
      payment_gateway,
      gateway_transaction_id: `temp_${Date.now()}`,
      status: 'pending',
      metadata: {
        ...metadata,
        ip_address: req.ip,
        user_agent: req.headers['user-agent']
      }
    });

    // Create initial payment attempt
    await PaymentAttempt.create({
      donation_id: donation.id,
      gateway_response: {},
      status: 'pending'
    });

    res.status(201).json({
      success: true,
      donation
    });
  } catch (error) {
    console.error('Create donation error:', error);
    res.status(500).json({ error: 'Failed to create donation' });
  }
};

const getUserDonations = async (req, res) => {
  try {
    const user_id = req.user.id;

    const donations = await Donation.findAll({
      where: { user_id },
      include: [{
        model: Registration,
        attributes: ['campaign_name']
      }],
      order: [['created_at', 'DESC']]
    });

    res.json({
      success: true,
      donations
    });
  } catch (error) {
    console.error('Get donations error:', error);
    res.status(500).json({ error: 'Failed to get donations' });
  }
};

const getDonationStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const user_id = req.user.id;

    const donation = await Donation.findOne({
      where: { id, user_id },
      include: [{
        model: PaymentAttempt,
        order: [['attempted_at', 'DESC']],
        limit: 5
      }]
    });

    if (!donation) {
      return res.status(404).json({ error: 'Donation not found' });
    }

    res.json({
      success: true,
      donation
    });
  } catch (error) {
    console.error('Get donation status error:', error);
    res.status(500).json({ error: 'Failed to get donation status' });
  }
};

const updateDonationStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, gateway_transaction_id, metadata } = req.body;

    const donation = await Donation.findByPk(id);
    if (!donation) {
      return res.status(404).json({ error: 'Donation not found' });
    }

    // Update donation
    await donation.update({
      status,
      gateway_transaction_id,
      metadata: { ...donation.metadata, ...metadata }
    });

    // Create payment attempt record
    await PaymentAttempt.create({
      donation_id: donation.id,
      gateway_response: metadata || {},
      status,
      attempt_number: await PaymentAttempt.count({ where: { donation_id: donation.id } }) + 1
    });

    res.json({
      success: true,
      donation
    });
  } catch (error) {
    console.error('Update donation status error:', error);
    res.status(500).json({ error: 'Failed to update donation status' });
  }
};

module.exports = {
  createDonation,
  getUserDonations,
  getDonationStatus,
  updateDonationStatus
};