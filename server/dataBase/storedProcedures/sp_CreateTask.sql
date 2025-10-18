IF EXISTS (SELECT * FROM sys.objects WHERE type = 'P' AND name = 'sp_CreateTask')
    DROP PROCEDURE sp_CreateTask
GO

CREATE PROCEDURE sp_CreateTask
    @SprintId INT = NULL,
    @TaskTitle NVARCHAR(300),
    @Description NVARCHAR(MAX) = NULL,
    @AssignedTo INT,
    @TypeId INT,
    @StatusId INT = 1,
    @PriorityId INT,
    @EstimatedTime DECIMAL(10,2) = NULL,
    @EstimatedCost DECIMAL(18,2) = NULL,
    @StartTime DATETIME = NULL,
    @EndTime DATETIME = NULL
AS
BEGIN
    SET NOCOUNT ON;

    BEGIN TRY
        BEGIN TRANSACTION;

        -- Insert the new task
        INSERT INTO Tasks (
            SprintId,
            TaskTitle,
            Description,
            AssignedTo,
            TypeId,
            StatusId,
            PriorityId,
            EstimatedTime,
            EstimatedCost,
            StartTime,
            EndTime,
            CreatedDate
        )
        VALUES (
            @SprintId,
            @TaskTitle,
            @Description,
            @AssignedTo,
            @TypeId,
            @StatusId,
            @PriorityId,
            @EstimatedTime,
            @EstimatedCost,
            @StartTime,
            @EndTime,
            GETDATE()
        );

        -- Get the ID of the newly created task
        DECLARE @TaskId INT = SCOPE_IDENTITY();

        -- Return the created task with related information
        SELECT 
            t.TaskId,
            t.SprintId,
            t.TaskTitle,
            t.Description,
            t.AssignedTo,
            t.TypeId,
            t.StatusId,
            t.PriorityId,
            t.EstimatedTime,
            t.EstimatedCost,
            t.StartTime,
            t.EndTime,
            t.CreatedDate,
            t.CompletedTime,
            e.FullName as AssignedToName,
            tt.TypeName,
            ts.StatusName,
            tp.PriorityName
        FROM Tasks t
        LEFT JOIN Employees e ON t.AssignedTo = e.Id
        LEFT JOIN TaskType tt ON t.TypeId = tt.TypeId
        LEFT JOIN TaskStatus ts ON t.StatusId = ts.StatusId
        LEFT JOIN TaskPriority tp ON t.PriorityId = tp.PriorityId
        WHERE t.TaskId = @TaskId;

        COMMIT TRANSACTION;
    END TRY
    BEGIN CATCH
        IF @@TRANCOUNT > 0
            ROLLBACK TRANSACTION;

        DECLARE @ErrorMessage NVARCHAR(4000) = ERROR_MESSAGE();
        DECLARE @ErrorSeverity INT = ERROR_SEVERITY();
        DECLARE @ErrorState INT = ERROR_STATE();

        RAISERROR (@ErrorMessage, @ErrorSeverity, @ErrorState);
    END CATCH;
END; 