const User = require('../models');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

class UserController {
  static async login(req, res) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({ message: 'email e password são obrigatórios' });
      }

      const user = await User.findOne({ where: { email } });

      if (!user) {
        return res.status(401).json({ message: 'Credenciais inválidas' });
      }

      const isPasswordValid = await bcrypt.compare(password, user.password);

      if (!isPasswordValid) {
        return res.status(401).json({ message: 'Credenciais inválidas' });
      }

     
      //assinatura do token com id e email do usuário, e expiração de 1 hora
      const token = jwt.sign(
        { sub: user.id, email: user.email },
        secret,
        { expiresIn: process.env.JWT_EXPIRATION }
      );
      process.env.JWT_SECRET;
      return res.status(200).json({
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email
        }
      });
    } catch (error) {
      return res.status(500).json({ message: 'Erro ao realizar login', error: error.message });
    }
  }

  static async listUsers(_req, res) {
    try {
      const users = await User.findAll({
        attributes: { exclude: ['password'] }
      });
      return res.status(200).json(users);
    } catch (error) {
      return res.status(500).json({ message: 'Erro ao listar usuários', error: error.message });
    }
  }

  static async getUserById(req, res) {
    try {
      const { id } = req.params;
      const user = await User.findByPk(id, {
        attributes: { exclude: ['password'] }
      });

      if (!user) {
        return res.status(404).json({ message: 'Usuário não encontrado' });
      }

      return res.status(200).json(user);
    } catch (error) {
      return res.status(500).json({ message: 'Erro ao buscar usuário', error: error.message });
    }
  }

  static async createUser(req, res) {
    try {
      const { name, email, password } = req.body;

      if (!name || !email || !password) {
        return res.status(400).json({ message: 'name, email e password são obrigatórios' });
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      const user = await User.create({ name, email, password: hashedPassword });
      return res.status(201).json({
        id: user.id,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt
      });
    } catch (error) {
      return res.status(500).json({ message: 'Erro ao criar usuário', error: error.message });
    }
  }

  static async updateUser(req, res) {
    try {
      const { id } = req.params;
      const { name, email, password } = req.body;

      const user = await User.findByPk(id);

      if (!user) {
        return res.status(404).json({ message: 'Usuário não encontrado' });
      }

      if (!name && !email && !password) {
        return res.status(400).json({ message: 'Informe ao menos name, email ou password para atualizar' });
      }

      let newPassword = user.password;
      if (password) {
        newPassword = await bcrypt.hash(password, 10);
      }

      await user.update({
        name: name ?? user.name,
        email: email ?? user.email,
        password: newPassword
      });

      return res.status(200).json({
        id: user.id,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt
      });
    } catch (error) {
      return res.status(500).json({ message: 'Erro ao atualizar usuário', error: error.message });
    }
  }

  static async deleteUser(req, res) {
    try {
      const { id } = req.params;
      const user = await User.findByPk(id);

      if (!user) {
        return res.status(404).json({ message: 'Usuário não encontrado' });
      }

      await user.destroy();
      return res.status(204).send();
    } catch (error) {
      return res.status(500).json({ message: 'Erro ao remover usuário', error: error.message });
    }
  }
}

module.exports = UserController;
