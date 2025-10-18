import sql from 'mssql';
import { poolPromise } from '../dataBase/db.js';

// CREATE (Insert)
export const addEmployee = async (req, res) => {

    
  const { FullName, Email, Password, RoleId, MonthlySalary, IsActive, Status } = req.body;

  try {
    const db = await poolPromise;
    await db.request()
      .input('FullName', sql.NVarChar(100), FullName)
      .input('Email', sql.NVarChar(100), Email)
      .input('Password', sql.NVarChar(20), Password)
      .input('RoleId', sql.Int, RoleId)
      .input('MonthlySalary', sql.Decimal(10, 2), MonthlySalary)
      .input('IsActive', sql.Bit, IsActive)
      .input('Status', sql.Int, Status)
      .execute('sp_InsertEmployee');
     console.log(db,"resutl");
     
    res.status(201).json({ message: 'Employee inserted successfully' });
  } catch (err) {
    console.error("Error inserting employee:", err);
    res.status(500).json({ error: err.message });
  }
};

// READ (Get all employees)
export const getAllEmployees = async (req, res) => {
  try {
    const db = await poolPromise;
    const result = await db.request()
    .execute('sp_GetAllEmployees');
    // console.log(result.recordset,"result getemp");
    
    res.status(200).json(result.recordset);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE
export const updateEmployee = async (req, res) => {
   const { Id } = req.params;
  const {  FullName, Email, Password, RoleId, MonthlySalary, IsActive, Status } = req.body;
  try {
    const db = await poolPromise;
    await db.request()
      .input('Id', sql.Int, Id)
      .input('FullName', sql.NVarChar(100), FullName)
      .input('Email', sql.NVarChar(100), Email)
      .input('Password', sql.NVarChar(20), Password)
      .input('RoleId', sql.Int, RoleId)
      .input('MonthlySalary', sql.Decimal(10, 2), MonthlySalary)
      .input('IsActive', sql.Bit, IsActive)
      .input('Status', sql.Int, Status)
      .execute('sp_UpdateEmployee');
      console.log("Updating employee:", {
  Id,
  FullName,
  Email,
  Password,
  RoleId,
  MonthlySalary,
  IsActive,
  Status,
});
    res.status(200).json({ message: 'Employee updated successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE
export const deleteEmployee = async (req, res) => {
  const { Id } = req.params;
  try {
    const db = await poolPromise;
    console.log(Id,"delete");
    
    await db.request()
      .input('Id', sql.Int, Id)
      .execute('sp_DeleteEmployee');

    res.status(200).json({ message: 'Employee deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get employees by role
export const getEmployeesByRole = async (req, res) => {
  const { roleId } = req.params;
  try {
    const db = await poolPromise;
    const result = await db.request()
      .input('RoleId', sql.Int, roleId)
      .execute('sp_GetEmployeesByRole');
    
    res.status(200).json(result.recordset);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
//------------------------------------------------------------

