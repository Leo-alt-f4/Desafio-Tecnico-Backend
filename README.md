# Desafio Backend Node.js

Você recebeu este projeto com uma API Express já configurada, rotas expostas e dados em memória.

Seu objetivo é completar as funções marcadas com `TODO` no arquivo:

```text
src/services/licencasService.js
```

## Como Rodar

Instale as dependências:

```bash
npm install
```

Inicie a aplicação:

```bash
npm run dev
```

A API vai rodar em:

```text
http://localhost:3000
```

## Endpoints

### Health check

```text
GET /health
```

### Listar licenças

```text
GET /licencas
```

Filtros opcionais:

```text
GET /licencas?status=ativa
GET /licencas?produto=VMS Pro
GET /licencas?status=ativa&produto=VMS Pro
```

### Buscar licença por ID

```text
GET /licencas/:id
```

Exemplo:

```text
GET /licencas/1
```

### Licenças vencendo

```text
GET /licencas/vencendo?dias=30
```

Deve retornar apenas licenças ativas que vencem dentro do período informado.

Cada item retornado deve incluir o campo calculado `diasParaExpirar`.

### Resumo

```text
GET /resumo
```

Deve retornar:

```json
{
  "totalLicencas": 5,
  "porStatus": {
    "ativa": 3,
    "expirada": 1,
    "suspensa": 1
  },
  "receitaMensalAtiva": 4099.7
}
```

## O Que Implementar

Complete os seguintes pontos:

- filtro de licenças por `status` e `produto`;
- busca de licença por `id`;
- cálculo de licenças vencendo nos próximos dias;
- resumo com total, quantidade por status e receita mensal ativa.

As rotas já tratam ID inválido, licença não encontrada e parâmetro `dias` inválido.

## Regras

- Não use banco de dados.
- Não altere o array de licenças manualmente durante as requisições.
- Você pode criar funções auxiliares se achar necessário.
- Mantenha as respostas em JSON.

## Diferenciais

- adicionar filtro por `plano`;
- adicionar filtro por `renovacaoAuto`;
- ordenar licenças vencendo pela data de expiração;
- incluir percentual de uso dos canais;
- escrever testes automatizados.
