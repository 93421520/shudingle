/* global window, document */
(() => {
    "use strict";

    const Slider = {
        /**
         * 蜀鼎乐至臻画廊初始化
         * @param {Object} options 配置项
         */
        create(options) {
            const config = Object.assign(
                {
                    root: null,
                    interval: 5000,
                    autoplay: false,
                    activeClass: "is-active",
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

            const mainItems = root.querySelectorAll(".gallery-item");
            const thumbItems = root.querySelectorAll(".gallery-thumbs label");

            if (!mainItems.length) {
                return null;
            }

            let currentIndex = 0;
            let timerId = null;

            const go = (index) => {
                const safeIndex = ((index % mainItems.length) + mainItems.length) % mainItems.length;

                mainItems.forEach((item, i) => {
                    item.style.opacity = i === safeIndex ? "1" : "0";
                    item.style.zIndex = i === safeIndex ? "2" : "1";
                });

                thumbItems.forEach((thumb, i) => {
                    if (i === safeIndex) {
                        thumb.style.borderColor = "#3f0b10";
                        thumb.style.opacity = "1";
                    } else {
                        thumb.style.borderColor = "#eee";
                        thumb.style.opacity = "0.6";
                    }
                });

                currentIndex = safeIndex;
            };

            const next = () => {
                go(currentIndex + 1);
            };

            const stop = () => {
                if (timerId) {
                    window.clearInterval(timerId);
                    timerId = null;
                }
            };

            const start = () => {
                if (config.autoplay && !timerId) {
                    timerId = window.setInterval(next, config.interval);
                }
            };

            thumbItems.forEach((thumb, index) => {
                thumb.addEventListener("click", () => {
                    go(index);
                    if (config.autoplay) {
                        stop();
                    }
                });
            });

            go(0);
            start();

            return {
                go,
                next,
                stop,
                start,
            };
        },
    };

    window.ShuDingLe = window.ShuDingLe || {};
    window.ShuDingLe.slider = Slider;
})();
