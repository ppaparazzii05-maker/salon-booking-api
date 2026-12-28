module.exports = {
  up: (queryInterface, Sequelize) =>
    queryInterface.createTable("Availabilities", {
      id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
      providerId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: "Users", key: "id" },
      },
      dayOfWeek: { type: Sequelize.INTEGER, allowNull: false },
      startTime: { type: Sequelize.TIME, allowNull: false },
      endTime: { type: Sequelize.TIME, allowNull: false },
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false },
    }),

  down: (queryInterface) => queryInterface.dropTable("Availabilities"),
};