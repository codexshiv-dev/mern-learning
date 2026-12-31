let  dblclick= ()=>{

}
let box = document.querySelector(".box");
function click(){ 
box.addEventListener("hovver",()=>{
    box.style.backgroundColor = 'red';
})
}
let search = document.querySelector('input');
search.addEventListener("keydown",(e)=>{
    if (e.key == 'Enter')
    console.log("searching");

})
search.addEventListener("input",(e)=>{
    console.log(e.target.value);
})
search.addEventListener("change",(e)=>{
    console.log(e.target.value);
})

//keydown
//keyup;