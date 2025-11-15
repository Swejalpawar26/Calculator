let string = "";
const input = document.querySelector('.input');
const buttons = document.querySelectorAll('.button');

Array.from(buttons).forEach((button) => {
  button.addEventListener('click', (e) => {
    const val = e.target.innerText.trim();

    if (val === '=') {
      try {
        // evaluate safely-ish: allow only numbers and operators
        // (this is simple and still uses eval for expressions)
        string = eval(string).toString();
      } catch (err) {
        string = "Error";
      }
      input.value = string;
      return;
    }

    if (val === 'C') {
      string = "";
      input.value = string;
      return;
    }

    if (val === 'DEL') {
      if (string.length > 0) {
        string = string.slice(0, -1);
        input.value = string;
      }
      return;
    }

    if (val === '±') {
      // toggle sign of the current number at the end of the string
      // find last number token
      const m = string.match(/(-?\d+(\.\d+)?)$/);
      if (m) {
        const num = m[1];
        const toggled = (parseFloat(num) * -1).toString();
        string = string.slice(0, -num.length) + toggled;
        input.value = string;
      } else if (string === "") {
        string = "-";
        input.value = string;
      }
      return;
    }

    // default: append button text
    string += val;
    input.value = string;
  });
});
