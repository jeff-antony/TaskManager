IF EXISTS (SELECT * FROM sys.objects WHERE type = 'P' AND name = 'GetMyTasks')
    DROP PROCEDURE GetMyTasks
GO

CREATE PROCEDURE GetMyTasks
    @EmployeeId INT
AS
BEGIN
    SET NOCOUNT ON;

    BEGIN TRY
        SELECT 
            T.TaskId,
            T.TaskTitle,
            T.Description,
            T.StatusId,
            TS.StatusName,
            T.TypeId,
            TT.TypeName,
            T.StartTime,
            T.EndTime,
            T.CompletedTime,
            SP.SprintId,
            SP.SprintName,
            SP.StartDate AS SprintStart,
            SP.EndDate AS SprintEnd,
            M.ModuleName,
            P.ProjectName
        FROM Tasks T
        INNER JOIN TaskStatus TS ON T.StatusId = TS.StatusId
        INNER JOIN TaskType TT ON T.TypeId = TT.TypeId
        INNER JOIN Sprints SP ON T.SprintId = SP.SprintId
        INNER JOIN Modules M ON SP.ModuleId = M.ModuleId
        INNER JOIN Projects P ON M.ProjectId = P.ProjectId
        WHERE T.AssignedTo = @EmployeeId
        ORDER BY T.StartTime DESC;
    END TRY
    BEGIN CATCH
        DECLARE @ErrorMessage NVARCHAR(4000) = ERROR_MESSAGE();
        DECLARE @ErrorSeverity INT = ERROR_SEVERITY();
        DECLARE @ErrorState INT = ERROR_STATE();
        
        RAISERROR (@ErrorMessage, @ErrorSeverity, @ErrorState);
    END CATCH
END;
