// ✅ LENGTH CONVERSION
function convertLength() {
  const val = parseFloat(document.getElementById("lengthInput").value);
  const from = document.getElementById("lengthFrom").value;
  const to = document.getElementById("lengthTo").value;
  const table = {
    in: { mm: 25.4 },
    ft: { m: 0.3048 },
    yd: { m: 0.9144 },
    mi: { km: 1.60934 }
  };
  document.querySelectorAll('.team-card').forEach(card => {
  card.addEventListener('click', () => {
    card.classList.toggle('flipped');
  });
});

  const result = table[from]?.[to];
  document.getElementById("lengthResult").innerText = result ? (val * result).toFixed(4) : "Invalid!";
}
function toggleDescription(el) {
  el.classList.toggle('active');
}




// ✅ AREA CONVERSION
function convertArea() {
  const val = parseFloat(document.getElementById("areaInput").value);
  const from = document.getElementById("areaFrom").value;
  const to = document.getElementById("areaTo").value;
  const table = {
    in2: { mm2: 645.16 },
    ft2: { m2: 0.092903 },
    yd2: { m2: 0.836127 },
    ac: { ha: 0.404686 },
    mi2: { km2: 2.58999 }
  };
  const result = table[from]?.[to];
  document.getElementById("areaResult").innerText = result ? (val * result).toFixed(4) : "Invalid!";
}

// ✅ MASS CONVERSION
function convertMass() {
  const val = parseFloat(document.getElementById("massInput").value);
  const from = document.getElementById("massFrom").value;
  const to = document.getElementById("massTo").value;
  const table = {
    oz: { g: 28.3495 },
    lb: { kg: 0.453592 },
    ton: { t: 0.907184 }
  };
  const result = table[from]?.[to];
  document.getElementById("massResult").innerText = result ? (val * result).toFixed(4) : "Invalid!";
}

// ✅ TEMPERATURE CONVERSION
function convertTemperature() {
  const val = parseFloat(document.getElementById("tempInput").value);
  const from = document.getElementById("tempFrom").value;
  const to = document.getElementById("tempTo").value;
  let result;
  if (from === "f" && to === "c") result = (val - 32) * 5 / 9;
  else if (from === "c" && to === "f") result = (val * 9 / 5) + 32;
  else result = val;
  document.getElementById("tempResult").innerText = result.toFixed(2);
}




// ✅ COLLAPSIBLE SECTIONS (for FAQ, Articles, etc.)
document.addEventListener("DOMContentLoaded", () => {
  const headers = document.querySelectorAll(".collapsible-header");

  headers.forEach(header => {
    header.addEventListener("click", () => {
      header.classList.toggle("active");
      const content = header.nextElementSibling;

      if (header.classList.contains("active")) {
        content.style.maxHeight = content.scrollHeight + "px";
        content.style.opacity = 1;
      } else {
        content.style.maxHeight = null;
        content.style.opacity = 0

      }
      
    });
  });
})


