document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("trackingForm");
  const input = document.getElementById("trackingId");
  const result = document.getElementById("result");
  const loading = document.getElementById("loading");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const trackingId = input.value.trim();

    if (!trackingId) {
      result.innerHTML = "<p class='error-msg'>⚠️ Please enter a tracking number.</p>";
      return;
    }

    result.innerHTML = "";
    loading.classList.remove("hidden"); // show spinner

    try {
      const response = await fetch(`/track/${encodeURIComponent(trackingId)}`);
      loading.classList.add("hidden"); // hide spinner

      if (!response.ok) {
        result.innerHTML = "<p class='error-msg'>❌ Shipment not found. Please check your tracking number.</p>";
        return;
      }

      const shipment = await response.json();
const status = shipment.status?.toLowerCase() || "";
let step = 1;
if (status.includes("picked")) step = 1;
else if (status.includes("transit")) step = 2;
else if (status.includes("delivered")) step = 3;

result.innerHTML = `
  <div class="result-card fade-in">
    <h3>Shipment Found ✅</h3>
    <div class="progress-container">
      <div class="progress-step ${step >= 1 ? 'active' : ''}">Picked Up</div>
      <div class="progress-step ${step >= 2 ? 'active' : ''}">In Transit</div>
      <div class="progress-step ${step >= 3 ? 'active' : ''}">Delivered</div>
    </div>
    <p><strong>Tracking Number:</strong> ${shipment.tracking}</p>
    <p><strong>Sender:</strong> ${shipment.sender}</p>
    <p><strong>Receiver:</strong> ${shipment.receiver}</p>
    <p><strong>Status:</strong> ${shipment.status}</p>
    <p><strong>Security Level:</strong> ${shipment.securityLevel}</p>
    ${shipment.lastUpdated ? `<p><strong>Last Updated:</strong> ${shipment.lastUpdated}</p>` : ""}
  </div>

      `;
    } catch (error) {
      loading.classList.add("hidden");
      result.innerHTML = "<p class='error-msg'>⚠️ Unable to connect to the tracking server.</p>";
    }
  });
});