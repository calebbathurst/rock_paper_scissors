interface ChuckNorrisJoke {
  id: string;
  value: string;
}

async function loadJoke(): Promise<void> {
  const response = await fetch("https://api.chucknorris.io/jokes/random");
  if (!response.ok) {
    console.log("The server answered with status ", response.status);
    return;
  }
  const data: ChuckNorrisJoke = await response.json();
  console.log(data.value);
}

loadJoke();
