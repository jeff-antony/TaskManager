-- Drop existing procedure if it exists
IF EXISTS (SELECT * FROM sys.objects WHERE type = 'P' AND name = 'sp_CreateTaskAttachment')
DROP PROCEDURE sp_CreateTaskAttachment
GO

-- Create new procedure
CREATE PROCEDURE sp_CreateTaskAttachment
    @TaskId INT,
    @FilePath NVARCHAR(MAX),
    @UploadedBy INT,
    @FileType NVARCHAR(20)
AS
BEGIN
    SET NOCOUNT ON;
    
    INSERT INTO TaskAttachments (TaskId, FilePath, UploadedBy, FileType, UploadedAt)
    VALUES (@TaskId, @FilePath, @UploadedBy, @FileType, GETDATE());
    
    SELECT SCOPE_IDENTITY() AS AttachmentId;
END
GO 