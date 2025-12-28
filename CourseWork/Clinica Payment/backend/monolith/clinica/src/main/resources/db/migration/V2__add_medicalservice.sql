--- Медицинские услуги

CREATE SEQUENCE seq_medical_service START 1;

CREATE TABLE medical_services (
    id INTEGER PRIMARY KEY NOT NULL DEFAULT nextval('seq_medical_service'),
    name VARCHAR(100) NOT NULL,
    description VARCHAR(400) NOT NULL,
    price double precision NOT NULL,
    category VARCHAR(100) NOT NULL,
    image BYTEA
);