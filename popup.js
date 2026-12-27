const button = document.getElementById("toggleBtn");
const statusText = document.getElementById("status");
const rulesetId = "ad_rules";

async function updateInterface() {
    const data = await chrome.storage.local.get("isEnabled");
    const isEnabled = data.isEnabled !== false;

    statusText.textContent = isEnabled
        ? "Ad Blocker is ON"
        : "Ad Blocker is OFF";

    button.textContent = isEnabled ? "Turn OFF" : "Turn ON";
    button.classList.toggle("off", !isEnabled);
}

button.addEventListener("click", async () => {
    const data = await chrome.storage.local.get("isEnabled");
    const isEnabled = data.isEnabled !== false;

    if (isEnabled) {
        await chrome.declarativeNetRequest.updateEnabledRulesets({
            disableRulesetIds: [rulesetId]
        });
    } else {
        await chrome.declarativeNetRequest.updateEnabledRulesets({
            enableRulesetIds: [rulesetId]
        });
    }

    await chrome.storage.local.set({
        isEnabled: !isEnabled
    });

    await updateInterface();
});

updateInterface();

