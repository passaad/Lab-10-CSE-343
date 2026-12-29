const mongoose = require('mongoose');
const app = require('./app');

const port = process.env.PORT || 5000;
const uri = process.env.MONGO_URI;

const databaseConnect = async () => {
  try {
    await mongoose.connect(uri);
    console.log('Successful Connection to MongoDB');
  } catch (error) {
    console.log(error);
  }
};

databaseConnect();

app.listen(port, "0.0.0.0", () => {
  console.log(`Server running on ${port}`);
});