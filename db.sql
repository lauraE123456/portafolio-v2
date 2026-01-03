CREATE DATABASE portafolio_lau;
USE portafolio_lau;

CREATE TABLE usuarios(
	id_usuario INT PRIMARY KEY AUTO_INCREMENT,
    nombre VARCHAR(100) NOT NULL,
    edad INT NOT NULL,
    created_at TIMESTAMP default current_timestamp
);