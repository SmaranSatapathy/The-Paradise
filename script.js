const  greet=document.getElementById("greeting")
const name=document.getElementById("fname")

let salutation=""
const hr=new Date().getHours()

const dialog=document.getElementById("dialogue_section")

let caller="";
document.querySelectorAll("input[name='gender']").forEach(radio => {
    radio.addEventListener("change", () => {
         caller = (radio.value === "male") ? "Mr." : "Ms.";
    });
});

// SUBMISSION OF THE FORM
document.querySelector(".form").addEventListener("submit",function(e){
    e.preventDefault()
    dialog.style.display="flex"
    const details=document.getElementById("form_details")
    const fname=document.getElementById("fname").value
    const lname=document.getElementById("lname").value
    const phone=document.getElementById("phone").value
    const date=document.getElementById("date").value
    const time=document.getElementById("time").value
    const people=document.getElementById("people").value
    let [hr,min]=time.split(":")
    const time_postfix=hr<12?"A.M":"P.M"
    
    details.innerHTML=`${caller} ${fname} ${lname} <br> Phone Number: ${phone}<br> Reservation for: ${people} people <br> Booking Date: ${date}  at ${time} ${time_postfix}`
})

// time
if(hr>=4 && hr<12) salutation="Good Morning"
else if(hr>=12 && hr<17) salutation="Good Afternoon"
else if(hr>=17 && hr<22) salutation="Good Evening"

// LIVE GREETING IN FORM
document.getElementById("fname").addEventListener("input",(e)=>{
    greet.textContent=`${salutation} ${caller} ${e.target.value}`
})

// Booking Confirmation
function confirmBooking()
{
    alert("Booking Confirmed!! Returning to home page")
    window.location.href="index.html"
}

// Closing the dialog box
function closeDialog(){
    dialog.style.display="none"
}

// RESET BUTTON
document.getElementById("clear").addEventListener("click",()=>{
    document.querySelectorAll("input").forEach(x=>{
        if(x.type==="radio")
            x.checked=false
        else
            x.value=""
    })
})

document.getElementById("return").addEventListener("click",()=>{
    window.location.href="index.html"
})