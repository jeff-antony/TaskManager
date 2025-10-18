IF EXISTS (SELECT * FROM sys.objects WHERE type = 'P' AND name = 'sp_UpdateTask')
    DROP PROCEDURE sp_UpdateTask
GO

CREATE PROCEDURE sp_UpdateTask
    @TaskId INT,
    @SprintId INT = NULL,
    @TaskTitle NVARCHAR(255),
    @Description NVARCHAR(MAX) = NULL,
    @AssignedTo INT,
    @TypeId INT,
    @StatusId INT = 3,  -- Default to Todo
    @PriorityId INT,
    @EstimatedTime DECIMAL(10,2) = NULL,
    @EstimatedCost DECIMAL(18,2) = NULL,
    @StartTime DATETIME = NULL,
    @EndTime DATETIME = NULL
AS
BEGIN
    SET NOCOUNT ON;

    BEGIN TRY
        -- Validate required fields
        IF @TaskId IS NULL
            RAISERROR('TaskId is required', 16, 1);
        IF @TaskTitle IS NULL OR LTRIM(RTRIM(@TaskTitle)) = ''
            RAISERROR('TaskTitle is required', 16, 1);
        IF @AssignedTo IS NULL
            RAISERROR('AssignedTo is required', 16, 1);
        IF @TypeId IS NULL
            RAISERROR('TypeId is required', 16, 1);
        IF @PriorityId IS NULL
            RAISERROR('PriorityId is required', 16, 1);

        -- Check if task exists
        IF NOT EXISTS (SELECT 1 FROM Tasks WHERE TaskId = @TaskId)
            RAISERROR('Task not found', 16, 1);

        UPDATE Tasks
        SET 
            SprintId = @SprintId,
            TaskTitle = @TaskTitle,
            Description = @Description,
            AssignedTo = @AssignedTo,
            TypeId = @TypeId,
            StatusId = @StatusId,
            PriorityId = @PriorityId,
            EstimatedTime = @EstimatedTime,
            EstimatedCost = @EstimatedCost,
            StartTime = @StartTime,
            EndTime = @EndTime,
            CreatedDate = GETDATE()
        WHERE TaskId = @TaskId;

        -- Return success message
        SELECT 'Task updated successfully' AS Message;
    END TRY
    BEGIN CATCH
        DECLARE @ErrorMessage NVARCHAR(4000) = ERROR_MESSAGE();
        DECLARE @ErrorSeverity INT = ERROR_SEVERITY();
        DECLARE @ErrorState INT = ERROR_STATE();

        RAISERROR (@ErrorMessage, @ErrorSeverity, @ErrorState);
    END CATCH
END; 