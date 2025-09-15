// ==UserScript==
// @name         Galxe Auto Task Clicker
// @namespace    http://tampermonkey.net/
// @version      1.2
// @description  Otomatis klik task belum selesai di Galxe
// @match        https://app.galxe.com/*
// @grant        none
// @run-at       document-idle
// ==/UserScript==

(function () {
  'use strict';

  let isRunningTask = false;
  let exitDialogObserver = null;
  let panelCreated = false;

  function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
  
  function clickAllRefreshButtons() {
  const buttons = document.querySelectorAll('button');
  buttons.forEach(btn => {
    const svg = btn.querySelector('svg');
    if (svg) btn.click();
  });
  console.log("🔁 Semua tombol refresh diklik.");
}
  async function clickUnverifiedTasks() {
  const taskTexts = ["Like @", "Retweet", "Visit", "Have", "Join", "Follow @", "Tweet Bullish", "Quote"];
  const containers = Array.from(document.querySelectorAll("div[data-state='closed']"))
    .filter(container => {
      const taskText = container.textContent;
      const matchText = taskTexts.some(text => taskText.includes(text));
      const isVerified = container.querySelector("svg.text-success") || container.querySelector("div.bg-success");
      const hasClickable = container.querySelector(".cursor-pointer");
      return matchText && !isVerified && hasClickable;
    });

  console.log(`🔍 ${containers.length} task belum selesai.`);

  let wasStopped = false;

  for (let i = 0; i < containers.length; i++) {
    if (!isRunningTask) {
      wasStopped = true;
      break;
    }

    const clickable = containers[i].querySelector(".cursor-pointer");
    if (!clickable) continue;

    const originalWindowOpen = window.open;
    window.open = () => null;

    clickable.scrollIntoView({ behavior: "smooth", block: "center" });
    clickable.click();
    console.log(`✅ Klik task #${i + 1}`);
    await sleep(2500 + Math.random() * 2500);
    window.open = originalWindowOpen;
  }

  isRunningTask = false;

  if (wasStopped) {
    console.warn("🛑 Proses dihentikan.");
    return;
  }

  clickAllRefreshButtons();
  alert("🎉 Semua task selesai.");
}

  function stopAll() {
    isRunningTask = false;
    if (exitDialogObserver) exitDialogObserver.disconnect();
  }

  function observeCaptcha() {
    const intervalId = setInterval(() => {
      const geetestBox = document.querySelector(".geetest_box");
      const style = geetestBox && window.getComputedStyle(geetestBox);
      const visible = geetestBox &&
        geetestBox.offsetParent !== null &&
        geetestBox.offsetHeight > 100 &&
        geetestBox.offsetWidth > 100 &&
        style.display !== "none" &&
        style.visibility !== "hidden" &&
        style.opacity !== "0";

      if (visible) {
        console.warn("🛑 CAPTCHA terdeteksi!");
        isRunningTask = false;
        clearInterval(intervalId);
        alert("⚠️ CAPTCHA terdeteksi! Coba lagi nanti.");
      }

      if (!isRunningTask) clearInterval(intervalId);
    }, 800);
  }

  function autoCloseExitDialog() {
    exitDialogObserver = new MutationObserver(() => {
      const dialog = document.querySelector('div[role="dialog"]');
      const continueDiv = dialog?.querySelector('div.cursor-pointer.text-center');

      if (dialog && continueDiv) {
        continueDiv.click();
      }
    });

    exitDialogObserver.observe(document.body, {
      childList: true,
      subtree: true
    });
  }
  
  function createControlPanel() {
    if (panelCreated) return;
    panelCreated = true;

    const panel = document.createElement("div");
    panel.id = "galxe-task-panel";
    panel.style.position = "fixed";
    panel.style.top = "100px";
    panel.style.right = "20px";
    panel.style.backgroundColor = "#000";
    panel.style.border = "1px solid #ccc";
    panel.style.padding = "10px";
    panel.style.zIndex = "9999";
    panel.style.borderRadius = "10px";
    panel.style.boxShadow = "0 0 10px rgba(0,0,0,0.2)";
    panel.innerHTML = `
      <button id="startTask" style="margin: 5px;">▶️ Start</button>
      <button id="stopAll" style="margin: 5px;">🛑 Stop</button>
    `;
    document.body.appendChild(panel);

    document.getElementById("startTask").addEventListener("click", async () => {
      if (isRunningTask) return;
      isRunningTask = true;
      observeCaptcha();
	  autoCloseExitDialog();
      await clickUnverifiedTasks();
    });

    document.getElementById("stopAll").addEventListener("click", stopAll);
  }

  const observer = new MutationObserver(() => {
    if (!document.getElementById("galxe-task-panel")) {
      console.log("🔁 Re-create panel karena hilang...");
      panelCreated = false;
      createControlPanel();
    }
  });

  observer.observe(document.body, { childList: true, subtree: true });

  window.addEventListener("load", () => {
    setTimeout(createControlPanel, 2500);
  });
})();
