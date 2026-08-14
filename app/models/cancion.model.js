module.exports = (sequelize, Sequelize) => {

    const Cancion = sequelize.define("cancion", {
        nombre: {
            type: Sequelize.STRING
        },
        descripcion: {
            type: Sequelize.STRING
        },
        duracion: {
            type: Sequelize.STRING
        },
        extencion: {
            type: Sequelize.STRING
        },
        
        album: {
            type: Sequelize.STRING
        },
        aniodelanzamiento:{
            type: Sequelize.STRING
        },
        
        carnet:{
            type: Sequelize.STRING
        }
    
    });
    return Cancion;
};