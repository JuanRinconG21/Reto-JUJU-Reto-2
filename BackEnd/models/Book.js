module.exports = (sequelize, type) => {
  return sequelize.define(
    "book",
    {
      id: {
        type: type.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      title: {
        type: type.STRING(256),
      },
      author: {
        type: type.STRING(256),
      },
      yearPublication: {
        type: type.DATEONLY,
        allowNull: false,
        get() {
          return this.getDataValue("yearPublication"); // ya es string "YYYY-MM-DD"
        },
      },
      state: {
        type: type.STRING(256),
      },
    },
    {
      timestamps: false,
      tableName: "book",
    }
  );
};
