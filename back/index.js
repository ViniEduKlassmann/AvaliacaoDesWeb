import express from 'express'
import Banco from './repository/index.js'
import cors from 'cors'

const app = express ()
app.use(express.json());
app.use(cors()) // usado para aplicar o cors!

app.post("/cadastro/produtos", (req, res) =>{
    const {id,produto,tipo_de_movimentacao, quantidade, 
        responsavel} = req.body;

    if( !id || !produto || !tipo_de_movimentacao || !quantidade || !responsavel ){
        res.send ({message: "Você deve preencher todos os dados!"})
        return
    }
    Banco.push({ id, produto, tipo_de_movimentacao, quantidade, responsavel })
    res.send({message: "Dados enviados com sucesso!"})
})

app.get("/listar/produtos", (req, res) => {
    res.json({produtos: Banco})
})

app.get("/listar/:id", (req, res) => {

    const produto = Banco.find(p => String(p.id) == String(req.params.id))

    if (!produto) {
        res.send({ message: "Produto não encontrado!" })
        return
    }

    res.json({ message: produto })
})

app.get("/listar/produtos/:id", (req, res) => {
    const id = req.params.id

    if(!id){
        res.send({message: "Você deve informar o id do produto!"})
        return
    }

    const produto = Banco.find( p => String(p.id) == String(id))
    if(!produto){
        res.send({message: "Produto não encontrado!"})
        return
    }
    res.json({message: produto})
})

app.put("/atualizar/produtos/:id", (req, res) => {
    const id = req.params.id
    const {produto, tipo_de_movimentacao, quantidade, responsavel} = req.body;
    const index = Banco.findIndex( produto => produto.id == id)
    
    if(index == -1){
        res.send({message: "Produto não encontrado!"})
        return
    }

    Banco[index].produto = produto
    Banco[index].tipo_de_movimentacao = tipo_de_movimentacao
    Banco[index].quantidade = quantidade
    Banco[index].responsavel = responsavel

    res.send({message: "Produto atualizado com sucesso!"})
})

app.delete("/deletar/produtos/:id", (req, res) => {
    const id = req.params.id

    if(!id){
        res.send ({message: "Produto não encontrado!"})
        return
    }
    const index = Banco.findIndex( produto => produto.id == id)

    if  (index == -1){
        res.send({message: "Produto não encontrado!"})
        return
    }

    Banco.splice(index, 1)
    res.send({message: "Produto deletado com sucesso!"})
})

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000")
})

