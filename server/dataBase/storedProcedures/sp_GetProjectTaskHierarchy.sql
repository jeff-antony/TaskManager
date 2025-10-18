CREATE PROCEDURE sp_GetProjectTaskHierarchy
    @ProjectId INT
AS
BEGIN
    -- Project Details
    SELECT 
        p.ProjectId,
        p.ProjectName,
        p.Description,
        p.Status AS ProjectStatus,
        p.BudgetedCost,
        p.BudgetedTime,
        p.StartDate,
        p.EndDate,
        p.CreatedBy,
        emp.FullName AS CreatedByName,
        p.SysTime
    FROM Projects p
    LEFT JOIN Employees emp ON emp.Id = p.CreatedBy
    WHERE p.ProjectId = @ProjectId;

    -- Modules under the Project
    SELECT 
        m.ModuleId,
        m.ModuleName,
        m.Description,
        m.Status AS ModuleStatus,
        m.ProjectId,
        m.SysTime
    FROM Modules m
    WHERE m.ProjectId = @ProjectId;

    -- Sprints under the Modules
    SELECT 
        s.SprintId,
        s.SprintName,
        s.StartDate,
        s.EndDate,
        s.Status AS SprintStatus,
        s.ModuleId,
        s.SysTime
    FROM Sprints s
    WHERE s.ModuleId IN (SELECT ModuleId FROM Modules WHERE ProjectId = @ProjectId);

    -- Tasks under the Sprints
    SELECT 
        t.TaskId,
        t.TaskTitle,
        t.Description,
        t.EstimatedTime,
        t.EstimatedCost,
        t.StartTime,
        t.EndTime,
        t.SprintId,
        ts.StatusName,
        tp.PriorityName,
        tt.TypeName,
        e.FullName AS AssignedToName
    FROM Tasks t
    LEFT JOIN TaskStatus ts ON t.StatusId = ts.StatusId
    LEFT JOIN TaskPriority tp ON t.PriorityId = tp.PriorityId
    LEFT JOIN TaskType tt ON t.TypeId = tt.TypeId
    LEFT JOIN Employees e ON t.AssignedTo = e.Id
    WHERE t.SprintId IN (
        SELECT SprintId FROM Sprints 
        WHERE ModuleId IN (
            SELECT ModuleId FROM Modules WHERE ProjectId = @ProjectId
        )
    );
END;
