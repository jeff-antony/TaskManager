import sql from 'mssql';
import { poolPromise } from '../dataBase/db.js';
import jwt from 'jsonwebtoken';

export const login = async (req, res) => {
  const { email, password } = req.body;
  console.log('Login attempt:', { email }); // Debug log

  try {
    const db = await poolPromise;
    const result = await db.request()
      .input('Email', sql.NVarChar(100), email)
      .execute('sp_GetEmployeeByEmail');

    const employee = result.recordset[0];
    console.log('Employee found:', employee ? 'Yes' : 'No'); // Debug log

    if (!employee) {
      console.log('No employee found with email:', email); // Debug log
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // Direct password comparison
    if (password !== employee.Password) {
      console.log('Password mismatch'); // Debug log
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // Create JWT token
    const token = jwt.sign(
      { 
        id: employee.Id,
        email: employee.Email,
        roleId: employee.RoleId 
      },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '30d' }
    );

    res.json({
      id: employee.Id,
      email: employee.Email,
      fullName: employee.FullName,
      roleId: employee.RoleId,
      token
    });

  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};
