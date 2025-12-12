const express = require('express');
const app = express();
const port = 3000;

const mysql = require('mysql2');

// create the connection to database
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  database: 'justdial_db',
});

// Serve static files (like Bootstrap CSS from local or CDN if needed)
app.use(express.static('public'));

app.get('/', (req, res) => {
  res.send('Welcome to the Businesses Directory. Use the URL format /:cityname/:categoryname to view businesses.');
});

app.get('/page/:cityname/:categoryname', (req, res) => {
  const cityname = req.params.cityname;
  const categoryname = req.params.categoryname;

  const query = `
    SELECT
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
      c.city_name = ? AND bc.category_name = ?
  `;

    //object.method(aa1,aa2,aa3...)
    //connection.query('',[],()=>{})
    //connection.query('sql query', [param1,param2], (err, results, fields)=>{})
  connection.query(query, [cityname, categoryname], (err, results) => {
    if (err) {
      res.status(500).send('Database query failed');
      return;
    }

    // Render HTML page with Bootstrap table
    let html = `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Businesses in ${cityname} - ${categoryname}</title>
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">
      </head>
      <body>
        <div class="container mt-5">
          <h2 class="mb-4">Businesses in ${cityname} - ${categoryname}</h2>
          <table class="table table-striped table-bordered">
            <thead class="table-dark">
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Description</th>
                <th>Address</th>
                <th>City</th>
                <th>Category</th>
              </tr>
            </thead>
            <tbody>
    `;

    results.forEach(b => {
      html += `
        <tr>
          <td>${b.business_id}</td>
          <td>${b.business_name}</td>
          <td>${b.business_description}</td>
          <td>${b.business_address}</td>
          <td>${b.city_name}</td>
          <td>${b.category_name}</td>
        </tr>
      `;
    });

    html += `
            </tbody>
          </table>
        </div>
      </body>
      </html>
    `;

    res.send(html);
  });
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
