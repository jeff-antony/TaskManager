IF EXISTS (SELECT * FROM sys.objects WHERE type = 'P' AND name = 'sp_CreateTask')
    DROP PROCEDURE sp_CreateTask
GO

CREATE PROCEDURE sp_CreateTask
    @TaskTitle NVARCHAR(255),
    @Description NVARCHAR(MAX),
    @StartTime DATETIME,
    @EndTime DATETIME,
    @StatusId INT,
    @TypeId INT,
    @PriorityId INT,
    @EstimatedTime INT,
    @EstimatedCost INT,
    @AssignedTo INT,
    @SprintId INT
AS
BEGIN
    SET NOCOUNT ON;

    BEGIN TRY
        INSERT INTO Tasks (
            TaskTitle,
            Description,
            StartTime,
            EndTime,
            StatusId,
            TypeId,
            PriorityId,
            EstimatedTime,
            EstimatedCost,
            AssignedTo,
            SprintId,
            CreatedDate
        )
        VALUES (
            @TaskTitle,
            @Description,
            @StartTime,
            @EndTime,
            @StatusId,
            @TypeId,
            @PriorityId,
            @EstimatedTime,
            @EstimatedCost,
            @AssignedTo,
            @SprintId,
            GETDATE()
        );

        SELECT SCOPE_IDENTITY() AS TaskId;
    END TRY
    BEGIN CATCH
        DECLARE @ErrorMessage NVARCHAR(4000) = ERROR_MESSAGE();
        DECLARE @ErrorSeverity INT = ERROR_SEVERITY();
        DECLARE @ErrorState INT = ERROR_STATE();

        RAISERROR (@ErrorMessage, @ErrorSeverity, @ErrorState);
    END CATCH
END; 