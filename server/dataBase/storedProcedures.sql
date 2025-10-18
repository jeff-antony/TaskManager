-- Drop the procedure if it exists
IF EXISTS (SELECT * FROM sys.objects WHERE type = 'P' AND name = 'sp_GetTaskStatistics')
    DROP PROCEDURE sp_GetTaskStatistics
GO

-- Create the procedure to get task statistics and details
CREATE PROCEDURE sp_GetTaskStatistics
AS
BEGIN
    -- Get task statistics
    SELECT 
        COUNT(*) as TotalTasks,
        SUM(CASE WHEN StatusId = 2 THEN 1 ELSE 0 END) as CompletedTasks,
        SUM(CASE WHEN StatusId = 1 THEN 1 ELSE 0 END) as InProgressTasks,
        SUM(CASE WHEN StatusId = 3 THEN 1 ELSE 0 END) as TodoTasks
    FROM Tasks;

    -- Get task details with status filtering
    SELECT 
        t.TaskId,
        t.TaskTitle,
        tp.PriorityName as Priority,
        e.FullName as AssignedToName,
        t.CreatedDate,
        ts.StatusName as Status,
        t.StatusId
    FROM Tasks t
    LEFT JOIN TaskPriority tp ON t.PriorityId = tp.PriorityId
    LEFT JOIN Employees e ON t.AssignedTo = e.Id
    LEFT JOIN TaskStatus ts ON t.StatusId = ts.StatusId
    WHERE t.StatusId IN (1, 2, 3) -- Only include tasks with valid status
    ORDER BY t.CreatedDate DESC;
END
GO 