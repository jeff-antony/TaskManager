CREATE PROCEDURE sp_GetEmployeesByRole
    @RoleId INT
AS
BEGIN
    SELECT Id, FullName, Email, RoleId, MonthlySalary, IsActive, Status
    FROM Employees
    WHERE RoleId != @RoleId
    AND IsActive = 1
    ORDER BY FullName;
END 