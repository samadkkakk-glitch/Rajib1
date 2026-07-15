const express = require('express');
const app = express();
// রেলওয়ে বা যেকোনো সার্ভার যে পোর্ট দিবে, সেটা ব্যবহার করবে। না থাকলে ৩০০০।
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Bot is running!');
});

app.listen(port, () => {
  console.log(`Server is successfully running on port ${port}`);
});
