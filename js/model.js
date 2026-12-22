/* 3D product model: turn it all the way round, sideways and up and down
   ---------------------------------------------------------------
   The model is plain HTML boxes drawn in 3D by CSS transforms
   (style.css, section 16). This script only changes CSS variables:
   --ry  the turn sideways, around the upright axis, in degrees
   --rx  the turn up and down, around the level axis, in degrees
   --shadow  how much of the floor shadow to show (0 to 1)
   Without JavaScript the model still shows, at a fixed angle.

   Each turn has its own slider, a normal <input type="range">, so arrow
   keys work and screen readers announce the value (aria-valuetext adds
   the unit). Dragging on the model turns it both ways at once. */

(function () {
  var model = document.getElementById("model");
  var sideways = document.getElementById("donus");
  var upDown = document.getElementById("egim");
  var reset = document.getElementById("donus-sifir");
  var stage = document.querySelector(".stage");
  if (!model || !sideways || !upDown || !stage) return;

  var en = document.documentElement.lang === "en";
  var unit = en ? " degrees" : " derece";
  var startY = Number(sideways.value);   // the angles the page starts with
  var startX = Number(upDown.value);

  // Keep an angle between -180 and 180, so the sliders can show it.
  function wrap(degrees) {
    degrees = Math.round(degrees);
    while (degrees > 180) degrees -= 360;
    while (degrees < -180) degrees += 360;
    return degrees;
  }

  function show(ry, rx) {
    ry = wrap(ry);
    rx = wrap(rx);
    sideways.value = ry;
    upDown.value = rx;
    sideways.setAttribute("aria-valuetext", ry + unit);
    upDown.setAttribute("aria-valuetext", rx + unit);
    model.style.setProperty("--ry", ry + "deg");
    model.style.setProperty("--rx", rx + "deg");

    // The shadow lies on the floor, so it only makes sense when the model
    // stands upright and is seen from above (negative --rx). It fades out
    // as the model is seen from below, and is gone when it is upside down.
    var upright = Math.max(0, Math.cos(rx * Math.PI / 180));
    var fromAbove = Math.min(1, Math.max(0, (20 - rx) / 20));
    stage.style.setProperty("--shadow", (upright * fromAbove).toFixed(2));
  }

  sideways.addEventListener("input", function () {
    show(Number(sideways.value), Number(upDown.value));
  });
  upDown.addEventListener("input", function () {
    show(Number(sideways.value), Number(upDown.value));
  });
  if (reset) {
    reset.addEventListener("click", function () { show(startY, startX); });
  }

  // Dragging: sideways movement turns it sideways, up and down movement
  // turns it up and down. Pulling down brings the top towards you.
  var drag = null;
  stage.addEventListener("pointerdown", function (event) {
    drag = {
      x: event.clientX,
      y: event.clientY,
      ry: Number(sideways.value),
      rx: Number(upDown.value)
    };
    // When the model is upside down, its sideways turn looks reversed on
    // screen, so the drag is reversed too: it always follows the finger.
    drag.flip = Math.cos(drag.rx * Math.PI / 180) < 0 ? -1 : 1;
    stage.setPointerCapture(event.pointerId);
  });
  stage.addEventListener("pointermove", function (event) {
    if (!drag) return;
    show(drag.ry + (event.clientX - drag.x) * 0.6 * drag.flip,
         drag.rx - (event.clientY - drag.y) * 0.6);
  });
  ["pointerup", "pointercancel"].forEach(function (type) {
    stage.addEventListener(type, function () { drag = null; });
  });

  show(startY, startX);
})();
