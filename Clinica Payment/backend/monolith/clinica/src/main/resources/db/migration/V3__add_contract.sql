--- Договора 
CREATE TABLE contracts (
    id BIGSERIAL PRIMARY KEY,
    patient_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    employee_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
    doctor_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    created_at TIMESTAMP NOT NULL DEFAULT now(),
    total_amount NUMERIC(10, 2) NOT NULL,
    status VARCHAR(20) NOT NULL -- например: 'ACCEPTED', 'PENDING', 'REJECTED'
);

-- Связь договоров и услуг (many-to-many)
CREATE TABLE contract_medical_services (
    contract_id INTEGER NOT NULL REFERENCES contracts(id) ON DELETE CASCADE,
    medical_service_id INTEGER NOT NULL REFERENCES medical_services(id) ON DELETE CASCADE,
    PRIMARY KEY (contract_id, medical_service_id)
);