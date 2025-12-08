import express from 'express';

import bcrypt from 'bcrypt'

// db connection
import conn from './db/config.js'

// models

import User from './models/User.js'

const app = express();

app.use(express.json());

const port = 6000;

app.get('/users', async (req, res) => {
    
    try {
        const users = await User.findAll();
        return res.status(200).json(users)

    } catch (err){
        return res.status(500).json({message: `Houve um erro: ${err}`})
    }
   
})

app.post('/users/add', async (req, res) => {

    const {email, password} = req.body;

    if(!email){
        return res.status(400).json({message: "O campo e-mail é obrigatório!"})
    }

    if(!password){
        return res.status(400).json({message: "O campo senha é obrigatório!"})
    }

    const searchUser = User.findOne({where: {email: email}})

    if(searchUser){
        return res.status(409).json({message: "E-mail já cadastrado!"})
    }

    const salt =  bcrypt.genSaltSync(12)

    const passwordHash = bcrypt.hashSync(password, salt)

    const user = {
        email,
        password: passwordHash
    }

    try {
        await User.create(user)

        return res.status(201).json({message: "Usuário criado com sucess!"})

    } catch (err){
        return res.status(500).json({message: `Houve um erro: ${err}`})

    }
})

conn.sync().then(() => {
    console.log('Conectou ao banco de dados!')

    app.listen(port, () => {
        console.log(`Servidor rodando na porta: ${port} 🚀🚀🚀`)
    })
})