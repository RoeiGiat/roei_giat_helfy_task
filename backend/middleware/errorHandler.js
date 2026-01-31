module.exports = (err, req, res, next) => {
  console.error(err); // For debugging
  res.status(err.status || 500).json({
    message: err.message || "Internal server error",
  });
};
