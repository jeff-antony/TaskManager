CREATE PROCEDURE sp_GetEmployeeByEmail
    @Email NVARCHAR(100)
AS
BEGIN
    SELECT Id, FullName, Email, Password, RoleId, MonthlySalary, IsActive, Status
    FROM Employees
    WHERE Email = @Email AND IsActive = 1
END 