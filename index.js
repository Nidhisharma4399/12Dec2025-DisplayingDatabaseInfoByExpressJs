const express = require('express');
const app = express();
const port = 3000;  

const mysql = require('mysql2')

// create the connection to database
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  database: 'justdial_db',
});

app.get('/', (req, res) => {
  res.send('Welcome to the Businesses Directory. Use the URL format /:cityname/:categoryname to view businesses.');
});

app.get('/:cityname/:categoryname', (req, res) => {//dynamic routes
//object.method(aa1,aa2,aa3...)
//connection.query('',[],()=>{})
//connection.query('sql query', [param1,param2], (err, results, fields)=>{})
  connection.query(`SELECT
         b.business_id,
         b.business_name,
         b.business_description,
         b.business_address,
         c.city_name,
         bc.category_name
    FROM
         businesses_tbl b
    INNER JOIN
         businesscategories_tbl bc ON b.category_id = bc.category_id
    INNER JOIN
         cities_tbl c ON b.city_id = c.city_id
    WHERE
         c.city_name = '${req.params.cityname}'
    AND  bc.category_name = '${req.params.categoryname}'    `,(err, results, fields)=> {
    if (err) {
      res.status(500).send('Database query failed');
      return ;
    }
    res.json(results);
    });
});



app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});

