CREATE PROCEDURE sp_GetProjectDetails
    @ProjectId INT
AS
BEGIN
    -- Get Project Details
    SELECT 
        p.ProjectId,
        p.ProjectName,
        p.Description,
        p.Status,
        p.Budget,
        p.BudgetedTime,
        p.StartDate,
        p.EndDate,
        p.CreatedBy,
        e.FirstName + ' ' + e.LastName as CreatedByName
    FROM Projects p
    LEFT JOIN Employees e ON p.CreatedBy = e.EmployeeId
    WHERE p.ProjectId = @ProjectId;

    -- Get Modules
    SELECT 
        m.ModuleId,
        m.ModuleName,
        m.Description,
        m.Status,
        m.StartDate,
        m.EndDate,
        m.CreatedBy,
        e.FirstName + ' ' + e.LastName as CreatedByName
    FROM Modules m
    LEFT JOIN Employees e ON m.CreatedBy = e.EmployeeId
    WHERE m.ProjectId = @ProjectId;

    -- Get Sprints
    SELECT 
        s.SprintId,
        s.SprintName,
        s.Description,
        s.Status,
        s.StartDate,
        s.EndDate,
        s.ModuleId,
        m.ModuleName,
        s.CreatedBy,
        e.FirstName + ' ' + e.LastName as CreatedByName
    FROM Sprints s
    LEFT JOIN Modules m ON s.ModuleId = m.ModuleId
    LEFT JOIN Employees e ON s.CreatedBy = e.EmployeeId
    WHERE m.ProjectId = @ProjectId;

    -- Get Tasks
    SELECT 
        t.TaskId,
        t.TaskName,
        t.Description,
        t.Status,
        t.Priority,
        t.StartDate,
        t.EndDate,
        t.AssignedTo,
        e.FirstName + ' ' + e.LastName as AssignedToName,
        t.SprintId,
        s.SprintName,
        t.CreatedBy,
        ce.FirstName + ' ' + ce.LastName as CreatedByName
    FROM Tasks t
    LEFT JOIN Sprints s ON t.SprintId = s.SprintId
    LEFT JOIN Modules m ON s.ModuleId = m.ModuleId
    LEFT JOIN Employees e ON t.AssignedTo = e.EmployeeId
    LEFT JOIN Employees ce ON t.CreatedBy = ce.EmployeeId
    WHERE m.ProjectId = @ProjectId;
END 