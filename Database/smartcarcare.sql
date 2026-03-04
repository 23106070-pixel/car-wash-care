CREATE DATABASE smartcarcare;
USE smartcarcare;

CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100),
    email VARCHAR(100) UNIQUE,
    password VARCHAR(255),
    role ENUM('user','admin','staff') DEFAULT 'user'
);

CREATE TABLE packages (
    id INT PRIMARY KEY AUTO_INCREMENT,
    package_name VARCHAR(100),
    price DECIMAL(10,2),
    description TEXT
);

CREATE TABLE bookings (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT,
    package_id INT,
    vehicle_number VARCHAR(50),
    booking_date DATE,
    time_slot VARCHAR(50),
    status ENUM('Pending','Assigned','In Progress','Completed') DEFAULT 'Pending',
    staff_id INT,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (package_id) REFERENCES packages(id),
    FOREIGN KEY (staff_id) REFERENCES users(id)
);

INSERT INTO packages(package_name,price,description) VALUES
('Basic Wash',500,'Exterior Wash'),
('Premium Wash',1000,'Exterior + Interior Cleaning'),
('Full Service',2000,'Complete Car Detailing');