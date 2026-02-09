/* global window, document */
(() => {
    "use strict";

    const Slider = {
        create(options) {
            const config = Object.assign(
                {
                    root: null,
                    inputSelector: 'input[type="radio"]',
                    interval: 5000,
                    autoplay: true,
                    pauseOnHover: true,
                },
                options || {}
            );

            const root =
                typeof config.root === "string"
                    ? document.querySelector(config.root)
                    : config.root;

            if (!root) {
                return null;
            }

            const inputs = Array.from(root.querySelectorAll(config.inputSelector));
            if (!inputs.length) {
                return null;
            }

            let timerId = null;

            const getCurrentIndex = () => {
                const index = inputs.findIndex((input) => input.checked);
                return index >= 0 ? index : 0;
            };

            const go = (index) => {
                const safeIndex = ((index % inputs.length) + inputs.length) % inputs.length;
                inputs[safeIndex].checked = true;
            };

            const next = () => {
                go(getCurrentIndex() + 1);
            };

            const prev = () => {
                go(getCurrentIndex() - 1);
            };

            const stop = () => {
                if (timerId) {
                    window.clearInterval(timerId);
                    timerId = null;
                }
            };

            const start = () => {
                if (!config.autoplay || timerId) {
                    return;
                }
                timerId = window.setInterval(next, config.interval);
            };

            if (config.pauseOnHover) {
                root.addEventListener("mouseenter", stop);
                root.addEventListener("mouseleave", start);
                root.addEventListener("focusin", stop);
                root.addEventListener("focusout", start);
            }

            document.addEventListener("visibilitychange", () => {
                if (document.hidden) {
                    stop();
                } else {
                    start();
                }
            });

            start();

            return {
                start,
                stop,
                next,
                prev,
                go,
                destroy() {
                    stop();
                    root.removeEventListener("mouseenter", stop);
                    root.removeEventListener("mouseleave", start);
                    root.removeEventListener("focusin", stop);
                    root.removeEventListener("focusout", start);
                },
            };
        },
    };

    window.ShuDingLe = window.ShuDingLe || {};
    window.ShuDingLe.slider = Slider;
})();
