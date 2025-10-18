import { poolPromise } from '../dataBase/db.js';

const createTestAdmin = async () => {
  try {
    const db = await poolPromise;
    
    // Check if user exists
    const checkResult = await db.request()
      .input('Email', 'jane@example.com')
      .execute('sp_GetEmployeeByEmail');

    if (checkResult.recordset.length === 0) {
      // Insert new admin user
      await db.request()
        .input('FullName', 'Jane Doe')
        .input('Email', 'jane@example.com')
        .input('Password', 'pass123')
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
        .input('Password', 'pass123')
        .execute('sp_UpdateEmployeePassword');
      
      console.log('Test admin user password updated successfully');
    }
  } catch (error) {
    console.error('Error creating test admin:', error);
  }
};

createTestAdmin(); 