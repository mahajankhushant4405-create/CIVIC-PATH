const data = {
  birth: [
    {
      name: "Birth Certificate Registration",
      documents: ["Hospital certificate", "Parents' ID proof", "Address proof"],
      steps: [
        "Visit the municipal website",
        "Fill the birth registration form",
        "Upload documents",
        "Submit application",
        "Download certificate"
      ]
    }
  ],

  marriage: [
    {
      name: "Marriage Registration",
      documents: ["ID proofs", "Marriage photos", "Witness details"],
      steps: [
        "Open marriage portal",
        "Fill details",
        "Upload documents",
        "Book appointment",
        "Receive certificate"
      ]
    }
  ],

  job: [
    {
      name: "Employment Registration",
      documents: ["Aadhaar", "Educational certificates"],
      steps: [
        "Visit employment portal",
        "Create account",
        "Upload details",
        "Submit form"
      ]
    }
  ],

  retirement: [
    {
      name: "Pension Application",
      documents: ["Service record", "Bank details", "ID proof"],
      steps: [
        "Login to pension portal",
        "Fill pension form",
        "Upload documents",
        "Submit application"
      ]
    }
  ]
};

let currentEvent = "";

function showServices(event) {
  currentEvent = event;
  document.getElementById("home").classList.add("hidden");
  document.getElementById("services").classList.remove("hidden");

  document.getElementById("eventTitle").innerText =
    event.charAt(0).toUpperCase() + event.slice(1) + " Services";

  const list = document.getElementById("serviceList");
  list.innerHTML = "";

  data[event].forEach((service, index) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `<h3>${service.name}</h3>`;
    card.onclick = () => showDetails(index);
    list.appendChild(card);
  });
}

function showDetails(index) {
  document.getElementById("services").classList.add("hidden");
  document.getElementById("details").classList.remove("hidden");

  const service = data[currentEvent][index];
  document.getElementById("serviceName").innerText = service.name;

  const docList = document.getElementById("documents");
  docList.innerHTML = "";
  service.documents.forEach(doc => {
    const li = document.createElement("li");
    li.innerText = doc;
    docList.appendChild(li);
  });

  const stepList = document.getElementById("steps");
  stepList.innerHTML = "";
  service.steps.forEach(step => {
    const li = document.createElement("li");
    li.innerText = step;
    stepList.appendChild(li);
  });
}

function goHome() {
  document.getElementById("services").classList.add("hidden");
  document.getElementById("home").classList.remove("hidden");
}

function backToServices() {
  document.getElementById("details").classList.add("hidden");
  document.getElementById("services").classList.remove("hidden");
}
