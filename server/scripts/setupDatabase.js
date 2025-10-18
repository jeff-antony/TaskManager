import { poolPromise } from '../dataBase/db.js';
import bcrypt from 'bcryptjs';

const setupDatabase = async () => {
  try {
    const db = await poolPromise;
    
    // First, alter the password column
    console.log('Altering password column...');
    await db.request().execute('sp_AlterPasswordColumn');
    console.log('Password column altered successfully');

    // Now create the test admin user
    const hashedPassword = await bcrypt.hash('pass123', 10);
    
    // Check if user exists
    const checkResult = await db.request()
      .input('Email', 'jane@example.com')
      .execute('sp_GetEmployeeByEmail');

    if (checkResult.recordset.length === 0) {
      // Insert new admin user
      await db.request()
        .input('FullName', 'Jane Doe')
        .input('Email', 'jane@example.com')
        .input('Password', hashedPassword)
        .input('RoleId', 1)
        .input('MonthlySalary', 5000.00)
        .input('IsActive', 1)
        .input('Status', 1)
        .execute('sp_InsertEmployee');

      console.log('Test admin user created successfully');
    } else {
      // Update existing user's password
      await db.request()
        .input('Id', checkResult.recordset[0].Id)
        .input('Password', hashedPassword)
        .execute('sp_UpdateEmployeePassword');
      
      console.log('Test admin user password updated successfully');
    }

  } catch (error) {
    console.error('Error setting up database:', error);
  }
};

setupDatabase(); 