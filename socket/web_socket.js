const crypto = require('crypto');
const {generateRandomString}=require("./socket.service")

module.exports={
    registerOrderHandlers:(io,socket)=>{
       const randomString = generateRandomString();
       console.log("A user connected",randomString)
       socket.on('disconnect',()=>{
        console.log("user disconnected......")
       })
    },

    registerUserHandlers:(io,socket)=>{
        console.log("A user connected")
     }

    
}