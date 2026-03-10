// for a persistent connection between user and server
// used in : 
// chat applications, live notifications , multiplayer online games , live dashboards,




// socket.emit() : server talks only to that socket
// socket.emit("event", data) server --- socket A ---- user A


//socket.broadcast.emit() : talk to everyone except the sender
// socket.broadcast.emit("event", data) user A sends --- SERVER --- recieved by user B and user C 


//io.emit() : broadcast to everyone 
//io.emit("event", data)   SERVER --- ALL USERS


// user A sends a message : socket.emit('message', 'hello')
// server recieves : socket.on('message', (msg)=>{}) the msg is hello
// server broadcasts it : io.emit('abc',msg)
// all clients recieve : socket.on("abc",(data)=>{


// .emit() = triggers an event , its like speaking into a phone
// .on() = listens for an event and runs code when it happens. like someone waiting for a phonecall or announcement
// .listen() = starts the server and waits for connections , like opening a shop and waiting for customers
// emit() sends the event, on() catches those events



import app from './src/app.js' //extension reqd in es6 


import {createServer} from 'http' //importing built-in http module of node 
// Browser → "Mujhe website do"
// Server → "Yeh lo website"          createServer's jobs is to make servers


import {Server} from 'socket.io'  // server class of socket io says Socket.IO ka server engine lao
// Socket.IO = realtime communication system
//realtime communication between client and server


const httpServer= createServer(app)
//socket needs a server object which is not there in an express app,
//  hence we wrapping app inside our server here


const io= new Server(httpServer, {/* */})
// io : socket-io server which is connected on top of http server
// now http server will do both things, normal http reqs & realtime connections
//io = entire socket server
//socket = connection of one specific user


// io.on 'connection' says : 
// whenever a browser makes a connection , run this function :  (socket)=>{}


    io.on('connection', (socket)=>{ //socket is an object that represents connection of a specific user
// STEP 1 - SERVER STARTS AND LISTENS  

    console.log('new connection created')

// STEP 2 - CLIENT CODES socket.emit('message','hello'), SOCKET IS LISTENING VIA .on()
    socket.on('message',(msg)=>{ // server is listening to an event called message 
        
        console.log('user fired msg event')
        console.log(msg)// msg variable will have the data of the message user sent i.e 'hello'
        
// STEP 4 - SERVER BORADCASTS        
        io.emit('abc' , msg)
// io = entire socket server
// emit = send event
// "abc" = event name
// msg = data being sent

// TO SEND TO A PARTICULAR USER : io.to(socketId).emit("abc", msg)
// TO SEND TO ALL EXCEPT SENDER : socket.broadcast.emit()
    })

})

httpServer.listen(3000, ()=>{
    console.log('server running on port 3000')
})






