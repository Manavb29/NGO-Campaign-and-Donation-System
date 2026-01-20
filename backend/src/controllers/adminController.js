const { User, Registration, Donation, sequelize } = require('../models');

const getMetrics = async (req, res) => {
  try {
    // Get counts using Sequelize
    const totalRegistrations = await Registration.count();
    const totalDonations = await Donation.count();
    
    const totalAmount = await Donation.sum('amount', {
      where: { status: 'success' }
    });
    
    const donationsByStatus = await Donation.findAll({
      attributes: [
        'status',
        [sequelize.fn('COUNT', sequelize.col('id')), 'count']
      ],
      group: ['status']
    });

    // Recent activity
    const recentDonations = await Donation.findAll({
      limit: 10,
      order: [['created_at', 'DESC']],
      include: [{
        model: User,
        attributes: ['full_name', 'email']
      }]
    });

    const recentRegistrations = await Registration.findAll({
      limit: 10,
      order: [['registration_date', 'DESC']],
      include: [{
        model: User,
        attributes: ['full_name', 'email']
      }]
    });

    // Calculate success rate
    const successCount = donationsByStatus.find(d => d.status === 'success')?.count || 0;
    const successRate = totalDonations > 0 ? (successCount / totalDonations) * 100 : 0;

    res.json({
      success: true,
      metrics: {
        totalRegistrations,
        totalDonations,
        totalAmount: totalAmount || 0,
        successRate: successRate.toFixed(2),
        donationsByStatus,
        recentActivity: [
          ...recentDonations.map(d => ({
            type: 'donation',
            user: d.User?.full_name || 'Anonymous',
            amount: d.amount,
            status: d.status,
            time: d.created_at
          })),
          ...recentRegistrations.map(r => ({
            type: 'registration',
            user: r.User?.full_name || 'Anonymous',
            campaign: r.campaign_name,
            time: r.registration_date
          }))
        ].sort((a, b) => new Date(b.time) - new Date(a.time)).slice(0, 10)
      }
    });
  } catch (error) {
    console.error('Get metrics error:', error);
    res.status(500).json({ error: 'Failed to get metrics' });
  }
};

const getAllRegistrations = async (req, res) => {
  try {
    const { page = 1, limit = 20, search = '', dateFrom, dateTo, campaign } = req.query;
    const offset = (page - 1) * limit;

    const where = {};
    
    // Apply filters
    if (search) {
      where[sequelize.Op.or] = [
        { '$User.full_name$': { [sequelize.Op.iLike]: `%${search}%` } },
        { '$User.email$': { [sequelize.Op.iLike]: `%${search}%` } },
        { campaign_name: { [sequelize.Op.iLike]: `%${search}%` } }
      ];
    }
    
    if (campaign) {
      where.campaign_id = campaign;
    }
    
    if (dateFrom || dateTo) {
      where.registration_date = {};
      if (dateFrom) where.registration_date[sequelize.Op.gte] = new Date(dateFrom);
      if (dateTo) where.registration_date[sequelize.Op.lte] = new Date(dateTo);
    }

    const { count, rows } = await Registration.findAndCountAll({
      where,
      include: [{
        model: User,
        attributes: ['id', 'full_name', 'email', 'role']
      }],
      order: [['registration_date', 'DESC']],
      limit: parseInt(limit),
      offset: parseInt(offset)
    });

    res.json({
      success: true,
      registrations: rows,
      pagination: {
        total: count,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(count / limit)
      }
    });
  } catch (error) {
    console.error('Get all registrations error:', error);
    res.status(500).json({ error: 'Failed to get registrations' });
  }
};

const getAllDonations = async (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 20, 
      status = '', 
      dateFrom, 
      dateTo,
      minAmount,
      maxAmount 
    } = req.query;
    
    const offset = (page - 1) * limit;

    const where = {};
    
    // Apply filters
    if (status) where.status = status;
    
    if (dateFrom || dateTo) {
      where.created_at = {};
      if (dateFrom) where.created_at[sequelize.Op.gte] = new Date(dateFrom);
      if (dateTo) where.created_at[sequelize.Op.lte] = new Date(dateTo);
    }
    
    if (minAmount || maxAmount) {
      where.amount = {};
      if (minAmount) where.amount[sequelize.Op.gte] = parseFloat(minAmount);
      if (maxAmount) where.amount[sequelize.Op.lte] = parseFloat(maxAmount);
    }

    const { count, rows } = await Donation.findAndCountAll({
      where,
      include: [
        {
          model: User,
          attributes: ['id', 'full_name', 'email']
        },
        {
          model: Registration,
          attributes: ['id', 'campaign_name']
        }
      ],
      order: [['created_at', 'DESC']],
      limit: parseInt(limit),
      offset: parseInt(offset)
    });

    // Calculate summary
    const summary = await Donation.findOne({
      where: { status: 'success' },
      attributes: [
        [sequelize.fn('COUNT', sequelize.col('id')), 'totalSuccess'],
        [sequelize.fn('SUM', sequelize.col('amount')), 'totalAmount'],
        [sequelize.fn('AVG', sequelize.col('amount')), 'avgAmount']
      ]
    });

    res.json({
      success: true,
      donations: rows,
      summary: {
        totalSuccess: summary?.dataValues?.totalSuccess || 0,
        totalAmount: summary?.dataValues?.totalAmount || 0,
        avgAmount: summary?.dataValues?.avgAmount || 0
      },
      pagination: {
        total: count,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(count / limit)
      }
    });
  } catch (error) {
    console.error('Get all donations error:', error);
    res.status(500).json({ error: 'Failed to get donations' });
  }
};

module.exports = { getMetrics, getAllRegistrations, getAllDonations };