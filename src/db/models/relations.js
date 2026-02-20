import { Post } from "./Post.js";
import { User } from "./User.js";

export const setupRelations = () => {
	User.hasMany(Post, { foreignKey: "userId", onDelete: "CASCADE" });
	Post.belongsTo(User, { foreignKey: "userId" });
};
