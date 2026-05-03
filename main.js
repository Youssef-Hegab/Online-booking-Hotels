// Start Button Up
let upbtn = document.querySelector(".up");
window.addEventListener("scroll",function(){
    if(window.scrollY >= 600 ){
        upbtn.style.display="block";
    }else{
        upbtn.style.display="none";
    }
});
upbtn.addEventListener("click",function(){
    window.scrollTo({
        left:0,
        top:0,
        behavior:"smooth"
    })
});
// End Button Up







//Start Reserve Room
let reserveRooms = document.querySelectorAll("#reserveRoom");
let checkout = document.querySelector("#checkout");
let payforRoomBtn = document.querySelector("#pay");
let totalPrice = document.querySelector(".tatPrice");
let calcPrice = document.querySelector(".calcPrice");

checkout.style.display = "none";

reserveRooms.forEach((btn,i) => {

    btn.addEventListener("click", function () {
        if(i === 1)
        {
            calcPrice.innerText="1 night x $220/night";
            totalPrice.innerText="$220";
            totalPrice.style.color="#f2b00a";
            // payforRoomBtn.style.backgroundColor="#f2b00a";
        }else{
            totalPrice.innerText="$190";
            totalPrice.style.color="#fff";
            calcPrice.innerText="1 night x $190/night";
        }
        checkout.style.display = "block";
    });
});

payforRoomBtn.addEventListener("click", function () {
    alert("Congratulations for Reserve Room");
});

//End Reserve Room

