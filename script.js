function generate() {
  const input = document.getElementById("inputText").value.trim();
  const count = parseInt(document.getElementById("count").value);
  const output = document.getElementById("outputText");

  if (!input || !count || count <= 0) {
    alert("Kumpletuhin mo muna lahat");
    return;
  }

  const lines = input.split("\n").filter(l => l.trim() !== "");
  let result = "";

  for (let i = 0; i < count; i++) {
    const randomLine = lines[Math.floor(Math.random() * lines.length)];
    result += randomLine + "\n";
  }

  output.value = result;
}