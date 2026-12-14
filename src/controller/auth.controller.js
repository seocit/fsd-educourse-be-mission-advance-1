const bcrypt = require("bcrypt");

const jwt = require("jsonwebtoken");

const { User: UserModel } = require("../models");

const register = async (req, res, next) => {
	try {
		const {
			profile_photo,
			full_name,
			username,
			email,
			phone_number,
			password,
		} = req.body;

		const passwordHash = await bcrypt.hash(password, 10);

		const user = await UserModel.create({
			profile_photo,
			full_name,
			username,
			email,
			phone_number,
			password: passwordHash,
            
		});

        console.log(user)

		return res.status(201).json({
			message: "User successfully registered",
			data: {
				id: user.id,
				profile_photo: user.profile_photo,
				full_name: user.full_name,
				username: user.username,
				email: user.email,
				phone_number: user.phone_number,
			},
		});
	} catch (error) {
		next(error);
	}
};

const login = async (req, res, next) =>{
	try {

		const {email,  password} = req.body;
		const user =  await UserModel.findOne({
			where: { email }
		});

		if(!user){
			return res.status(401).json({
				message: "Invalid email/password",
				data: null
			});
		};

		const validPassword = await bcrypt.compare(password, user.password);

		if(!validPassword){
			return res.status(401).json({
				message: "Invalid email/password",
				data: null
			});
		};

		const token = jwt.sign(
			{
				id: user.id,
				username: user.username,
				email: user.email,
				
			},
			process.env.JWT_SECRET,
			{
				expiresIn: "1h"
			}

		);
		return res.status(200).json({
			message: "User successfully logged in",
			data: {
				token,
			}
		})

	} catch (error) {
		next(error)
	}
}

module.exports = {
	register,
	login
};
