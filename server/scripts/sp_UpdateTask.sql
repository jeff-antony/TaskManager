IF EXISTS (SELECT * FROM sys.objects WHERE type = 'P' AND name = 'sp_UpdateTask')
    DROP PROCEDURE sp_UpdateTask
GO

CREATE PROCEDURE sp_UpdateTask
    @TaskId INT,
    @TaskTitle NVARCHAR(300),
    @Description NVARCHAR(MAX),
    @AssignedTo INT,
    @SprintId INT = NULL,
    @TypeId INT,
    @PriorityId INT,
    @EstimatedTime DECIMAL(10, 2) = 0,
    @EstimatedCost DECIMAL(18, 2) = 0,
    @StartTime DATETIME = NULL,
    @EndTime DATETIME = NULL,
    @StatusId INT = 3
AS
BEGIN
    SET NOCOUNT ON;
    
    BEGIN TRY
        BEGIN TRANSACTION;
        
        UPDATE Tasks
        SET 
            TaskTitle = @TaskTitle,
            Description = @Description,
            AssignedTo = @AssignedTo,
            SprintId = @SprintId,
            TypeId = @TypeId,
            PriorityId = @PriorityId,
            EstimatedTime = @EstimatedTime,
            EstimatedCost = @EstimatedCost,
            StartTime = @StartTime,
            EndTime = @EndTime,
            StatusId = @StatusId
        WHERE TaskId = @TaskId;
        
        -- Return the updated task
        SELECT 
            t.TaskId,
            t.TaskTitle,
            t.Description,
            t.StatusId,
            s.StatusName,
            t.TypeId,
            ty.TypeName,
            t.PriorityId,
            p.PriorityName,
            t.AssignedTo,
            t.EstimatedTime,
            t.EstimatedCost,
            t.StartTime,
            t.EndTime,
            t.CompletedTime,
            t.SprintId,
            sp.SprintName,
            t.CreatedDate
        FROM Tasks t
        LEFT JOIN TaskStatus s ON t.StatusId = s.StatusId
        LEFT JOIN TaskType ty ON t.TypeId = ty.TypeId
        LEFT JOIN TaskPriority p ON t.PriorityId = p.PriorityId
        LEFT JOIN Sprints sp ON t.SprintId = sp.SprintId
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
    END CATCH
END; 