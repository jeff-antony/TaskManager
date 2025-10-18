IF EXISTS (SELECT * FROM sys.objects WHERE type = 'P' AND name = 'sp_DeleteTask')
    DROP PROCEDURE sp_DeleteTask
GO

CREATE PROCEDURE sp_DeleteTask
    @TaskId INT
AS
BEGIN
    SET NOCOUNT ON;

    BEGIN TRY
        -- Check if task exists
        IF NOT EXISTS (SELECT 1 FROM Tasks WHERE TaskId = @TaskId)
            RAISERROR('Task not found', 16, 1);

        -- Check for dependencies (if any)
        IF EXISTS (SELECT 1 FROM TaskAttachments WHERE TaskId = @TaskId)
        BEGIN
            -- Delete task attachments first
            DELETE FROM TaskAttachments WHERE TaskId = @TaskId;
        END

        -- Delete the task
        DELETE FROM Tasks WHERE TaskId = @TaskId;

        -- Return success message
        SELECT 'Task deleted successfully' AS Message;
    END TRY
    BEGIN CATCH
        DECLARE @ErrorMessage NVARCHAR(4000) = ERROR_MESSAGE();
        DECLARE @ErrorSeverity INT = ERROR_SEVERITY();
        DECLARE @ErrorState INT = ERROR_STATE();

        RAISERROR (@ErrorMessage, @ErrorSeverity, @ErrorState);
    END CATCH
END; 