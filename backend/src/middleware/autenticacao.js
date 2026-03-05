import jwt from "jsonwebtoken";

import dotenv from "dotenv";

dotenv.config();

export const verificarToken = (req, res, next) => {
  try {
    const header = req.headers["authorization"];
    const token = header && header.split(" ")[1];
    if (!token) {
      return res
        .status(401)
        .json({ message: "Token de autenticação não fornecido" });
    }
    const usuario = jwt.verify(token, process.env.JWT_SECRET);
    if (!usuario) {
      return res.status(401).json({ message: "Token de autenticação inválido" });
    }
    req.usuario = usuario; 
    next();
  } catch (error) {
    
  }
};
