const express = require('express');
const app = express();

const port = 3000;

app.use(express.json());

const db =[];

app.get("/", (req, res) => {
    res.send("API do Agregador de Links. Acesse /api/:username para ver os links.");
});

app.post("/api/user", (req, res) => {
    const novoUsuario = req.body;

    if(!novoUsuario.username || !novoUsuario.links){
        return res.status(400).json({error: 'Username e links são obrigatorios.'});
    }

    const usuarioExistente = db.find(user => user.username==novoUsuario.username);
    if(usuarioExistente){
        return res.status(409).json({error: 'Este usuario já existe.'});
    }

    db.push(novoUsuario);
    console.log("Banco de dados atualizado:", db);

    res.status(201).json(novoUsuario);
});

app.get("/api/:username", (req, res) =>{
    const {username} = req.params;
    const usuario = db.find(user => user.username == username);

    if(!usuario){
        return res.status(404).json({error: 'Usuario não encontrado.'});
    }

    res.status(200).json(usuario);
});

app.put("/api/:username", (req, res) => {
    const {username} = req.params;

    const {links} = req.body;

    if(!links){
        return res.status(400).json({error: "Links são obrigatorios para atualizar."});
    }


    const usuarioEncontrado = db.findIndex(user => user.username == username);

    if(!usuarioEncontrado == -1){
        return res.status(404).json({error: "Usuario nao encontrado"});
    }

    db[usuarioEncontrado].links = links;

    console.log(`Links de ${username} atualizados`);

    res.status(200).json(db[usuarioEncontrado]);

})

app.delete("/api/:username", (req, res) => {
    const {username} = req.params;

    const usuarioEncontrado = db.findIndex(user => user.username == username);

    if(usuarioEncontrado == -1){
        return res.status(404).json({error:"Usuario nao encontrado"});
    }

    db.splice(usuarioEncontrado, 1);

    console.log(`Usuario ${username} deletado`);

    res.status(204).send();
})

app.delete("/api/:username/links", (req, res) =>{
    const {username} = req.params;
    const {title} = req.body;

    if(!title){
        return res.status(400).json({error: 'A propriedade "title" é obrigatoria para deletar o link.'});
    }

    const usuarioEncontrado = db.findIndex(user => user.username == username);

    if(usuarioEncontrado == -1){
        return res.status(404).json("Usuario nao encontrado");
    }
    const linksSize = db[usuarioEncontrado].links.length;
    const linksAtualizados = db[usuarioEncontrado].links.filter(link => link.title !== title);
    if(linksSize === linksAtualizados.length){
        return res.status(404).json({error: "Link nao encontrado"});
    }

    db[usuarioEncontrado].links = linksAtualizados;
    console.log(`Links de ${username} atualizados`);
    return res.status(200).json(db[usuarioEncontrado]);

})

app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
});
