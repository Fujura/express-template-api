// requierments
import express from "express";
import { sequelize } from "./db/main.js";
import { config } from "dotenv";
import { User } from "./db/models/User.js";
import bcypt from "bcrypt";
import cookieParser from "cookie-parser";
import jwt from "jsonwebtoken";
import { setupRelations } from "./db/models/relations.js";
import { Post } from "./db/models/Post.js";

config();
const app = express();
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");
const PORT = process.env.PORT;

// Pages
app.get("/register", (req, res) => {
	return res.render("register");
});

app.get("/login", (req, res) => {
	return res.render("login");
});

app.get("/", async (req, res) => {
	try {
		const { jwt: jwtToken } = req.cookies;
		console.log(jwtToken);
		if (!jwtToken) {
			return res.status(403).json({ message: "Forbidden" });
		}
		const users = await User.findAll({ attributes: { exclude: "password" } });

		res.render("index", { users });
	} catch (error) {
		res.status(500).json({ message: error.message });
	}
});

// endpoints
app.post("/auth/register", async (req, res) => {
	try {
		const { username, password } = req.body;
		const hashedPassword = await bcypt.hash(password, 10);
		const result = await User.create({ username, password: hashedPassword });
		const token = jwt.sign(
			{ username: result.username },
			process.env.JWT_SECRET,
			{
				expiresIn: "1d",
			}
		);
		res.cookie("jwt", token, { maxAge: 24 * 60 * 60 * 1000, httpOnly: true });
		res.redirect("/");
	} catch (error) {
		res.status(500).json({ message: error.message });
	}
});

app.post("/auth/login", async (req, res) => {
	try {
		const { username, password } = req.body;
		const userData = await User.findOne({ where: { username } });
		const createdPost = await userData.createPost({ title: "Test title" });
		console.log(
			await User.findOne({ where: { username }, include: Post }).posts
		);

		// const user
		if (!userData) {
			return res
				.status(401)
				.json({ message: "Username or password isn`t correct" });
		}
		const unHashedPassword = await bcypt.compare(password, userData.password);
		if (!unHashedPassword) {
			return res.status(401).json({ message: "password isn`t correct" });
		}
		console.log(unHashedPassword);
		const token = jwt.sign(
			{ username: userData.username },
			process.env.JWT_SECRET,
			{
				expiresIn: "1d",
			}
		);
		res.cookie("jwt", token, { maxAge: 24 * 60 * 60 * 1000, httpOnly: true });
		res.redirect("/");
	} catch (error) {
		res.status(500).json({ message: error.message });
	}
});

// server init
const startServer = async () => {
	try {
		setupRelations();
		await sequelize.authenticate();
		await sequelize.sync({ force: true });
		app.listen(PORT, () => {
			console.log(`Server has been started at port ${PORT}`);
		});
	} catch (error) {
		throw new Error(error);
	}
};

startServer();
