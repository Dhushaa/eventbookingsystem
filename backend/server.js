const express = require('express');
const cors = require('cors');
const db = require('./db');
const bodyParser = require('body-parser');
const signupRoutes = require('./routes/signupRoutes'); 
const loginRoutes = require('./routes/loginRoute');  // fixed here
const adminRoute = require('./routes/adminRoute');
const addRoute = require('./routes/addRoute');
const eventRoutes = require('./routes/eventRoute');
const paymentRoutes = require('./routes/paymentRoute');

const app = express();

app.use(cors());
app.use(express.json());
app.use(bodyParser.json());
app.use('/api', signupRoutes);
app.use('/api', loginRoutes);

app.use('/api', eventRoutes);

app.use('/api', paymentRoutes);
app.use('/api', adminRoute);

app.use('/api', addRoute);
app.use('/api/admin', adminRoute);



const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
