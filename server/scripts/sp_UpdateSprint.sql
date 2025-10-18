IF EXISTS (SELECT * FROM sys.objects WHERE type = 'P' AND name = 'sp_UpdateSprint')
    DROP PROCEDURE sp_UpdateSprint
GO

CREATE PROCEDURE sp_UpdateSprint
    @SprintId INT,
    @SprintName NVARCHAR(200),
    @StartDate DATE,
    @EndDate DATE,
    @ModuleId INT,
    @Status INT = 0
AS
BEGIN
    SET NOCOUNT ON;
    
    BEGIN TRY
        BEGIN TRANSACTION;
        
        -- Update the sprint
        UPDATE Sprints
        SET 
            SprintName = @SprintName,
            StartDate = @StartDate,
            EndDate = @EndDate,
            ModuleId = @ModuleId,
            Status = @Status,
            SysTime = GETDATE()
        WHERE SprintId = @SprintId;
        
        -- Return the updated sprint details
        SELECT 
            SprintId,
            ModuleId,
            SprintName,
            StartDate,
            EndDate,
            Status,
            SysTime
        FROM Sprints
        WHERE SprintId = @SprintId;
        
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