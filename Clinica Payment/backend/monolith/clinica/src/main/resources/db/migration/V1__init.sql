--- Пользователи

CREATE SEQUENCE seq_user
    INCREMENT BY 1
    START WITH 1
    CACHE 1;

CREATE TABLE users (
    id INTEGER PRIMARY KEY NOT NULL DEFAULT nextval('seq_user'),
    email VARCHAR(200) NOT NULL UNIQUE,
    password VARCHAR(20) NOT NULL,
    role VARCHAR(50) NOT NULL,
    full_name VARCHAR(255),
    phone_number VARCHAR(12) CHECK (phone_number IS NULL OR LENGTH(phone_number) BETWEEN 11 AND 12),
    gender VARCHAR(50) NOT NULL,
    birth_date DATE NOT NULL,
    passport_number VARCHAR(11) CHECK (passport_number IS NULL OR LENGTH(passport_number) = 11),
    passport_date DATE,
    residence_city VARCHAR(255),
    work_experience INTEGER,
    medical_position VARCHAR(150)
);

ALTER TABLE users 
    ADD CONSTRAINT valid_birth_date CHECK (birth_date <= CURRENT_DATE),
    ADD CONSTRAINT valid_passport_date CHECK (
        passport_date IS NULL OR 
        (passport_date <= CURRENT_DATE AND passport_date >= birth_date)
    );