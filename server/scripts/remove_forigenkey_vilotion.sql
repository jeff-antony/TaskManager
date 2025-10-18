BEGIN TRY
        BEGIN TRANSACTION;
        
        -- First delete all task logs, comments, and attachments for tasks in this project
        DELETE tl FROM TaskLogs tl
        INNER JOIN Tasks t ON tl.TaskId = t.TaskId
        INNER JOIN Sprints s ON t.SprintId = s.SprintId
        INNER JOIN Modules m ON s.ModuleId = m.ModuleId
        WHERE m.ProjectId = @ProjectId;
        
        DELETE tc FROM TaskComments tc
        INNER JOIN Tasks t ON tc.TaskId = t.TaskId
        INNER JOIN Sprints s ON t.SprintId = s.SprintId
        INNER JOIN Modules m ON s.ModuleId = m.ModuleId
        WHERE m.ProjectId = @ProjectId;
        
        DELETE ta FROM TaskAttachments ta
        INNER JOIN Tasks t ON ta.TaskId = t.TaskId
        INNER JOIN Sprints s ON t.SprintId = s.SprintId
        INNER JOIN Modules m ON s.ModuleId = m.ModuleId
        WHERE m.ProjectId = @ProjectId;
        
        -- Then delete all tasks in sprints of modules in this project
        DELETE t FROM Tasks t
        INNER JOIN Sprints s ON t.SprintId = s.SprintId
        INNER JOIN Modules m ON s.ModuleId = m.ModuleId
        WHERE m.ProjectId = @ProjectId;
        
        -- Then delete all sprints in modules of this project
        DELETE s FROM Sprints s
        INNER JOIN Modules m ON s.ModuleId = m.ModuleId
        WHERE m.ProjectId = @ProjectId;
        
        -- Then delete all modules in this project
        DELETE FROM Modules WHERE ProjectId = @ProjectId;
        
        -- Finally delete the project
        DELETE FROM Projects WHERE ProjectId = @ProjectId;
        
        COMMIT TRANSACTION;
        
        SELECT 'Project deleted successfully' AS Message;
    END TRY
    BEGIN CATCH
        IF @@TRANCOUNT > 0
            ROLLBACK TRANSACTION;
            
        DECLARE @ErrorMessage NVARCHAR(4000) = ERROR_MESSAGE();
        DECLARE @ErrorSeverity INT = ERROR_SEVERITY();
        DECLARE @ErrorState INT = ERROR_STATE();
        
        RAISERROR (@ErrorMessage, @ErrorSeverity, @ErrorState);
    END CATCH
END 