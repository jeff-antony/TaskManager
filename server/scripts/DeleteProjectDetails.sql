-- Delete Task
CREATE PROCEDURE sp_DeleteTask
    @TaskId INT
AS
BEGIN
    DELETE FROM Tasks WHERE TaskId = @TaskId;
END

-- Delete Sprint
CREATE PROCEDURE sp_DeleteSprint
    @SprintId INT
AS
BEGIN
    -- First delete all tasks in the sprint
    DELETE FROM Tasks WHERE SprintId = @SprintId;
    -- Then delete the sprint
    DELETE FROM Sprints WHERE SprintId = @SprintId;
END

-- Delete Module
CREATE PROCEDURE sp_DeleteModule
    @ModuleId INT
AS
BEGIN
    -- First delete all tasks in sprints of this module
    DELETE t FROM Tasks t
    INNER JOIN Sprints s ON t.SprintId = s.SprintId
    WHERE s.ModuleId = @ModuleId;
    
    -- Then delete all sprints in this module
    DELETE FROM Sprints WHERE ModuleId = @ModuleId;
    
    -- Finally delete the module
    DELETE FROM Modules WHERE ModuleId = @ModuleId;
END

-- Delete Project
CREATE PROCEDURE sp_DeleteProject
    @ProjectId INT
AS
BEGIN
    -- First delete all tasks in sprints of modules in this project
    DELETE t FROM Tasks t
    INNER JOIN Sprints s ON t.SprintId = s.SprintId
    INNER JOIN Modules m ON s.ModuleId = m.ModuleId
    WHERE m.ProjectId = @ProjectId;
    
    -- Then delete all sprints in modules of this project
    DELETE s FROM Sprints s
    INNER JOIN Modules m ON s.ModuleId = m.ModuleId
    WHERE m.ProjectId = @ProjectId;
    
    -- Then delete all modules in this project
    DELETE FROM Modules WHERE ProjectId = @ProjectId;
    
    -- Finally delete the project
    DELETE FROM Projects WHERE ProjectId = @ProjectId;
END 