'use strict';

const { sequelize } = require('../../models');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    
    await queryInterface.addColumn("Users", "verification_token",{
      type: Sequelize.STRING,
    }),
    await queryInterface.addColumn("Users", "is_verified",{
      type: Sequelize.STRING
    })
  },

  async down (queryInterface, Sequelize) {
   
     
      await queryInterface.removeColumn('Users', "verification_token");
      await queryInterface.removeColumn('Users', "is_verfied");
     
  }
};
