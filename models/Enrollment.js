module.exports = (sequelize, DataTypes) => {
  const Enrollment = sequelize.define("Enrollment", {
    status: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    date: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  });
  Enrollment.associate = (models) => {
        Enrollment.belongsTo(models.Student);
        Enrollment.belongsTo(models.Course);
    };
    return Enrollment
};
