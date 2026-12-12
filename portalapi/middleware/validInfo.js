module.exports = (req, res, next) => {
  const { email, password } = req.body;

  function validEmail(userEmail) {
    return /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(userEmail);
  }

  if (req.path === "/registerJanitor/register") {
    if (![email, password].every(Boolean)) {
      return res.status(401).json("Credenciales faltantes");
    } else if (!validEmail(email)) {
      return res.status(401).json("Email inválido");
    }
  } else if (req.path === "/login") {
    if (![email, password].every(Boolean)) {
      return res.status(401).json("Credenciales faltantes");
    } else if (!validEmail(email)) {
      return res.status(401).json("Email inválido");
    }
  }

  next();
};
