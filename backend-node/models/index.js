const { sequelize } = require('../config/database');

const User = require('./User');
const Authority = require('./Authority');
const Issue = require('./Issue');
const Vote = require('./Vote');
const Media = require('./Media');
const Notification = require('./Notification');
const Award = require('./Award');

// Foreign Key Associations
// 1. User <-> Issue
User.hasMany(Issue, { foreignKey: 'user_id', as: 'issues' });
Issue.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

// 2. User <-> Vote
User.hasMany(Vote, { foreignKey: 'user_id', as: 'votes' });
Vote.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

// 3. User <-> Notification
User.hasMany(Notification, { foreignKey: 'user_id', as: 'notifications' });
Notification.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

// 4. User <-> Award
User.hasMany(Award, { foreignKey: 'winner_id', as: 'awards' });
Award.belongsTo(User, { foreignKey: 'winner_id', as: 'winner' });

// 5. User <-> Authority
User.hasOne(Authority, { foreignKey: 'user_id', as: 'authority_profile' });
Authority.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

// 6. Authority <-> Issue
Authority.hasMany(Issue, { foreignKey: 'authority_id', as: 'issues' });
Issue.belongsTo(Authority, { foreignKey: 'authority_id', as: 'authority' });

// 7. Issue <-> Vote
Issue.hasMany(Vote, { foreignKey: 'issue_id', as: 'votes' });
Vote.belongsTo(Issue, { foreignKey: 'issue_id', as: 'issue' });

// 8. Issue <-> Media
Issue.hasMany(Media, { foreignKey: 'issue_id', as: 'media' });
Media.belongsTo(Issue, { foreignKey: 'issue_id', as: 'issue' });

// 9. Issue <-> Notification
Issue.hasMany(Notification, { foreignKey: 'issue_id', as: 'notifications' });
Notification.belongsTo(Issue, { foreignKey: 'issue_id', as: 'issue' });

module.exports = {
  sequelize,
  User,
  Authority,
  Issue,
  Vote,
  Media,
  Notification,
  Award
};
