let users = require("../data/users")

const getAll = (req, res) => {
  res.json(users)
}

const getOne = (req, res) => {
  const user = users.find(u => u.id === Number(req.params.id))
  if (!user) return res.status(404).json({ error: "Usuário não encontrado" })
  res.json(user)
}

const create = (req, res) => {
  const newUser = {
    id: users.length + 1,
    nome: req.body.nome,
    idade: req.body.idade,
    profissao: req.body.profissao
  }

  users.push(newUser)
  res.status(201).json(newUser)
}

const update = (req, res) => {
  const user = users.find(u => u.id === Number(req.params.id))
  if (!user) return res.status(404).json({ error: "Usuário não encontrado" })

  user.nome = req.body.nome
  user.idade = req.body.idade
  user.profissao = req.body.profissao

  res.json(user)
}

const patch = (req, res) => {
  const user = users.find(u => u.id === Number(req.params.id))
  if (!user) return res.status(404).json({ error: "Usuário não encontrado" })

  const fields = Object.keys(req.body)

  fields.forEach(field => {
    user[field] = req.body[field]
  })

  res.json(user)
}

const deleteOne = (req, res) => {
  const id = Number(req.params.id)
  users = users.filter(u => u.id !== id)
  res.json({ message: "Usuário removido" })
}

module.exports = { getAll, getOne, create, update, patch, delete: deleteOne }
