IF EXISTS (SELECT * FROM sys.objects WHERE type = 'P' AND name = 'sp_GetTask')
    DROP PROCEDURE sp_GetTask
GO

CREATE PROCEDURE sp_GetTask
    @TaskId INT
AS
BEGIN
    SET NOCOUNT ON;

    BEGIN TRY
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
            e.FullName as AssignedToName,
            s.SprintName,
            ts.StatusName,
            tt.TypeName,
            tp.PriorityName
        FROM Tasks t
        LEFT JOIN Employees e ON t.AssignedTo = e.Id
        LEFT JOIN Sprints s ON t.SprintId = s.SprintId
        LEFT JOIN TaskStatus ts ON t.StatusId = ts.StatusId
        LEFT JOIN TaskType tt ON t.TypeId = tt.TypeId
        LEFT JOIN TaskPriority tp ON t.PriorityId = tp.PriorityId
        WHERE t.TaskId = @TaskId;
    END TRY
    BEGIN CATCH
        DECLARE @ErrorMessage NVARCHAR(4000) = ERROR_MESSAGE();
        DECLARE @ErrorSeverity INT = ERROR_SEVERITY();
        DECLARE @ErrorState INT = ERROR_STATE();

        RAISERROR (@ErrorMessage, @ErrorSeverity, @ErrorState);
    END CATCH
END; 