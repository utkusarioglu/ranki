import "_wc/register.mts";

let root = document.getElementById("root");
if (!root) {
  root = document.createElement("ranki-v3");
  root.id = "root";
  document.body.appendChild(root);
}
