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
    LEFT JOIN Employees e ON t.AssignedTo = e.EmployeeId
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
    LEFT JOIN Employees e ON ta.UploadedBy = e.EmployeeId
    WHERE ta.TaskId = @TaskId;
END
GO