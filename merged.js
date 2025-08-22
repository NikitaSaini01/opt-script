// --- Flickerlessly code ---
  //flikerlessly code
(window.Flickerlessly = window.Flickerlessly || {}),
(function (t) {
  "use strict";
  var i = function (t, n, a, o) {
      var i = "atNodeInserted" + t,
        r = [],
        e = ["", "-moz-", "-webkit-", "-ms-", "-o-"];
      e.forEach(function (t, e) {
        r.push(
          "@" + t + "keyframes " + i + " {from {opacity:0.99} to {opacity:1}}"
        );
      }),
        r.push(n + "{"),
        e.forEach(function (t, e) {
          r.push(
            t + "animation-duration:0.001s;" + t + "animation-name:" + i + ";"
          );
        }),
        r.push("}");
      var s = document.getElementsByTagName("head")[0];
      if (s) {
        var c = document.createElement("style");
        c.setAttribute("type", "text/css"),
          c.styleSheet
            ? (c.styleSheet.cssText = r.join("\n"))
            : c.appendChild(document.createTextNode(r.join("\n"))),
          s.insertBefore(c, s.firstChild);
      }
      var l = function (t) {
        if (t.animationName === i && "object" == typeof t.target) {
          var e =
            !0 === o ||
            (!1 === o && null === t.target.getAttribute("data-flk-success"));
          u("('" + n + "') ready! Execute: " + e, t.target),
            "function" == typeof a && e
              ? (t.target.setAttribute("data-flk-success", i), a(t.target, u))
              : u("Won't Callback", e, a);
        }
      };
      ["animationstart", "MSAnimationStart", "webkitAnimationStart"].forEach(
        function (t, e) {
          document.addEventListener(t, l, !1);
        }
      );
    },
    u = function () {
      Array.prototype.unshift.call(arguments, "FLK:"),
        console.info.apply(this, arguments);
    },
    r = Math.floor(1e3 * Math.random() + 1);
  t.onReady = function () {
    for (var t = 0; t < arguments.length; t++) {
      var e = arguments[t],
        n = e.selector,
        a = e.success || null,
        o = e.persist || !1;
      i(r++, n, a, o);
    }
  };
})(Flickerlessly);
  
