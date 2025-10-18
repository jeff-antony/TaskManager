-- Update Project
CREATE PROCEDURE sp_UpdateProject
    @ProjectId INT,
    @ProjectName NVARCHAR(100),
    @Description NVARCHAR(MAX),
    @Status NVARCHAR(50),
    @Budget DECIMAL(18,2),
    @BudgetedTime INT,
    @StartDate DATE,
    @EndDate DATE
AS
BEGIN
    UPDATE Projects
    SET 
        ProjectName = @ProjectName,
        Description = @Description,
        Status = @Status,
        Budget = @Budget,
        BudgetedTime = @BudgetedTime,
        StartDate = @StartDate,
        EndDate = @EndDate
    WHERE ProjectId = @ProjectId;
END

-- Update Module
CREATE PROCEDURE sp_UpdateModule
    @ModuleId INT,
    @ModuleName NVARCHAR(100),
    @Description NVARCHAR(MAX),
    @Status NVARCHAR(50),
    @StartDate DATE,
    @EndDate DATE
AS
BEGIN
    UPDATE Modules
    SET 
        ModuleName = @ModuleName,
        Description = @Description,
        Status = @Status,
        StartDate = @StartDate,
        EndDate = @EndDate
    WHERE ModuleId = @ModuleId;
END

-- Update Sprint
CREATE PROCEDURE sp_UpdateSprint
    @SprintId INT,
    @SprintName NVARCHAR(100),
    @Description NVARCHAR(MAX),
    @Status NVARCHAR(50),
    @StartDate DATE,
    @EndDate DATE,
    @ModuleId INT
AS
BEGIN
    UPDATE Sprints
    SET 
        SprintName = @SprintName,
        Description = @Description,
        Status = @Status,
        StartDate = @StartDate,
        EndDate = @EndDate,
        ModuleId = @ModuleId
    WHERE SprintId = @SprintId;
END

-- Update Task
CREATE PROCEDURE sp_UpdateTask
    @TaskId INT,
    @TaskName NVARCHAR(100),
    @Description NVARCHAR(MAX),
    @Status NVARCHAR(50),
    @Priority INT,
    @StartDate DATE,
    @EndDate DATE,
    @AssignedTo INT,
    @SprintId INT
AS
BEGIN
    UPDATE Tasks
    SET 
        TaskName = @TaskName,
        Description = @Description,
        Status = @Status,
        Priority = @Priority,
        StartDate = @StartDate,
        EndDate = @EndDate,
        AssignedTo = @AssignedTo,
        SprintId = @SprintId
    WHERE TaskId = @TaskId;
END 