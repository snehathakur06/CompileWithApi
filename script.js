const languageMap = {
  "python": 0,
  "javascript": 4,
  "c": 7,
  "cpp": 77,
  "java": 8
};

document.getElementById("compileBtn").addEventListener("click", () => {
  const code = document.getElementById("codeArea").value;
  const language = document.getElementById("languageSelect").value;
  const langId = languageMap[language];

  if (!code.trim()) {
    document.getElementById("output").innerText = "Code is empty!";
    return;
  }

  fetch("https://codequotient.com/api/executeCode", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      code: code,
      langId: langId
    })
  })
  .then(res => res.json())
  .then(data => {
    if (data.error) {
      document.getElementById("output").innerText = "Error: " + data.error;
    } else {
      const codeId = data.codeId;

      const intervalId = setInterval(() => {
        fetch(`https://codequotient.com/api/codeResult/${codeId}`)
          .then(res => res.json())
          .then(result => {
            if (result.data && Object.keys(result.data).length !== 0) {
              clearInterval(intervalId);
              if (result.data.errors) {
                document.getElementById("output").innerText = "Error:\n" + result.data.errors;
              } else {
                document.getElementById("output").innerText = "OUTPUT:\n" + result.data.output;
              }
            }
          });
      }, 1000);
    }
  });
});
