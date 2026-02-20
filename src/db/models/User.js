import { DataTypes } from "sequelize";
import { sequelize } from "../main.js";

export const User = sequelize.define("User", {
	username: { type: DataTypes.STRING(20), unique: true, allowNull: false },
	id: { type: DataTypes.INTEGER(10), autoIncrement: true, primaryKey: true },
	password: { type: DataTypes.STRING(100) },
});
