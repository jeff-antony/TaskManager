IF EXISTS (SELECT * FROM sys.objects WHERE type = 'P' AND name = 'sp_InsertTask')
    DROP PROCEDURE sp_InsertTask
GO

CREATE PROCEDURE sp_InsertTask
    @TaskTitle NVARCHAR(300),
    @Description NVARCHAR(MAX),
    @AssignedTo INT,
    @SprintId INT = NULL,
    @TypeId INT,
    @PriorityId INT,
    @EstimatedTime DECIMAL(10,2) = 0,
    @EstimatedCost DECIMAL(18,2) = 0,
    @StartTime DATETIME = NULL,
    @EndTime DATETIME = NULL,
    @StatusId INT = 3
AS
BEGIN
    SET NOCOUNT ON;

    INSERT INTO Tasks (
        TaskTitle,
        Description,
        AssignedTo,
        SprintId,
        TypeId,
        PriorityId,
        EstimatedTime,
        EstimatedCost,
        StartTime,
        EndTime,
        StatusId,
        CreatedDate
    )
    VALUES (
        @TaskTitle,
        @Description,
        @AssignedTo,
        @SprintId,
        @TypeId,
        @PriorityId,
        @EstimatedTime,
        @EstimatedCost,
        @StartTime,
        @EndTime,
        @StatusId,
        GETDATE()
    );

    -- Return the newly created task ID
    SELECT SCOPE_IDENTITY() AS TaskId;
END 