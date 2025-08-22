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
