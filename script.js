let login=document.getElementById("login")
let email=document.getElementById("email")
let meeting=document.getElementById("meeting")
let mesg=document.getElementById("message")
let btn=document.getElementById("btn")
 btn.addEventListener("click",()=>{
    setTimeout(()=>{
      login.innerText="login successfully"  
    },1000);
    setTimeout(()=>{
      email.innerText="new Emails"  
    },2000);
    setTimeout(()=>{
      meeting.innerText="Meeting in 10 Minutes"  
    },3000);
    setTimeout(()=>{
      mesg.innerText="New Message"  
    },4000);
 })
 