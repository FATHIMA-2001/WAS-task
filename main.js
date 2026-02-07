document.addEventListener("DOMContentLoaded", function(){

    document.getElementById("Form" ).addEventListener("submit", function(e){
        e.preventDefault();

        let destination = document.getElementById("destination").value;
        let leavedate = document.getElementById("leavedate").value;
        let returndate = document.getElementById("returndate").value;
        let age = document.getElementById("age").value;

        if(destination == ""){
            alert("Please choose a destination");
            return;
        }
         if(leavedate == ""){
            alert("Please enter  date");
            return;
        }
        if(returndate == ""){
                    alert("Please enter return date");
                    return;
                }
        if(age == ""){
                    alert("Please enter your age");
                    return;
                }


        if(destination && leavedate && returndate && age){
            alert("SUCCESS")
        }
    });

    document.getElementById("Form2" ).addEventListener("submit", function(e){
        e.preventDefault();

        let destinations = document.getElementById("destinations").value;
        let leavedate2 = document.getElementById("leavedate2").value;
        let returndate2 = document.getElementById("returndate2").value;

        if(destinations == ""){
            alert("Please choose a destination");
            return;
        }
         if(leavedate2 == ""){
            alert("Please enter  date");
            return;
        }
        if(returndate2 == ""){
                    alert("Please enter return date");
                    return;
                }
      

        if(destinations && leavedate2 && returndate2 ){
            alert("SUCCESS")
        }
    });

});
