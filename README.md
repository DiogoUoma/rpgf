# RPGF

Sistema fullstack para gerenciamento de campanhas e sessões de RPG.

O projeto permite que usuários criem uma conta, façam login e organizem histórias de RPG, registrando campanhas, sessões, datas e resumos das aventuras.

---

## Funcionalidades

- Cadastro de usuários
- Login com autenticação JWT
- Cadastro de campanhas/histórias
- Listagem de histórias do usuário
- Busca de histórias por nome
- Interface moderna em React
- API REST com Spring Boot

---

## Tecnologias utilizadas

### Frontend
- React
- React Router
- CSS

### Backend
- Java
- Spring Boot
- Spring Security
- JWT
- JPA / Hibernate
- MySQL

---

# Como rodar o projeto

## Backend

### Pré-requisitos
- Java 21+
- Maven
- MySQL

### Configuração do banco

Crie um banco MySQL:

```sql
CREATE DATABASE rpg_db;
```

Configure as variáveis no `application.properties`:

```properties
spring.datasource.username=SEU_USUARIO
spring.datasource.password=SUA_SENHA
SECRET_KEY=SUA_CHAVE
```

### Rodando o backend

Entre na pasta:

```bash
cd backend
```

Execute:

```bash
./mvnw spring-boot:run
```

O backend ficará disponível em:

```txt
http://localhost:8080
```

---

## Frontend

### Pré-requisitos
- Node.js
- npm

### Rodando o frontend

Entre na pasta:

```bash
cd frontend
```

Instale as dependências:

```bash
npm install
```

Execute o projeto:

```bash
npm run dev
```

O frontend ficará disponível em:

```txt
http://localhost:5173
```

---

## Estrutura do projeto

```txt
rpgf/
 ├── backend/
 ├── frontend/
 └── README.md
```

---

## Autor

Diogo Uoma
