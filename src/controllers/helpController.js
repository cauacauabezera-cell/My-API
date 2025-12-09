const getHelp = (req, res) => {
  const guide = {
    endpoints: [
      { method: "GET",    path: "/users",        desc: "Get all users" },
      { method: "GET",    path: "/users/:id",    desc: "Get one user" },
      { method: "POST",   path: "/users",        desc: "Create a new user" },
      { method: "PUT",    path: "/users/:id",    desc: "Replace a user" },
      { method: "PATCH",  path: "/users/:id",    desc: "Update part of a user" },
      { method: "DELETE", path: "/users/:id",    desc: "Delete a user" }
    ]
  }

  res.json(guide)
}

module.exports = { getHelp }
