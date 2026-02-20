import { DataTypes } from "sequelize";
import { sequelize } from "../main.js";

export const Post = sequelize.define("Post", {
	title: { type: DataTypes.STRING(100) },
	id: { type: DataTypes.INTEGER(20), primaryKey: true, autoIncrement: true },
});
