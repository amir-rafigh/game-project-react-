export let isLogin=()=>{
    if(document.cookie==="username=amir_rafigh , password=011010") return true;
    else{
        return false
    }
}