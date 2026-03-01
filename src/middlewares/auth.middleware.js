const jwt = require("jsonwebtoken");

async function authArtist(req, res, next) {
  const token = req.cookies.token;

  if (!token) {
    return res.staus(401).json({
      message: "Access Denied",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (decoded.role !== "artist") {
      return res.status(403).json({
        message: "Oops! you don't have access",
      });
    }

    req.user = decoded;

    next();
  } catch (e) {
    console.log(e);
    res.staus(401).json({
      message: "Access Denied",
    });
  }
}

async function authUser(req, res, next) {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({
      message: "Access Denied",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (decoded.role !== "user" ) {
      return res.status(403).json({
        message: "Oops! you don't have access",
      });
    }

    next();
  } catch (e) {
    console.log(e);
    res.status(401).json({
      message: "Access Denied",
    });
  }
}

module.exports = { authArtist, authUser };
