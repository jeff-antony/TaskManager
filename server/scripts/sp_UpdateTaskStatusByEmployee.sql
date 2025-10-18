IF EXISTS (SELECT * FROM sys.objects WHERE type = 'P' AND name = 'UpdateTaskStatusByEmployee')
    DROP PROCEDURE UpdateTaskStatusByEmployee
GO

CREATE PROCEDURE UpdateTaskStatusByEmployee
    @EmployeeId INT,
    @TaskId INT,
    @StatusId INT, -- 1 = In Progress, 2 = Completed, 3 = To Do
    @CompletedTime DATETIME = NULL
AS
BEGIN
    SET NOCOUNT ON;

    -- Allow only 'In Progress' (1) or 'Completed' (2) status
    IF @StatusId NOT IN (1, 2)
    BEGIN
        RAISERROR('Invalid status update. Only In Progress (1) or Completed (2) statuses are allowed.', 16, 1);
        RETURN;
    END

    -- Ensure the task is assigned to this employee
    IF EXISTS (
        SELECT 1 FROM Tasks 
        WHERE TaskId = @TaskId AND AssignedTo = @EmployeeId
    )
    BEGIN
        UPDATE Tasks
        SET StatusId = @StatusId,
            CompletedTime = CASE 
                WHEN @StatusId = 2 AND @CompletedTime IS NOT NULL THEN @CompletedTime
                WHEN @StatusId = 2 AND @CompletedTime IS NULL THEN GETDATE()
                WHEN @StatusId = 1 THEN NULL
                ELSE CompletedTime
            END
        WHERE TaskId = @TaskId;

        SELECT 'Task status updated successfully.' AS Message;
    END
    ELSE
    BEGIN
        RAISERROR('You are not authorized to update this task.', 16, 1);
    END
END;
