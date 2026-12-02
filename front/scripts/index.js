async function criar (){
    const id = document.getElementById('id').value
    const produto = document.getElementById('produto').value
    const tipo_de_movimentacao = document.getElementById('tipo_de_movimentacao').value
    const quantidade = document.getElementById('quantidade').value
    const responsavel = document.getElementById('responsavel').value
    
    const response = await fetch(
        'http://localhost:3000/cadastro/produtos',
        {
            method: "POST",
            headers:{
                "content-Type" : "application/json"
            },
            body: JSON.stringify({ id, produto, tipo_de_movimentacao, quantidade, responsavel })
        }
    )
    const data = await response.json()

    console.log(data)
    const resultado = document.getElementById('resultado')
    resultado.innerText = data.message
}

async function buscartodos (){
    // puxar os dados para exibir com um get listando todos os cadastros
    //fetch
    const response = await fetch('http://localhost:3000/listar/produtos')
    const data = await response.json()

    const lista = document.getElementById("listaprodutos")
    lista.innerHTML = ""

    // transforma isso em uma tabela 
    data.produtos.forEach(produto =>{
        const li = document.createElement("li")
        li.innerText = "ID: " + produto.id + "Produto: " + produto.produto + "Tipo de Movimentação: " + produto.tipo_de_movimentacao + "Quantidade: " + produto.quantidade + "Responsável: " + produto.responsavel
        lista.appendChild(li)
    }

    );

    console.log(data)
}


function alterar (){
    
}
async function deletar (){
    const id = document.getElementById("id").value

    const response = await fetch("http://localhost:3000/deletar/produtos/" + id,{
        method: "DELETE"
    })
    const data = await response.json()
    
    const resultado = document.getElementById('resultado')
    resultado.innerText = data.message

    buscartodos()
}

async function alterar(){
    const id = document.getElementById("id").value
    const produto = document.getElementById("produto").value
    const tipo_de_movimentacao = document.getElementById("tipo_de_movimentacao").value
    const quantidade = document.getElementById("quantidade").value
    const responsavel = document.getElementById("responsavel").value

    const response = await fetch("http://localhost:3000/atualizar/produtos/" + id,{
        method: "PUT",
        headers:{
                "content-Type" : "application/json"
            },
        body: JSON.stringify({ produto, tipo_de_movimentacao, quantidade, responsavel })
    }  )
    const data = await response.json()
    const resultado = document.getElementById("resultado")
    resultado.innerText = data.message

    buscartodos()
}
