CREATE PROCEDURE sp_ManageProjectTaskHierarchy
    @Action NVARCHAR(10), -- 'INSERT', 'UPDATE', 'DELETE'
    
    -- Task Fields
    @TaskId INT = NULL,  -- Only required for UPDATE or DELETE
    @SprintId INT = NULL,
    @TaskTitle NVARCHAR(300) = NULL,
    @Description NVARCHAR(MAX) = NULL,
    @AssignedTo INT = NULL,
    @TypeId INT = NULL,
    @StatusId INT = NULL,
    @PriorityId INT = NULL,
    @EstimatedTime DECIMAL(10, 2) = NULL,
    @EstimatedCost DECIMAL(18, 2) = NULL,
    @StartTime DATETIME = NULL,
    @EndTime DATETIME = NULL
AS
BEGIN
    SET NOCOUNT ON;

    IF @Action = 'INSERT'
    BEGIN
        INSERT INTO Tasks (
            SprintId, TaskTitle, Description, AssignedTo,
            TypeId, StatusId, PriorityId,
            EstimatedTime, EstimatedCost, StartTime, EndTime
        )
        VALUES (
            @SprintId, @TaskTitle, @Description, @AssignedTo,
            @TypeId, @StatusId, @PriorityId,
            @EstimatedTime, @EstimatedCost, @StartTime, @EndTime
        );

        SELECT SCOPE_IDENTITY() AS NewTaskId;
    END

    ELSE IF @Action = 'UPDATE'
    BEGIN
        UPDATE Tasks
        SET 
            SprintId = ISNULL(@SprintId, SprintId),
            TaskTitle = ISNULL(@TaskTitle, TaskTitle),
            Description = ISNULL(@Description, Description),
            AssignedTo = ISNULL(@AssignedTo, AssignedTo),
            TypeId = ISNULL(@TypeId, TypeId),
            StatusId = ISNULL(@StatusId, StatusId),
            PriorityId = ISNULL(@PriorityId, PriorityId),
            EstimatedTime = ISNULL(@EstimatedTime, EstimatedTime),
            EstimatedCost = ISNULL(@EstimatedCost, EstimatedCost),
            StartTime = ISNULL(@StartTime, StartTime),
            EndTime = ISNULL(@EndTime, EndTime)
        WHERE TaskId = @TaskId;

        SELECT 'Updated Successfully' AS Result;
    END

    ELSE IF @Action = 'DELETE'
    BEGIN
        DELETE FROM Tasks
        WHERE TaskId = @TaskId;

        SELECT 'Deleted Successfully' AS Result;
    END
END;
