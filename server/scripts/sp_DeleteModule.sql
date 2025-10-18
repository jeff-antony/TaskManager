IF EXISTS (SELECT * FROM sys.objects WHERE type = 'P' AND name = 'sp_DeleteModule')
    DROP PROCEDURE sp_DeleteModule
GO

CREATE PROCEDURE sp_DeleteModule
    @ModuleId INT
AS
BEGIN
    SET NOCOUNT ON;
    
    BEGIN TRY
        BEGIN TRANSACTION;
        
        -- First delete all tasks associated with sprints in this module
        DELETE FROM Tasks 
        WHERE SprintId IN (SELECT SprintId FROM Sprints WHERE ModuleId = @ModuleId);
        
        -- Then delete all sprints in this module
        DELETE FROM Sprints 
        WHERE ModuleId = @ModuleId;
        
        -- Finally delete the module
        DELETE FROM Modules 
        WHERE ModuleId = @ModuleId;
        
        COMMIT TRANSACTION;
        
        SELECT 'Module deleted successfully' AS Message;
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