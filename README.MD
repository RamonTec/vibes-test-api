# Proyecto API REST – Products

Este repositorio contiene una **API REST** desarrollada como parte de una prueba técnica.  
El objetivo es exponer un servicio para listar productos, aplicando **tipos (Types)**, **saneamiento de datos**, **testing** y **buenas prácticas de arquitectura**.

---

## 📋 Descripción del Proyecto
La API permite realizar operaciones sobre productos:

- Crear un nuevo producto.  
- Listar todos los productos.  
- Obtener un producto por ID.

Se implementó un **router dedicado (`/api/v1/products`)** y middlewares para saneamiento y validación de la data entrante.

---

## 🛠️ Tecnologías Utilizadas
- **Lenguaje:** TypeScript 
- **Framework:** Node.js + Express  
- **Base de datos:** MongoDB.
- **Validación y Saneamiento:** express-validator 
- **Testing:** Jest / Supertest  
- **Tipado:** TypeScript + Interfaces  

---

## 📄 Decisiones Técnicas y Aclaraciones

Para el desarrollo de esta api se considero agregar la carpeta services para buscar a separar responsabilidades, por ejemplo
tenemos el endpoint /products, /products/:id, post para crear productos y ambos van a estar en el mismo archivo router que le corresponde por dominio, 
se agrego la carpeta services/products.service.ts para manajear logica de negocio y que la logica de negocio o consultas a base de datos no se manejen directamente en el router.
Se considero el uso de MODELS para la creacion de esquemas de base de datos, se uso el ORM Mongoose para manejar la base de datos.

Considero que si me falto agregar otras cosas pero por temas de tiempo, igual forma, si esta la posibilidad de que las pueda agregar y a medida de que se agreguen esos
cambios ir haciendo PR para evaluar flujos con GIT.

---

## 📄 Decisiones de Arquitectura

---

## 🧹 Saneamiento y Validación

Se aplica middleware para garantizar la calidad de la data:

name: requerido, tipo string

price: requerido, tipo number, mayor que 0.

---

## 📄 Licencia

Este proyecto fue desarrollado como prueba técnica y no está destinado a producción.

---

## 🚀 Instalación y Ejecución
Clonar el repositorio y correr en local:

```bash
# Clonar el repositorio
git clone https://github.com/usuario/api-products.git

# Entrar al directorio
cd api-products

# Instalar dependencias
npm install

# Compilar TypeScript
npm run build

# Ejecutar en desarrollo
npm run dev

# Ejecutar en producción
npm start
