CREATE DATABASE portafolio_lau;
USE portafolio_lau;

CREATE TABLE comments(
	id_comments INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    message VARCHAR(255) NOT NULL,
    created_at TIMESTAMP default current_timestamp
);