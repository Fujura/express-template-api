import { Sequelize } from "sequelize";

export const sequelize = new Sequelize("test_db", "root", "", {
	dialect: "mysql",
	host: "localhost",
});
