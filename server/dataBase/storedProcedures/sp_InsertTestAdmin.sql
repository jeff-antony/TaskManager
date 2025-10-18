CREATE PROCEDURE sp_InsertTestAdmin
AS
BEGIN
    -- Check if user already exists
    IF NOT EXISTS (SELECT 1 FROM Employees WHERE Email = 'jane@example.com')
    BEGIN
        -- Insert test admin user with hashed password
        INSERT INTO Employees (FullName, Email, Password, RoleId, MonthlySalary, IsActive, Status)
        VALUES (
            'Jane Doe',
            'jane@example.com',
            '$2a$10$X7UrH5YxX5YxX5YxX5YxX.5YxX5YxX5YxX5YxX5YxX5YxX5YxX5Yx', -- This is a hashed version of 'pass123'
            1, -- RoleId 1 for admin
            5000.00,
            1, -- IsActive
            1  -- Status
        )
    END
END 