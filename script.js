// DATE & TIME
const dt = document.getElementById("datetime");

if(dt){
    function updateTime(){
        dt.innerHTML = new Date().toLocaleString();
    }
    updateTime();
    setInterval(updateTime,1000);
}

// REGISTRATION
let registrations = [];
let total = 0;

const form = document.getElementById("registerForm");

if(form){
    form.addEventListener("submit", function(e){
        e.preventDefault();

        let name = document.getElementById("name").value.trim();
        let email = document.getElementById("email").value.trim();
        let mobile = document.getElementById("mobile").value.trim();
        let regno = document.getElementById("regno").value.trim();
        let event = document.getElementById("event").value;
        let ptype = document.getElementById("ptype").value;
        let teamName = document.getElementById("teamName").value.trim();
        let teamSize = document.getElementById("teamSize").value;

        let msg = document.getElementById("message");

        const regPattern = /^[A-Z]{2}[0-9]{3}$/;

        if(name.length < 3){
            showError("Enter valid name");
            return;
        }

        if(!email.includes("@")){
            showError("Invalid email");
            return;
        }

        if(!/^[0-9]{10}$/.test(mobile)){
            showError("Invalid mobile number");
            return;
        }

        if(!regPattern.test(regno)){
            showError("Registration number format: AB123");
            return;
        }

        if(event === ""){
            showError("Select event");
            return;
        }

        if(event === "Quiz"){
            showError("This event is closed");
            return;
        }

        if(ptype === ""){
            showError("Select participation type");
            return;
        }

        if(ptype === "Team"){
            if(teamName === ""){
                showError("Enter team name");
                return;
            }

            if(teamSize < 2 || teamSize > 4){
                showError("Team size must be 2 to 4");
                return;
            }
        }

        let duplicate = registrations.find(r =>
            r.regno === regno && r.event === event
        );

        if(duplicate){
            showError("Duplicate registration");
            return;
        }

        registrations.push({name,regno,event});

        total++;
        document.getElementById("count").innerHTML = total;

        msg.className = "success";
        msg.innerHTML = "Registration Successful!";

        let participant = document.createElement("div");
        participant.innerHTML = `
            <strong>${name}</strong><br>
            Reg No: ${regno}<br>
            Event: ${event}<br>
            Type: ${ptype}
        `;

        document.getElementById("participants")
        .appendChild(participant);

        form.reset();

        function showError(text){
            msg.className = "error";
            msg.innerHTML = text;
        }
    });
}

// FEEDBACK
let ratings = [];

const feedbackForm = document.getElementById("feedbackForm");

if(feedbackForm){

    feedbackForm.addEventListener("submit", function(e){

        e.preventDefault();

        let name = document.getElementById("fname").value.trim();
        let reg = document.getElementById("freg").value.trim();
        let event = document.getElementById("fevent").value;
        let rating = document.getElementById("rating").value;
        let comments = document.getElementById("comments").value.trim();

        let msg = document.getElementById("feedbackMessage");

        if(name === ""){
            error("Enter name");
            return;
        }

        if(!/^[A-Z]{2}[0-9]{3}$/.test(reg)){
            error("Invalid registration number");
            return;
        }

        if(event === ""){
            error("Select event");
            return;
        }

        if(rating === ""){
            error("Select rating");
            return;
        }

        if(comments.length < 20){
            error("Comments must contain 20 characters");
            return;
        }

        msg.className = "success";
        msg.innerHTML = "Feedback Submitted Successfully";

        ratings.push(Number(rating));

        let avg = ratings.reduce((a,b)=>a+b,0)/ratings.length;

        document.getElementById("avgRating")
        .innerHTML = avg.toFixed(1);

        let div = document.createElement("div");

        div.innerHTML = `
            <strong>${name}</strong><br>
            Event: ${event}<br>
            Rating: ${rating}/5<br>
            Comments: ${comments}
        `;

        document.getElementById("feedbackSummary")
        .appendChild(div);

        feedbackForm.reset();

        function error(text){
            msg.className = "error";
            msg.innerHTML = text;
        }
    });
}