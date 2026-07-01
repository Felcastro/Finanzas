CREATE DATABASE IF NOT EXISTS gastos;
USE gastos;

CREATE TABLE IF NOT EXISTS transacciones (
    id INT AUTO_INCREMENT PRIMARY KEY,
    tipo ENUM('ingreso', 'gasto') NOT NULL DEFAULT 'gasto',
    descripcion VARCHAR(255) NOT NULL,
    monto DECIMAL(12, 2) NOT NULL,
    categoria VARCHAR(50) NOT NULL DEFAULT 'otros',
    fecha DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Datos de ejemplo para poder probar el listado sin llenar el formulario a mano
INSERT INTO transacciones (tipo, descripcion, monto, categoria, fecha) VALUES
('gasto', 'Almuerzo en restaurante', 25000, 'comida', '2024-05-15'),
('gasto', 'Uber al trabajo', 12500, 'transporte', '2024-05-14'),
('gasto', 'Pago de internet', 65000, 'servicios', '2024-05-13'),
('gasto', 'Cine con amigos', 18000, 'ocio', '2024-05-12'),
('ingreso', 'Pago de nomina', 2500000, 'salario', '2024-05-01');
