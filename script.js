const openSidebar = document.querySelector(".open-sidebar");
const sideBar = document.querySelector(".sidebar");
const closeSidebar = document.querySelector(".close-sidebar");


    openSidebar.addEventListener("click", () => {
      sideBar.style.visibility = "visible";   
})

closeSidebar.addEventListener("click",function(){
    sideBar.style.visibility = "hidden"; 
})


document.addEventListener("click", function (event){
    if(!event.composedPath().includes(sideBar) &&
        !event.composedPath().includes(openSidebar)
){
    sideBar.style.visibility = "hidden"; 

}
})
