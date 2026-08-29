const messageInput = document.getElementById('inputbox');
const form = document.getElementById('form');

const socket = new WebSocket("wss://chat-0fyr.onrender.com")

socket.addEventListener("open", () => {
    console.log("CONNECTED ");
});

socket.addEventListener("error", (e) => {
    console.log("WEBSOCKET ERROR", e);
});

socket.addEventListener("close", () => {
    console.log("WEBSOCKET CLOSED");
});
socket.addEventListener("message",(e)=>{
   console.log(e)
   displayMessage(e.data);
})


form.addEventListener('submit',e => {
    e.preventDefault();
    const messageContent = messageInput.value;
    messageInput.value = ""

    if(messageContent === "")return
    socket.send(messageContent);

});

function displayMessage(message){
    const div = document.createElement("div");
    div.classList.add("message")
    div.textContent = message;
    document.getElementById('screen').appendChild(div);
    
}

