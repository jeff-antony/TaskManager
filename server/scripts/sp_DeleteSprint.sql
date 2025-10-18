IF EXISTS (SELECT * FROM sys.objects WHERE type = 'P' AND name = 'sp_DeleteSprint')
    DROP PROCEDURE sp_DeleteSprint
GO

CREATE PROCEDURE sp_DeleteSprint
    @SprintId INT
AS
BEGIN
    SET NOCOUNT ON;
    
    BEGIN TRY
        BEGIN TRANSACTION;
        
        -- First delete all tasks associated with this sprint
        DELETE FROM Tasks 
        WHERE SprintId = @SprintId;
        
        -- Then delete the sprint
        DELETE FROM Sprints 
        WHERE SprintId = @SprintId;
        
        COMMIT TRANSACTION;
        
        SELECT 'Sprint deleted successfully' AS Message;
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