
import * as sql from 'mssql';
import * as fs from 'fs';
const config = {
    user: 'YourUserName',
    password: 'YourPassword',
    server: 'YourServerAddress',
    port: 3423,
    database: 'YourDatabaseName',
    options: {
      trustServerCertificate: true,
      encrypt: true,
    }
  };

  export async function dbconnection():Promise<sql.ConnectionPool>{
    let pool;
    try {
        pool = await sql.connect(config);
        console.log('Connected to the database');
        return pool;
      } catch (error) {
        console.error('Error connecting to the database:', error);
      }finally{
        try {
          //await pool?.close();
          console.log('Connection closed');
        } catch (closeError) {
          console.error('Error closing the database connection:', closeError);
        }
      }
      return pool as unknown as sql.ConnectionPool;
  }

  export async function runQuery(){
    const sqlQuery = "SELECT * FROM YourTable";
    const result = await (await dbconnection())?.request().query(sqlQuery);
    if (result.recordset.length > 0) {
      for (const row of result.recordset) {
        //row.get("")
        await fs.promises.appendFile("filePath", JSON.stringify(row) + '\n', 'utf-8');
      }
    } else {
      console.log('No records');
    }
  }

  