function calculateAge(){

    let birthDate = document.getElementById("birthDate").value;

    let birth = new Date(birthDate);
    let today = new Date();

    let years = today.getFullYear() - birth.getFullYear();
    let months = today.getMonth() - birth.getMonth();
    let days = today.getDate() - birth.getDate();

    if(days < 0){
        months--;
        days += 30;
    }

    if(months < 0){
        years--;
        months += 12;
    }

    document.getElementById("result").innerHTML =
        years + " Years " +
        months + " Months " +
        days + " Days";
}