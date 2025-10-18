CREATE PROCEDURE sp_AlterPasswordColumn
AS
BEGIN
    -- Alter the Password column to NVARCHAR(255)
    ALTER TABLE Employees
    ALTER COLUMN Password NVARCHAR(255) NOT NULL;
END 