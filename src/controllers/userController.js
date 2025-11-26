let users = require("../data/users")

exports.getAll = (req, res) => {
  res.json(users)
}

exports.getOne = (req, res) => {
  const user = users.find(u => u.id === Number(req.params.id))
  if (!user) return res.status(404).json({ error: "Usuário não encontrado" })
  res.json(user)
}

exports.create = (req, res) => {
  const newUser = {
    id: users.length + 1,
    nome: req.body.nome,
    idade: req.body.idade,
    profissao: req.body.profissao
  }

  users.push(newUser)
  res.status(201).json(newUser)
}

exports.update = (req, res) => {
  const user = users.find(u => u.id === Number(req.params.id))
  if (!user) return res.status(404).json({ error: "Usuário não encontrado" })

  user.nome = req.body.nome
  user.idade = req.body.idade
  user.profissao = req.body.profissao

  res.json(user)
}

exports.patch = (req, res) => {
  const user = users.find(u => u.id === Number(req.params.id))
  if (!user) return res.status(404).json({ error: "Usuário não encontrado" })

  const fields = Object.keys(req.body)

  fields.forEach(field => {
    user[field] = req.body[field]
  })

  res.json(user)
}

exports.delete = (req, res) => {
  const id = Number(req.params.id)
  users = users.filter(u => u.id !== id)
  res.json({ message: "Usuário removido" })
}
