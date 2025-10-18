CREATE PROCEDURE UpdateEmployeeTask
    @EmployeeId INT,
    @TaskId INT,
    @TaskTitle NVARCHAR(300),
    @Description NVARCHAR(MAX),
    @TypeId INT,
    @StatusId INT,
    @PriorityId INT,
    @EstimatedTime DECIMAL(10, 2),
    @EstimatedCost DECIMAL(18, 2),
    @StartTime DATETIME,
    @EndTime DATETIME
AS
BEGIN
    SET NOCOUNT ON;

    -- Check if the task is assigned to the employee
    IF EXISTS (
        SELECT 1 FROM Tasks 
        WHERE TaskId = @TaskId AND AssignedTo = @EmployeeId
    )
    BEGIN
        UPDATE Tasks
        SET 
            TaskTitle = @TaskTitle,
            Description = @Description,
            TypeId = @TypeId,
            StatusId = @StatusId,
            PriorityId = @PriorityId,
            EstimatedTime = @EstimatedTime,
            EstimatedCost = @EstimatedCost,
            StartTime = @StartTime,
            EndTime = @EndTime
        WHERE TaskId = @TaskId;

        PRINT 'Task updated successfully.';
    END
    ELSE
    BEGIN
        PRINT 'You are not authorized to update this task.';
    END
END;
