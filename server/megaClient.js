const { Storage } = require('megajs');

// Initialize MEGA storage client
const megaStorage = new Storage({
  email: process.env.MEGA_EMAIL,
  password: process.env.MEGA_PASSWORD
});

const connectMega = () => {
  return new Promise((resolve, reject) => {
    megaStorage.on('ready', () => {
      console.log('Connected to MEGA cloud storage');
      resolve(megaStorage);
    });
    megaStorage.on('error', (err) => {
      console.error('MEGA connection error:', err);
      reject(err);
    });
  });
};

module.exports = { megaStorage, connectMega };
