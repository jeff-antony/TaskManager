IF EXISTS (SELECT * FROM sys.objects WHERE type = 'P' AND name = 'sp_InsertSprint')
    DROP PROCEDURE sp_InsertSprint
GO

CREATE PROCEDURE sp_InsertSprint
    @ModuleId INT,
    @SprintName NVARCHAR(200),
    @StartDate DATE,
    @EndDate DATE,
    @Status INT = 0  -- Default status: 0
AS
BEGIN
    SET NOCOUNT ON;

    INSERT INTO Sprints (
        ModuleId,
        SprintName,
        StartDate,
        EndDate,
        Status,
        SysTime
    )
    VALUES (
        @ModuleId,
        @SprintName,
        @StartDate,
        @EndDate,
        @Status,
        GETDATE()
    );

    -- Return the newly created sprint ID
    SELECT SCOPE_IDENTITY() AS SprintId;
END 