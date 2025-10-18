-- Drop existing stored procedures if they exist
IF EXISTS (SELECT * FROM sys.objects WHERE type = 'P' AND name = 'sp_AddTaskAttachment')
    DROP PROCEDURE sp_AddTaskAttachment
GO

IF EXISTS (SELECT * FROM sys.objects WHERE type = 'P' AND name = 'sp_GetTaskAttachments')
    DROP PROCEDURE sp_GetTaskAttachments
GO

IF EXISTS (SELECT * FROM sys.objects WHERE type = 'P' AND name = 'sp_DeleteTaskAttachment')
    DROP PROCEDURE sp_DeleteTaskAttachment
GO

IF EXISTS (SELECT * FROM sys.objects WHERE type = 'P' AND name = 'sp_GetTaskWithAttachments')
    DROP PROCEDURE sp_GetTaskWithAttachments
GO

-- Create stored procedure for adding task attachments
CREATE PROCEDURE sp_AddTaskAttachment
    @TaskId INT,
    @UploadedBy INT,
    @FileType NVARCHAR(20),
    @FilePath NVARCHAR(MAX)
AS
BEGIN
    INSERT INTO TaskAttachments (TaskId, UploadedBy, FileType, FilePath, UploadedAt)
    VALUES (@TaskId, @UploadedBy, @FileType, @FilePath, GETDATE())
    
    SELECT SCOPE_IDENTITY() AS AttachmentId
END
GO

-- Create stored procedure for getting task attachments
CREATE PROCEDURE sp_GetTaskAttachments
    @TaskId INT
AS
BEGIN
    SELECT 
        ta.AttachmentId,
        ta.TaskId,
        ta.UploadedBy,
        e.FullName AS UploaderName,
        ta.FileType,
        ta.FilePath,
        ta.UploadedAt
    FROM TaskAttachments ta
    LEFT JOIN Employees e ON ta.UploadedBy = e.Id
    WHERE ta.TaskId = @TaskId
END
GO

-- Create stored procedure for deleting task attachment
CREATE PROCEDURE sp_DeleteTaskAttachment
    @TaskId INT,
    @AttachmentId INT
AS
BEGIN
    DECLARE @FilePath NVARCHAR(MAX)
    
    -- Get the file path before deleting
    SELECT @FilePath = FilePath
    FROM TaskAttachments
    WHERE TaskId = @TaskId AND AttachmentId = @AttachmentId
    
    -- Delete the record
    DELETE FROM TaskAttachments
    WHERE TaskId = @TaskId AND AttachmentId = @AttachmentId
    
    -- Return the file path so the controller can delete the file
    SELECT @FilePath AS FilePath
END
GO

-- Create stored procedure for getting task with attachments
CREATE PROCEDURE sp_GetTaskWithAttachments
    @TaskId INT
AS
BEGIN
    -- Get task details
    SELECT 
        t.*,
        e.FullName AS AssignedToName,
        ts.StatusName,
        tt.TypeName,
        tp.PriorityName
    FROM Tasks t
    LEFT JOIN Employees e ON t.AssignedTo = e.Id
    LEFT JOIN TaskStatus ts ON t.StatusId = ts.StatusId
    LEFT JOIN TaskType tt ON t.TypeId = tt.TypeId
    LEFT JOIN TaskPriority tp ON t.PriorityId = tp.PriorityId
    WHERE t.TaskId = @TaskId;

    -- Get task attachments
    SELECT 
        ta.AttachmentId,
        ta.TaskId,
        ta.UploadedBy,
        e.FullName AS UploaderName,
        ta.FileType,
        ta.FilePath,
        ta.UploadedAt
    FROM TaskAttachments ta
    LEFT JOIN Employees e ON ta.UploadedBy = e.Id
    WHERE ta.TaskId = @TaskId;
END
GO 