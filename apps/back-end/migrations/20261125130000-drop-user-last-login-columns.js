"use strict";

/**
 * last_login and login_failure_count on the user table aren't used - last populated in 2022 * 
 *
 * Note: the down migration restores the columns only, not the data.
 */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.sequelize.query(
      `ALTER TABLE user DROP COLUMN last_login, DROP COLUMN login_failure_count`,
    );
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.sequelize.query(
      `ALTER TABLE user
        ADD COLUMN last_login datetime DEFAULT NULL AFTER is_super_user,
        ADD COLUMN login_failure_count int(11) DEFAULT NULL AFTER last_login`,
    );
  },
};
