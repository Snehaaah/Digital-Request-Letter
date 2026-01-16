let requests = [];

function submitRequest() {
  const name = document.getElementById("name").value;
  const regno = document.getElementById("regno").value;
  const type = document.getElementById("type").value;
  const reason = document.getElementById("reason").value;

  if (!name || !regno || !type || !reason) {
    alert("Please fill all fields");
    return;
  }

  const request = {
    name,
    regno,
    type,
    reason,
    status: "Pending"
  };

  requests.push(request);
  displayRequests();

  alert("Request submitted!");
}

function displayRequests() {
  const container = document.getElementById("requests");
  container.innerHTML = "";

  requests.forEach((req, index) => {
    container.innerHTML += `
      <div class="request">
        <b>${req.name}</b> (${req.regno})<br>
        Type: ${req.type}<br>
        Reason: ${req.reason}<br>
        Status: <b>${req.status}</b><br>

        <button class="approve" onclick="updateStatus(${index}, 'Approved')">Approve</button>
        <button class="reject" onclick="updateStatus(${index}, 'Rejected')">Reject</button>
      </div>
    `;
  });
}

function updateStatus(index, status) {
  requests[index].status = status;
  displayRequests();
}