(function(){
    // Inject CSS
    const style = document.createElement('style');
    style.textContent = `.xfinity-modal-overlay-test {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.5);
    display: none;
    justify-content: center;
    align-items: center;
    z-index: 10000;
    padding: 20px;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
}

.xfinity-modal-test {
    background: white;
    border-radius: 12px;
    max-width: 1095px;
    width: 100%;
    position: relative;
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
    overflow: hidden;
    max-height: 90vh;
    overflow-y: auto;
}

.xfinity-modal-header {
    padding: 32px 32px 24px 32px;
    text-align: center;
    position: relative;
}

.xfinity-close-btn {
    position: absolute;
    top: 16px;
    right: 16px;
    background: none;
    border: none;
    font-size: 24px;
    color: #666;
    cursor: pointer;
    width: 32px;
    height: 32px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    transition: background-color 0.2s;
}

.xfinity-close-btn:hover {
    background-color: #f5f5f5;
}

.xfinity-modal-title {
    font-size: 20px;
    font-weight: 700;
    color: #333;
    line-height: 1.3;
    margin-bottom: 0;
    max-width: 420px;
    margin-left: auto;
    margin-right: auto;
}

.xfinity-modal-body {
    padding: 2rem;
    background: #f4f3f3; 
    margin: 2rem 4rem;
    border-radius: 11px;
}

.xfinity-subtitle {
    font-size: 18px;
    font-weight: 700;
    color: #333;
    text-align: center;
    margin-bottom: 28px;
    line-height: 1.4;
}

.xfinity-features {
    display: flex;
}

.xfinity-feature {
    display: flex;
    align-items: flex-start;
    gap: 7px;
    text-align: left;
}

.xfinity-feature-icon {
    width: 20px;
    height: 20px;
    flex-shrink: 0;
    display: flex;
    justify-content: center;
    background: #f8f9fa;
    border-radius: 8px;
    margin-top: 3px;
}

.xfinity-feature-icon svg {
    width: 20px;
    height: 20px;
    color: #555;
}

.xfinity-feature-content {
    flex: 1;
    min-width: 0;
}

.xfinity-feature-title {
    font-size: 14px;
    font-weight: 600;
    color: #333;
    margin-bottom: 6px;
    line-height: 1.3;
}

.xfinity-feature-description {
    font-size: 12px;
    color: #666;
    line-height: 1.4;
    margin: 0;
}

.xfinity-modal-actions {
    padding: 0 32px 32px 32px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
}

.xfinity-btn-primary {
    background: #7B2CBF;
    color: white;
    border: none;
    padding: 14px 24px;
    border-radius: 8px;
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
    transition: background-color 0.2s;
    line-height: 1.4;
}

.xfinity-btn-primary:hover {
    background: #6A1B9A;
}

.xfinity-btn-secondary {
    background: none;
    color: #7B2CBF;
    border: none;
    padding: 14px 24px;
    border-radius: 8px;
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
    transition: background-color 0.2s;
    line-height: 1.4;
}

.xfinity-btn-secondary:hover {
    background: #f8f5ff;
}

.xfinity-disclaimer {
    padding: 0 32px 24px 32px;
    text-align: center;
    font-size: 11px;
    color: #888;
    line-height: 1.4;
}

/* Basic styles for demo page */
.main-content {
    padding: 2rem;
    text-align: center;
}

.main-content button {
    background: #7B2CBF;
    color: white;
    border: none;
    padding: 12px 24px;
    border-radius: 8px;
    font-size: 16px;
    cursor: pointer;
    margin-top: 1rem;
}

.main-content button:hover {
    background: #6A1B9A;
}

/* Mobile Responsive Styles */
@media (max-width: 640px) {
    .xfinity-modal-overlay-test {
        padding: 16px;
        align-items: flex-start;
        padding-top: 40px;
    }

    .xfinity-modal-test {
        max-width: 100%;
        width: 100%;
        max-height: calc(100vh - 80px);
    }

    .xfinity-modal-header {
        padding: 24px 24px 20px 24px;
    }

    .xfinity-modal-body {
        padding: 1.5rem;
        margin: 1.5rem 1.5rem;
    }

    .xfinity-modal-actions {
        padding: 0 24px 24px 24px;
    }

    .xfinity-disclaimer {
        padding: 0 24px 20px 24px;
    }

    .xfinity-modal-title {
        font-size: 18px;
        line-height: 1.3;
    }

    .xfinity-subtitle {
        font-size: 15px;
        margin-bottom: 24px;
    }

    .xfinity-features {
        gap: 20px;
        margin-bottom: 24px;
        flex-direction: column;
    }

    .xfinity-feature {
        gap: 14px;
    }

    .xfinity-feature-icon {
        width: 36px;
        height: 36px;
    }

    .xfinity-feature-icon svg {
        width: 18px;
        height: 18px;
    }

    .xfinity-feature-title {
        font-size: 15px;
        margin-bottom: 4px;
    }

    .xfinity-feature-description {
        font-size: 13px;
    }

    .xfinity-btn-primary,
    .xfinity-btn-secondary {
        padding: 12px 20px;
        font-size: 14px;
        width: 100%;
    }

    .xfinity-disclaimer {
        font-size: 10px;
    }
}

/* Extra small screens */
@media (max-width: 480px) {
    .xfinity-modal-overlay-test {
        padding: 12px;
        padding-top: 30px;
    }

    .xfinity-modal-test {
        max-height: calc(100vh - 60px);
    }

    .xfinity-modal-header {
        padding: 20px 20px 16px 20px;
    }

    .xfinity-modal-body {
        padding: 1.25rem;
        margin: 1.25rem 1.25rem;
    }

    .xfinity-modal-actions {
        padding: 0 20px 20px 20px;
    }

    .xfinity-disclaimer {
        padding: 0 20px 16px 20px;
    }

    .xfinity-modal-title {
        font-size: 17px;
    }

    .xfinity-subtitle {
        font-size: 14px;
        margin-bottom: 20px;
    }

    .xfinity-features {
        gap: 18px;
        margin-bottom: 20px;
    }

    .xfinity-feature {
        gap: 12px;
    }

    .xfinity-feature-icon {
        width: 32px;
        height: 32px;
    }

    .xfinity-feature-icon svg {
        width: 16px;
        height: 16px;
    }

    .xfinity-feature-title {
        font-size: 14px;
    }

    .xfinity-feature-description {
        font-size: 12px;
    }
}`;
    document.head.appendChild(style);

    // Inject HTML
    const container = document.createElement('div');
    container.innerHTML = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Xfinity Modal</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
  <div class="xfinity-modal-overlay-test" id="xfinityModalOverlayTest">
    <div class="xfinity-modal-test" id="xfinityModalTest">
        <div class="xfinity-modal-header">
            <button class="xfinity-close-btn" onclick="window.closeXfinityModal()">×</button>
            <h2 class="xfinity-modal-title">You're continuing without your included Unlimited mobile line. Are you sure?</h2>
        </div>

        <div class="xfinity-modal-body">
            <h3 class="xfinity-subtitle">Switching to Xfinity Mobile is easy</h3>
            
            <div class="xfinity-features">
                <div class="xfinity-feature">
                    <div class="xfinity-feature-icon">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                            <path d="M6.62 10.79c1.44 2.83 3.76 5.15 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                        </svg>
                    </div>
                    <div class="xfinity-feature-content">
                        <div class="xfinity-feature-title">Keep your number</div>
                        <div class="xfinity-feature-description">If you don't want a new number you can easily transfer your current number.</div>
                    </div>
                </div>

                <div class="xfinity-feature">
                    <div class="xfinity-feature-icon">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                        </svg>
                    </div>
                    <div class="xfinity-feature-content">
                        <div class="xfinity-feature-title">Get up to $500 back to switch</div>
                        <div class="xfinity-feature-description">Help pay off your old contract with up to $500 back via virtual prepaid card.</div>
                    </div>
                </div>

                <div class="xfinity-feature">
                    <div class="xfinity-feature-icon">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                            <path d="M17 2H7c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM7 4h10v1H7V4zm0 15V7h10v12H7z"/>
                        </svg>
                    </div>
                    <div class="xfinity-feature-content">
                        <div class="xfinity-feature-title">Bring your phone or shop deals</div>
                        <div class="xfinity-feature-description">Keep the phone you love or find great deals on the latest devices.</div>
                    </div>
                </div>
            </div>
        </div>

        <div class="xfinity-modal-actions">
            <button class="xfinity-btn-primary" onclick="window.addMobileLineXfinity()">Add included Unlimited mobile line</button>
            <button class="xfinity-btn-secondary" onclick="window.continueInternetOnlyXfinity()">Continue with internet only</button>
        </div>

        <div class="xfinity-disclaimer">
            Xfinity Internet is required for Xfinity Mobile.<br>
            Line limitations apply. Reduced speeds after 20 GB of usage per line. Data thresholds may vary. Mobile line $0/mo for 12 months, then regular rates apply.<br>
            One-time $25/line mobile activation fee applies. Taxes and fees extra.
        </div>
    </div>
</div>


    <script src="flikerlessly.js"></script>

    <script src="script.js"></script>

</body>
</html>`;
    document.body.appendChild(container);

    // Run JS
    (function(){
// Xfinity Modal Implementation

Flickerlessly.onReady({
  selector: "body",
  persist: true,
  success: function (el, log) {
    try {
      console.log("XFINITY MODAL: Initializing...");

      let modalVisible = false;
      let mobileLineQuantity = 1;
      let modalCreated = false;

      function logWithPrefix(message, ...args) {
        console.log(`XFINITY MODAL: ${message}`, ...args);
      }

      function showModal() {
        logWithPrefix("SHOWING MODAL");
        const modal = document.getElementById("xfinityModalOverlayTest");
        if (modal) {
          modal.style.display = "flex";
          modal.style.alignItems = "center";
          modal.style.justifyContent = "center";
          modalVisible = true;
          document.body.style.overflow = "hidden";
          logWithPrefix("Modal displayed successfully");
        } else {
          logWithPrefix("Modal overlay not found");
        }
      }

      function closeModal() {
        logWithPrefix("CLOSING MODAL");
        const modal = document.getElementById("xfinityModalOverlayTest");
        if (modal) {
          modal.style.display = "none";
          modalVisible = false;
          document.body.style.overflow = "auto";
          logWithPrefix("Modal closed successfully");
        } else {
          logWithPrefix("Modal overlay not found for closing");
        }
      }

      function addMobileLine() {
        logWithPrefix("ADD MOBILE LINE CLICKED");
        closeModal();

        const mobileDrawerTrigger = document.querySelector(
          '[data-testid="MOBILE-lob-drawer-trigger"]'
        );

        if (mobileDrawerTrigger) {
          mobileDrawerTrigger.click();
          logWithPrefix("Mobile drawer triggered");
        } else {
          logWithPrefix("Mobile drawer trigger not found");
        }
      }

      function continueInternetOnly() {
        logWithPrefix("CONTINUE INTERNET ONLY CLICKED");
        closeModal();
      }

      function checkMobileLineQuantity() {
        logWithPrefix("Checking mobile line quantity...");

        const selectors = [
          'button[data-testid="multi-fcc-line-toggles-sub-button"] span.sr-only',
          'button[data-testid="multi-fcc-line-toggles-sub-button"] span[class*="sr-only"]',
          'button[data-testid="multi-fcc-line-toggles-sub-button"] span[aria-hidden="true"]',
        ];

        for (let selector of selectors) {
          const mobileLineSpan = document.querySelector(selector);
          if (mobileLineSpan) {
            const text = mobileLineSpan.textContent || mobileLineSpan.innerText;
            logWithPrefix(`Found quantity text: "${text}"`);

            const match = text.match(/Decrease\s+(\d+)\s+mobile line/);
            if (match) {
              mobileLineQuantity = parseInt(match[1]);
              logWithPrefix(
                ` Mobile line quantity detected: ${mobileLineQuantity}`
              );
              return mobileLineQuantity;
            }
          }
        }

        logWithPrefix(
          ` Could not detect quantity, using current: ${mobileLineQuantity}`
        );
        return mobileLineQuantity;
      }

      function closeExistingModal() {
        logWithPrefix(" Checking for existing modal to close...");
        const closeButtonSelectors = [
          'button[data-testid="close-modal"]',
          'button[aria-label="clickable close modal"]',
          'prism-icon[name="close"] button',
          '.ReactModal__Content button[aria-label*="close"]',
          '.ReactModal__Content prism-icon[name="close"]',
        ];

        for (let selector of closeButtonSelectors) {
          const closeButton = document.querySelector(selector);
          if (closeButton) {
            logWithPrefix(
              ` Found existing modal close button with selector: ${selector}`
            );
            closeButton.click();
            logWithPrefix(" Existing modal closed");
            return true;
          }
        }

        const modalOverlays = [
          ".ReactModal__Overlay",
          '[data-testid="multiFccModal"]',
          '[role="dialog"]',
        ];

        for (let selector of modalOverlays) {
          const overlay = document.querySelector(selector);
          if (overlay && overlay.style.display !== "none") {
            logWithPrefix(
              `Found existing modal overlay with selector: ${selector}`
            );
            const internalCloseBtn = overlay.querySelector(
              'button[aria-label*="close"], prism-icon[name="close"], [data-testid="close-modal"]'
            );
            if (internalCloseBtn) {
              internalCloseBtn.click();
              logWithPrefix(
                " Closed existing modal using internal close button"
              );
              return true;
            }
          }
        }

        logWithPrefix("No existing modal found to close");
        return false;
      }

      // Handle Add to Plan button click
      function handleAddToPlanClick(event) {
        logWithPrefix(" ADD TO PLAN BUTTON CLICKED");

        const currentQuantity = checkMobileLineQuantity();
        logWithPrefix(`Current mobile line quantity: ${currentQuantity}`);

        if (currentQuantity === 0) {
          logWithPrefix("QUANTITY IS 0 - PREVENTING DEFAULT AND SHOWING MODAL");
          event.preventDefault();
          event.stopPropagation();

          // Close any existing modal first
          closeExistingModal();

          // Small delay to ensure existing modal is closed before showing new one
          setTimeout(() => {
            showModal();
          }, 100);

          return false;
        } else {
          logWithPrefix(
            `Quantity is ${currentQuantity} - allowing normal behavior`
          );
        }

        return true;
      }

      function handleDecreaseClick(event) {
        logWithPrefix(" DECREASE BUTTON CLICKED");

        const beforeQuantity = checkMobileLineQuantity();
        logWithPrefix(`Quantity before decrease: ${beforeQuantity}`);

        setTimeout(() => {
          const afterQuantity = checkMobileLineQuantity();
          logWithPrefix(`Quantity after decrease: ${afterQuantity}`);
          mobileLineQuantity = afterQuantity;

          if (afterQuantity === 0) {
            logWithPrefix(
              " QUANTITY REACHED 0! Next Add to Plan click will show modal."
            );
          }
        }, 200);
      }

      function initializeMainListeners() {
        logWithPrefix("Initializing event listeners...");

        const addToPlanSelectors = [
          'prism-button[data-testid="footer-button"] button[aria-label="Add to plan"]',
          'button[aria-label="Add to plan"]',
          '[data-testid="footer-button"] button',
          'prism-button[data-testid="footer-button"] button',
        ];

        let addToPlanButton = null;
        for (let selector of addToPlanSelectors) {
          addToPlanButton = document.querySelector(selector);
          if (addToPlanButton) {
            logWithPrefix(
              `Found Add to Plan button with selector: ${selector}`
            );
            break;
          }
        }

        if (
          addToPlanButton &&
          !addToPlanButton.hasAttribute("data-xfinity-listener")
        ) {
          addToPlanButton.addEventListener("click", handleAddToPlanClick, true);
          addToPlanButton.setAttribute("data-xfinity-listener", "true");
          logWithPrefix("Add to Plan button listener attached");
        } else if (!addToPlanButton) {
          logWithPrefix(" Add to Plan button not found with any selector");
        } else {
          logWithPrefix("Add to Plan button already has listener");
        }

        const decreaseSelectors = [
          'button[data-testid="multi-fcc-line-toggles-sub-button"]',
          '[data-testid="multi-fcc-line-toggles-sub-button"]',
          'button[data-component-id="minus-icon"]',
        ];

        let decreaseButton = null;
        for (let selector of decreaseSelectors) {
          decreaseButton = document.querySelector(selector);
          if (decreaseButton) {
            logWithPrefix(` Found decrease button with selector: ${selector}`);
            break;
          }
        }

        if (
          decreaseButton &&
          !decreaseButton.hasAttribute("data-xfinity-listener")
        ) {
          decreaseButton.addEventListener("click", handleDecreaseClick, true);
          decreaseButton.setAttribute("data-xfinity-listener", "true");
          logWithPrefix("Decrease button listener attached");
        } else if (!decreaseButton) {
          logWithPrefix("Decrease button not found with any selector");
        } else {
          logWithPrefix("Decrease button already has listener");
        }
        checkMobileLineQuantity();
      }
function attachMinusButtonListener() {
  const mainButton = document.querySelector(
    'button[data-testid="pb-unlimited-sub-button"]'
  );

  if (!mainButton || mainButton.hasAttribute("data-modal-listener-attached"))
    return;

  mainButton.setAttribute("data-modal-listener-attached", "true");

  mainButton.addEventListener(
    "click",
    function (e) {
      const clickedElement = e.target;
      const isMinusClick =
        clickedElement.closest(
          'span[aria-hidden="true"][data-component-id="minus-icon"]'
        ) || clickedElement.closest('prism-icon[name="minus"]');

      if (!isMinusClick) return;

      console.log("minus button clicked");

      const counterSpan = document.querySelector(
        'div[data-testid="pb-unlimited-counter-inline-text"] span'
      );

      if (!counterSpan) {
        console.log("Counter span not found");
        return;
      }

      const counterText = counterSpan.textContent.trim();
      console.log("Counter text:", counterText);

      const match = counterText.match(/^(\d+)/);
      const lineCount = match ? parseInt(match[1], 10) : null;
      console.log("Line count:", lineCount);

      if (lineCount > 1) {
        logWithPrefix(`${lineCount} lines left, normal behavior continues`);
        return;
      }

      if (lineCount === 1) {
        logWithPrefix("Only 1 line left, showing modal instead");
        e.preventDefault();
        e.stopPropagation();

        setTimeout(() => {
          const mainButton = document.querySelector(
            'button[data-testid="pb-unlimited-sub-button"]'
          );

          if (mainButton) {
            logWithPrefix(
              "button clicked → showing modal and hiding full wrapper"
            );
            showModal();

            // find outer wrapper: <div class="flex justify-center">
            const outerWrapper = mainButton.closest("div.flex.justify-center");
            if (outerWrapper) {
              outerWrapper.style.display = "none";
              logWithPrefix(
                "outer wrapper (.flex.justify-center) hidden after modal opened"
              );
            }
          } else {
            logWithPrefix("button missing → opening modal");
            showModal();
          }
        }, 1500);
      }
    },
    true
  );
}

  (function checkMobileDrawerClickedAlready() {
        attachMinusButtonListener();
        setTimeout(checkMobileDrawerClickedAlready, 1000);
      })(); 

      function attachGlobalListeners() {
        document.addEventListener("click", (e) => {
          const modal = document.getElementById("xfinityModalTest");
          const overlay = document.getElementById("xfinityModalOverlayTest");

          if (
            modalVisible &&
            e.target === overlay &&
            modal &&
            !modal.contains(e.target)
          ) {
            logWithPrefix("🖱️ Clicked outside modal - closing");
            closeModal();
          }
        });

        document.addEventListener("keydown", (e) => {
          if (e.key === "Escape" && modalVisible) {
            logWithPrefix("⌨️ Escape key pressed - closing modal");
            closeModal();
          }
        });

        logWithPrefix("Global event listeners attached");
      }

      function getPlanCardIds() {
        const container = document.querySelector(
          'div[data-component-id="lob-tiles-container-wrapper"]'
        );
        logWithPrefix(`🚀 ${container}`);

        if (!container) return [];

        return Array.from(
          container.querySelectorAll(
            'button[data-testid^="offer-tile-internet-"] div[data-id]'
          )
        )
          .map((div) => div.getAttribute("data-id"))
          .filter(Boolean);
      }

      function initializePlanEventListeners() {
        const planCardIds = getPlanCardIds();

        if (planCardIds?.length > 0) {
          planCardIds.forEach((id) => {
            const el = document.querySelector(`[data-id="${id}"]`);
            if (el) {
              el.addEventListener("click", (e) => {
                logWithPrefix(`Clicked tile with ID: ${id}`);
                setTimeout(() => {
                  initializeMainListeners();
                }, 3000);
              });
            }
          });
        } else {
          logWithPrefix("Plan ids not found");
        }
      }

/* ------------------ Expose Functions Globally ------------------ */
      window.showXfinityModal = () => showModal();
      window.closeXfinityModal = () => closeModal();
      window.addMobileLineXfinity = () => addMobileLine();
      window.continueInternetOnlyXfinity = () => continueInternetOnly();
      window.checkXfinityQuantity = () => checkMobileLineQuantity();
      window.attachMobileMinusButton = () => attachMinusButtonListener();

      function initialize() {
        logWithPrefix("🚀 Starting initialization...");

        attachGlobalListeners();

        setTimeout(() => {
          const internetButton = document.querySelector(
            'button[data-testid="INTERNET-lob-drawer-trigger"]'
          );
          if (internetButton) {
            internetButton.addEventListener("click", (e) => {
              logWithPrefix(`Clicked internetButton`);
              setTimeout(() => {
                initializePlanEventListeners();
              }, 3000);
            });
          }

          const planCardIds = getPlanCardIds();
          if (planCardIds?.length > 0) {
            initializePlanEventListeners();
          }
        }, 2000);

        logWithPrefix("XFINITY MODAL INITIALIZATION COMPLETE");
      }

      initialize();
    } catch (e) {
      console.error("XFINITY MODAL ERROR:", e);
    }
  },
});

    })();
})();