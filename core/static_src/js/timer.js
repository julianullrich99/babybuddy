/* Baby Buddy Timer
 *
 * Uses a supplied ID to run a timer. The element using the ID must have
 * three children with the following classes:
 *  * timer-seconds
 *  * timer-minutes
 *  * timer-hours
 *
 * The displayed duration is calculated from the duration rendered by the
 * server plus the time passed since the page was loaded. It is not counted up
 * one tick at a time, so the timer stays correct when the browser throttles or
 * pauses timers in background tabs or on a locked phone.
 */
BabyBuddy.Timer = (function ($) {
  var runIntervalId = null;
  var timerElement = null;
  var baseSeconds = 0;
  var baseTime = null;

  var Timer = {
    run: function (timer_id, element_id) {
      timerElement = $("#" + element_id);

      if (timerElement.length === 0) {
        console.error("BBTimer: Timer element not found.");
        return false;
      }

      if (
        timerElement.find(".timer-seconds").length === 0 ||
        timerElement.find(".timer-minutes").length === 0 ||
        timerElement.find(".timer-hours").length === 0
      ) {
        console.error("BBTimer: Element does not contain expected children.");
        return false;
      }

      baseSeconds =
        Number(timerElement.find(".timer-hours").text()) * 3600 +
        Number(timerElement.find(".timer-minutes").text()) * 60 +
        Number(timerElement.find(".timer-seconds").text());
      baseTime = Date.now();

      runIntervalId = setInterval(Timer.render, 1000);

      // Redraw right away when the page becomes visible again, instead of
      // waiting for the next (possibly throttled) interval.
      document.addEventListener("visibilitychange", Timer.render, false);
      window.addEventListener("focus", Timer.render, false);
      window.addEventListener("pageshow", Timer.render, false);
    },

    render: function () {
      if (baseTime === null) {
        return;
      }
      var elapsed = Math.max(0, Math.floor((Date.now() - baseTime) / 1000));
      var total = baseSeconds + elapsed;
      timerElement.find(".timer-hours").text(Math.floor(total / 3600));
      timerElement.find(".timer-minutes").text(Math.floor((total % 3600) / 60));
      timerElement.find(".timer-seconds").text(total % 60);
    },

    // Kept for compatibility with callers of the old API.
    tick: function () {
      Timer.render();
    },

    update: function () {
      Timer.render();
    },
  };

  return Timer;
})(jQuery);
