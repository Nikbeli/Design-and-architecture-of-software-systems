CREATE TABLE payments (
    id BIGSERIAL PRIMARY KEY,
    contract_id BIGINT NOT NULL UNIQUE REFERENCES contracts(id) ON DELETE CASCADE,
    method VARCHAR(50) NOT NULL,
    status VARCHAR(50) NOT NULL,
    receipt_file_path VARCHAR(256),
    paid_at TIMESTAMP,
    amount NUMERIC(10, 2)
);