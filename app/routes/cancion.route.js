module.exports = app => {
    const canciones = require("../controllers/cancion.controller.js");
    var router = require("express").Router();
    
    router.post("/create/", canciones.create);
    
    router.get("/", canciones.findAll);
    // Retrieve all published Client
    router.get("/status", canciones.findAllStatus);
    // Retrieve a single Client with id
    router.get("/:id", canciones.findOne);
    // Update a Client with id
    router.put("/update/:id", canciones.update);
    // Delete a Client with id
    router.delete("/delete/:id", canciones.delete);
    // Delete all Cliente
    router.delete("/delete/", canciones.deleteAll);
    // Podemos utilizar como una ocpion app.use("EndPoint",router" para simplicar el URI
    // Ej.  http://localhost:Puerto/api/cliente/
    app.use("/api/cancion", router);
};