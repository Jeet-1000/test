// let userScore = 0;
// let compScore = 0;


function getdata(data , getnextdata){
    setTimeout(() => {
        console.log("data" , data)
        if(getnextdata){
            getnextdata()
        }
    }, 2000)
}

getdata(1,()=>{
    getdata(2 , ()=>{
        getdata(3)
    })
})


