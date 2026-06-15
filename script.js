let trips = JSON.parse(localStorage.getItem("trips")) || [];

function saveTrips(){
    localStorage.setItem("trips", JSON.stringify(trips));
}

function addTrip(){

    const country = document.getElementById("country").value;
    const startDate = document.getElementById("startDate").value;
    const endDate = document.getElementById("endDate").value;
    const notes = document.getElementById("notes").value;

    if(country === ""){
        alert("Введіть країну або місто");
        return;
    }

    trips.push({
        country,
        startDate,
        endDate,
        notes
    });

    saveTrips();
    showTrips();

    document.getElementById("country").value = "";
    document.getElementById("startDate").value = "";
    document.getElementById("endDate").value = "";
    document.getElementById("notes").value = "";
}

function deleteTrip(index){
    trips.splice(index,1);
    saveTrips();
    showTrips();
}

function showTrips(){

    const tripList = document.getElementById("tripList");
    const search = document.getElementById("search").value.toLowerCase();

    tripList.innerHTML = "";

    trips.forEach((trip,index)=>{

        if(trip.country.toLowerCase().includes(search)){

            tripList.innerHTML += `
            <div class="trip">
                <h3>${trip.country}</h3>
                <p>Початок: ${trip.startDate}</p>
                <p>Кінець: ${trip.endDate}</p>
                <p>${trip.notes}</p>

                <button class="delete" onclick="deleteTrip(${index})">
                Видалити
                </button>
            </div>
            `;
        }
    });
}

showTrips();