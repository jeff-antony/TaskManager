CREATE PROCEDURE sp_UpdateEmployeePassword
    @Id INT,
    @Password NVARCHAR(255)
AS
BEGIN
    UPDATE Employees
    SET Password = @Password
    WHERE Id = @Id
END 