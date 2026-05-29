// Injects the 8x8 widget into the real Zoho CRM pages
(function () {
  console.log("8x8 Zoho Simulation Chrome Extension active!");

  // Create the floating phone button
  const phoneBtn = document.createElement("div");
  phoneBtn.innerHTML = "📞";
  phoneBtn.style.position = "fixed";
  phoneBtn.style.bottom = "80px";
  phoneBtn.style.right = "20px";
  phoneBtn.style.width = "48px";
  phoneBtn.style.height = "32px";
  phoneBtn.style.background = "#fff";
  phoneBtn.style.border = "1px solid #e0e0e0";
  phoneBtn.style.borderRadius = "4px";
  phoneBtn.style.display = "flex";
  phoneBtn.style.alignItems = "center";
  phoneBtn.style.justifyContent = "center";
  phoneBtn.style.fontSize = "16px";
  phoneBtn.style.cursor = "pointer";
  phoneBtn.style.boxShadow = "0 2px 6px rgba(0, 0, 0, 0.15)";
  phoneBtn.style.zIndex = "999998";
  phoneBtn.style.transition = "transform 0.1s ease";

  // Create the widget panel
  const widgetPanel = document.createElement("div");
  widgetPanel.style.position = "fixed";
  widgetPanel.style.bottom = "60px";
  widgetPanel.style.right = "20px";
  widgetPanel.style.width = "360px";
  widgetPanel.style.height = "650px";
  widgetPanel.style.background = "#fff";
  widgetPanel.style.border = "1px solid #ddd";
  widgetPanel.style.borderRadius = "8px";
  widgetPanel.style.display = "none";
  widgetPanel.style.flexDirection = "column";
  widgetPanel.style.boxShadow = "0 10px 40px rgba(0,0,0,0.2)";
  widgetPanel.style.overflow = "hidden";
  widgetPanel.style.zIndex = "999999";

  // Create the iframe pointing to the Netlify hosted 8x8 widget
  const iframe = document.createElement("iframe");
  iframe.src = "http://127.0.0.1:5501/index.html";
  iframe.style.width = "100%";
  iframe.style.height = "100%";
  iframe.style.border = "none";
  iframe.style.background = "#fff";

  // Assemble the elements
  widgetPanel.appendChild(iframe);
  document.body.appendChild(phoneBtn);
  document.body.appendChild(widgetPanel);

  // Toggle widget visibility when clicking the phone button
  phoneBtn.addEventListener("click", () => {
    if (widgetPanel.style.display === "none") {
      widgetPanel.style.display = "flex";
      phoneBtn.style.transform = "scale(0.9)";
    } else {
      widgetPanel.style.display = "none";
      phoneBtn.style.transform = "scale(1)";
    }
  });
})();
