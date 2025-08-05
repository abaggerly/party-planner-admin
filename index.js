/**
 * @typedef Artist
 * @property {number} id
 * @property {string} name
 * @property {string} description
 * @property {string} imageUrl
 */

// === Constants ===
const BASE = "https://fsa-crud-2aa9294fe819.herokuapp.com/api";
const COHORT = "/2507-FTB-ET-WEB-FT"; // Make sure to change this!
const RESOURCE = "/events";
const API = BASE + COHORT + RESOURCE;

// === State ===
let events = [];
let selectedEvent;

/** Updates state with all artists from the API */
async function getevents() {
 try {
    const response = await fetch("https://fsa-crud-2aa9294fe819.herokuapp.com/api/2507-FTB-ET-WEB-FT/events");
    // console.log(response);
    const data = await response.json();
    events = data.data;
    console.log(events);

  } catch (error) {
    console.error(error);
  }
}getevents()



/** Updates state with a single artist from the API */
async function getEvent(id) {
  try {
    const response = await fetch(
      `https://fsa-crud-2aa9294fe819.herokuapp.com/api/2507-FTB-ET-WEB-FT/events/${id}`
    );
    const data = await response.json();
    const event = data.data;
    console.log(event);
    selectedEvent = event;
  } catch (error) {
    console.error(error);
  }
  render();
};




// === Components ===

/** Artist name that shows more details about the artist when clicked */
function EventListItem(event) {
  const $li = document.createElement("li");
  const $a = document.createElement("a");
  $a.href="#selected";
  $a.innerHTML = event.name;
  $a.addEventListener("click", function(){
    getEvent(event.id);
  })

  $li.append($a);
  return $li;


  // TODO
}

/** A list of names of all artists */
function EventList() {
  const $ul = document.createElement("ul");
  $ul.classList.add("details");
for (let event of events){
  const $li = EventListItem(event);
  $ul.append($li);

   
  }
  return $ul;
  // TODO return $ul;
}

/** Detailed information about the selected artist */
function EventDetails() {
  if (!selectedEvent) {
    const $p = document.createElement("p");

    $p.textContent = "Please select an Event to learn more.";

    return $p;
    
  }


  
  const $section = document.createElement("section");
  $section.classList.add("event");
  const $h3 = document.createElement("h3");
  const $h4 = document.createElement("h4");
  const $figure = document.createElement("figure");
  const $img = document.createElement("img");
  const $p = document.createElement("p");
   const $br = document.createElement("br");
  const $button = document.createElement("button");
  $button.innerHTML="Remove Event";
  $button.classList.add("btn");
  $button.classList.add("btn-danger");
  $button.type="submit";
  $button.addEventListener('click', () => { 
  if (selectedEvent) { 
    removeEvent(selectedEvent.id); 
  } else {
    console.warn('No Event selected to delete.');
  }
});


  $figure.textContent =`
  ${selectedEvent.location}`;
  $h4.textContent = `
  ${selectedEvent.date}`;
  $h3.textContent = `
  ${selectedEvent.name}
  ${selectedEvent.id}`;
  $p.textContent = selectedEvent.description;
  $figure.append($br,$button);
  $section.append($h3);
  $section.append($p);
  $section.append($h4);
  $section.append($figure);
  


return $section;

   
  }
const submitObj = async (obj) => {
  try {
    const response = await fetch(
      "https://fsa-crud-2aa9294fe819.herokuapp.com/api/2507-FTB-ET-WEB-FT/events",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(obj),

      }
    );
    console.log(response);
    const data = await response.json();
    console.log(data);
    return data.data;
  } catch (error) {}
};

const submitNewEvent = async (e) => {
  e.preventDefault();

  console.log("In submit function");
  console.log(e);
  console.log(e.target);
  console.log(e.target[0].value);
  console.log(e.target[1].value);
  console.log(e.target[2].value);
  console.log(e.target[3].value);

  const formData = new FormData(e.target);
  const name = formData.get("name");
  const date = formData.get("date");
  const isoDate = new Date(date).toISOString();

  console.log(isoDate);
  
  
  const obj = {
    name: e.target[0].value,
    description: e.target[1].value,
    date: isoDate,
    location: e.target[3].value,
  };
  const data = await submitObj(obj);
  console.log(data);
  window.location.reload(); 

};

async function removeEvent(id) {
  try {
    const response = await fetch(`https://fsa-crud-2aa9294fe819.herokuapp.com/api/2507-FTB-ET-WEB-FT/events/${id}`, { 
      method: 'DELETE', 
      headers: { 'Content-Type': 'application/json' }
    }); 

    if (!response.ok) {
      throw new Error('Network response was not ok'); 
    }

    console.log('Event deleted successfully!'); 
    selectedEvent = null; 
    window.location.reload(); 
  } catch (error) {
    console.error('Error deleting Event:', error); 
  }
}

// === Render ===
function render() {
  const $app = document.querySelector("#app");
  $app.innerHTML = `
    <h1>Event Planner</h1>
    <main>
      <section>
        <h2>Upcoming Parties</h2>
        <EventList></EventList>
        <h3> Add a new Event</h3>
        <form id ="NewEventForm">
  <div class="form-group">
    <label for="name">Name</label>
    <input type="text" class="form-control" name="name" required>
 
  </div>

  <div class="form-group">
    <label for="description">Description</label>
    <input type="text" class="form-control"  name="description" required>

  </div>
   <div class="form-group">
    <label for="date">Date</label>
    <input type="date" id="myDateInput" class="form-control" name="date" required />
  </div>
  <div class="form-group">
    <label for="location">Location</label>
    <input type="text" class="form-control"  name="location" required>

  </div>
  <br>
  <button type="submit" class="btn btn-primary">Submit</button>
</form>
      </section>
      <section id="selected">
        <h2>Event Details</h2>
        <EventDetails></EventDetails>
      </section>
    </main>
  `;

  $app.style.margin = "0 auto";
  const $form = document.querySelector("form");
  $form.addEventListener("submit", submitNewEvent);
  $app.querySelector("EventList").replaceWith(EventList());
  $app.querySelector("EventDetails").replaceWith(EventDetails());
}

async function init() {
  await getevents();
  render();
}

init();
