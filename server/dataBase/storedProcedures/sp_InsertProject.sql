IF EXISTS (SELECT * FROM sys.objects WHERE type = 'P' AND name = 'sp_InsertProject')
    DROP PROCEDURE sp_InsertProject
GO

CREATE PROCEDURE sp_InsertProject
    @ProjectName NVARCHAR(200),
    @Description NVARCHAR(MAX),
    @StartDate DATE,
    @EndDate DATE,
    @BudgetedCost DECIMAL(18, 2),
    @BudgetedTime DECIMAL(10, 2),
    @CreatedBy INT,
    @Status INT = 0
AS
BEGIN
    SET NOCOUNT ON;

    INSERT INTO Projects (
        ProjectName,
        Description,
        StartDate,
        EndDate,
        BudgetedCost,
        BudgetedTime,
        CreatedBy,
        Status,
        SysTime
    )
    VALUES (
        @ProjectName,
        @Description,
        @StartDate,
        @EndDate,
        @BudgetedCost,
        @BudgetedTime,
        @CreatedBy,
        @Status,
        GETDATE()
    );

    -- Return the newly created project ID
    SELECT SCOPE_IDENTITY() AS ProjectId;
END 