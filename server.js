const express=require('express');
const app=express();

const PORT=3000;
app.use(express.json());
app.use(express.urlencoded({extended:true}));

let userdata=[];
app.get(('/signup'),function(req,res,next){
const {userEmail,password}=req.body;
// console.log(userEmail,password);
const user={
    userEmail,password
}
userdata.push(user);
res.send(userdata);
console.log(userdata);
});
app.get(('/login'),function(req,res,next){
    let isFound=false; 
const{Email,pass}=req.body;
for(var i=0;i<userdata.length;i++){
    if(Email === userdata[i].userEmail && pass === userdata[i].password){
        isFound=true;
        res.send("login sucessfully");
    }
}
if(isFound==false){
    res.send("Invalid Email");
}
})

app.listen(PORT, function(){
    console.log("server is running ")
})

