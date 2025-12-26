const express = require("express");
const apiRoutes = require("./routes/apiRoutes");
const notFound = require("./middleware/notFound");
const app = express();
const PORT = 3000;
app.use(express.json());
app.use("/api", apiRoutes);
app.use(notFound);
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
