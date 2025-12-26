exports.home = (req, res) => {
  res.json({
    message: "Welcome to my Express.js backend API built using the MVC pattern."
  });
};
exports.about = (req, res) => {
  res.json({
    message:
      "This API is a beginner-friendly Express.js project demonstrating routing, controllers, and JSON handling."
  });
};
exports.contact = (req, res) => {
  res.json({
    contact: {
      email: "fira@gmail.com",
      phone: "+251989536877"
    }
  });
};
exports.getTime = (req, res) => {
  res.json({
    message: "Current server time",
    currentTime: new Date().toLocaleString()
  });
};
exports.echoData = (req, res) => {
  const data = req.body;
  if (!data || Object.keys(data).length === 0) {
    return res.status(400).json({
      error: "Request body must contain JSON data"
    });
  }
  res.status(200).json({
    message: "JSON data received successfully",
    receivedData: data
  });
};
