CREATE PROCEDURE sp_GetProjectTaskDetails
    @ProjectId INT
AS
BEGIN
    -- 1. Get Project Details
    SELECT 
        p.ProjectId,
        p.ProjectName,
        p.Description,
        p.Status,
        p.BudgetedCost,
        p.BudgetedTime,
        p.StartDate,
        p.EndDate,
        p.CreatedBy,
        e.FullName AS CreatedByName,
        p.SysTime
    FROM Projects p
    LEFT JOIN Employees e ON p.CreatedBy = e.Id
    WHERE p.ProjectId = @ProjectId;

    -- 2. Get Modules
    SELECT 
        m.ModuleId,
        m.ModuleName,
        m.Description,
        m.Status,
        m.ProjectId,
        m.SysTime
    FROM Modules m
    WHERE m.ProjectId = @ProjectId;

    -- 3. Get Sprints
    SELECT 
        s.SprintId,
        s.SprintName,
        s.ModuleId,
        s.StartDate,
        s.EndDate,
        s.Status,
        s.SysTime
    FROM Sprints s
    INNER JOIN Modules m ON s.ModuleId = m.ModuleId
    WHERE m.ProjectId = @ProjectId;

    -- 4. Get Tasks
    SELECT 
        t.TaskId,
        t.TaskTitle,
        t.Description,
        t.SprintId,
        sp.SprintName,
        t.AssignedTo,
        emp.FullName AS AssignedToName,
        t.TypeId,
        tt.TypeName,
        t.StatusId,
        ts.StatusName,
        t.PriorityId,
        tp.PriorityName,
        t.EstimatedTime,
        t.EstimatedCost,
        t.StartTime,
        t.EndTime,
        t.CreatedDate
    FROM Tasks t
    INNER JOIN Sprints sp ON t.SprintId = sp.SprintId
    INNER JOIN Modules m ON sp.ModuleId = m.ModuleId
    LEFT JOIN Employees emp ON t.AssignedTo = emp.Id
    LEFT JOIN TaskType tt ON t.TypeId = tt.TypeId
    LEFT JOIN TaskStatus ts ON t.StatusId = ts.StatusId
    LEFT JOIN TaskPriority tp ON t.PriorityId = tp.PriorityId
    WHERE m.ProjectId = @ProjectId;

    -- 5. Get Task Logs
    SELECT 
        l.TaskLogId,
        l.TaskId,
        t.TaskTitle,
        l.LoggedBy,
        e.FullName AS LoggedByName,
        l.HoursLogged,
        l.StartedTime,
        l.EndTime,
        l.LogTime
    FROM TaskLogs l
    INNER JOIN Tasks t ON l.TaskId = t.TaskId
    LEFT JOIN Employees e ON l.LoggedBy = e.Id
    WHERE t.TaskId IN (
        SELECT t.TaskId
        FROM Tasks t
        INNER JOIN Sprints sp ON t.SprintId = sp.SprintId
        INNER JOIN Modules m ON sp.ModuleId = m.ModuleId
        WHERE m.ProjectId = @ProjectId
    );

    -- 6. Get Task Comments
    SELECT 
        c.CommentId,
        c.TaskId,
        t.TaskTitle,
        c.CommentedBy,
        e.FullName AS CommentedByName,
        c.CommentText,
        c.CommentedAt
    FROM TaskComments c
    INNER JOIN Tasks t ON c.TaskId = t.TaskId
    LEFT JOIN Employees e ON c.CommentedBy = e.Id
    WHERE t.TaskId IN (
        SELECT t.TaskId
        FROM Tasks t
        INNER JOIN Sprints sp ON t.SprintId = sp.SprintId
        INNER JOIN Modules m ON sp.ModuleId = m.ModuleId
        WHERE m.ProjectId = @ProjectId
    );

    -- 7. Get Task Attachments
    SELECT 
        a.AttachmentId,
        a.TaskId,
        t.TaskTitle,
        a.UploadedBy,
        e.FullName AS UploadedByName,
        a.FileType,
        a.FilePath,
        a.UploadedAt
    FROM TaskAttachments a
    INNER JOIN Tasks t ON a.TaskId = t.TaskId
    LEFT JOIN Employees e ON a.UploadedBy = e.Id
    WHERE t.TaskId IN (
        SELECT t.TaskId
        FROM Tasks t
        INNER JOIN Sprints sp ON t.SprintId = sp.SprintId
        INNER JOIN Modules m ON sp.ModuleId = m.ModuleId
        WHERE m.ProjectId = @ProjectId
    );
END;
