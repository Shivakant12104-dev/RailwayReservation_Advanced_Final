CREATE DATABASE IF NOT EXISTS railway_reservation;
USE railway_reservation;

CREATE TABLE users (
 id INT PRIMARY KEY AUTO_INCREMENT,
 email VARCHAR(190) UNIQUE NOT NULL,
 password_hash VARCHAR(255) NOT NULL,
 role ENUM('USER','ADMIN') DEFAULT 'USER',
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE trains (
 id INT PRIMARY KEY AUTO_INCREMENT,
 train_number VARCHAR(20) UNIQUE NOT NULL,
 name VARCHAR(150) NOT NULL,
 source VARCHAR(100) NOT NULL,
 destination VARCHAR(100) NOT NULL,
 total_seats INT NOT NULL,
 delay_minutes INT DEFAULT 0
);

CREATE TABLE bookings (
 id INT PRIMARY KEY AUTO_INCREMENT,
 user_id INT NOT NULL,
 train_id INT NOT NULL,
 journey_date DATE NOT NULL,
 passengers INT NOT NULL,
 status ENUM('CONFIRMED','RAC','WAITING','CANCELLED') NOT NULL,
 pnr VARCHAR(20) UNIQUE NOT NULL,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 FOREIGN KEY(user_id) REFERENCES users(id),
 FOREIGN KEY(train_id) REFERENCES trains(id),
 INDEX idx_train_date(train_id, journey_date),
 INDEX idx_status(status)
);
