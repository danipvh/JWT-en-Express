const jwt = require('jsonwebtoken');

module.exports = function auth(req, res, next) {
  const hdr = req.headers.authorization || '';
  const [type, token] = hdr.split(' ');

  // validar formato Bearer
  if (type !== 'Bearer' || !token) {
    return res.status(401).json({
      ok: false,
      mensaje: 'Token requerido'
    });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);

    // guardamos info del usuario
    req.user = payload;

    next();
  } catch (error) {
    return res.status(401).json({
      ok: false,
      mensaje: 'Token inválido o expirado'
    });
  }
};