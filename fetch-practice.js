async function loadJoke() {
  const response = await fetch("https://api.chucknorris.io/jokes/random");
  if (!response.ok) {
    console.log("The server answered with status ", response.status);
    return;
  }
  const data = await response.json();
  console.log(data.value);
}

loadJoke();
