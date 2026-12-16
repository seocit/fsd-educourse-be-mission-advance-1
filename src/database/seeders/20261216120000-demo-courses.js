"use strict";

const { QueryTypes } = require("sequelize");

const courses = [
	{
		title: "Belajar JavaScript dari Nol",
		slug: "belajar-javascript-dari-nol",
		description: "Dasar JavaScript untuk pemula sampai bisa bikin project.",
		rating: 4.8,
		banner_image: "https://example.com/banner/js.jpg",
		price: 150000,
		is_active: true,
	},
	{
		title: "React untuk Pemula",
		slug: "react-untuk-pemula",
		description: "Membangun UI modern dengan React dan hooks.",
		rating: 4.7,
		banner_image: "https://example.com/banner/react.jpg",
		price: 250000,
		is_active: true,
	},
	{
		title: "Express JS dan REST API",
		slug: "express-js-dan-rest-api",
		description: "Membuat backend Node.js dengan Express dan Sequelize.",
		rating: 4.9,
		banner_image: "https://example.com/banner/express.jpg",
		price: 300000,
		is_active: true,
	},
	{
		title: "MySQL untuk Backend",
		slug: "mysql-untuk-backend",
		description: "Desain tabel, relasi, dan query yang efisien.",
		rating: 4.5,
		banner_image: "https://example.com/banner/mysql.jpg",
		price: 200000,
		is_active: true,
	},
	{
		title: "Testing API dengan Postman",
		slug: "testing-api-dengan-postman",
		description: "Collection, environment, dan automation test API.",
		rating: 4.2,
		banner_image: "https://example.com/banner/postman.jpg",
		price: 100000,
		is_active: true,
	},
	{
		title: "Docker untuk Developer",
		slug: "docker-untuk-developer",
		description: "Course non-aktif untuk mencoba filter is_active di database.",
		rating: 4.0,
		banner_image: "https://example.com/banner/docker.jpg",
		price: 0,
		is_active: false,
	},
];

module.exports = {
	async up(queryInterface) {
		// Ambil id nyata supaya FK category_id / tutor_id tidak gagal walau urutan id beda.
		const categories = await queryInterface.sequelize.query(
			"SELECT id FROM course_categories ORDER BY id",
			{ type: QueryTypes.SELECT },
		);
		const [tutor] = await queryInterface.sequelize.query(
			"SELECT id FROM tutors ORDER BY id LIMIT 1",
			{ type: QueryTypes.SELECT },
		);

		const now = new Date();

		await queryInterface.bulkInsert(
			"courses",
			courses.map((course, i) => ({
				...course,
				category_id: categories.length
					? categories[i % categories.length].id
					: null,
				tutor_id: tutor ? tutor.id : null,
				created_at: now,
				updated_at: now,
			})),
		);
	},

	async down(queryInterface, Sequelize) {
		await queryInterface.bulkDelete("courses", {
			slug: { [Sequelize.Op.in]: courses.map((course) => course.slug) },
		});
	},
};
