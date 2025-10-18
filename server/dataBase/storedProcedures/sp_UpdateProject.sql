CREATE PROCEDURE sp_UpdateProject
    @ProjectId INT,
    @ProjectName NVARCHAR(200),
    @Description NVARCHAR(MAX),
    @StartDate DATE,
    @EndDate DATE,
    @BudgetedCost DECIMAL(18, 2),
    @BudgetedTime DECIMAL(10, 2),
    @Status INT
AS
BEGIN
    UPDATE Projects
    SET 
        ProjectName = @ProjectName,
        Description = @Description,
        StartDate = @StartDate,
        EndDate = @EndDate,
        BudgetedCost = @BudgetedCost,
        BudgetedTime = @BudgetedTime,
        Status = @Status
    WHERE ProjectId = @ProjectId
END 